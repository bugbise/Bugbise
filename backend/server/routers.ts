import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import {
  adminProcedure,
  protectedProcedure,
  publicProcedure,
  router,
} from "./_core/trpc";
import { createLead, listLeads, updateLeadStatus } from "./db";
import { sendLeadNotificationEmail } from "./email";

const leadInput = z.object({
  name: z.string().min(2).max(160),
  company: z.string().max(180).optional(),
  email: z.string().email().max(320),
  phone: z.string().max(60).optional(),
  interestedIn: z.string().min(2).max(120),
  budget: z.string().max(80).optional(),
  message: z.string().min(10).max(5000),
  mode: z.enum(["growth", "innovation"]).default("growth"),
});

const adminOnlyProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") throw new Error("Admin access required");
  return next();
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  leads: router({
    create: publicProcedure.input(leadInput).mutation(async ({ input }) => {
      const created = await createLead({
        ...input,
        company: input.company || null,
        phone: input.phone || null,
        budget: input.budget || null,
        mode: input.mode,
        interestedIn: input.interestedIn,
        message: input.message,
      });
      const id = created?.id ?? null;
      const mail = await sendLeadNotificationEmail({
        id,
        name: input.name,
        company: input.company || null,
        email: input.email,
        phone: input.phone || null,
        interestedIn: input.interestedIn,
        budget: input.budget || null,
        message: input.message,
        mode: input.mode,
      });
      return { success: true, id, emailed: mail.sent };
    }),
    list: adminOnlyProcedure.query(async () => listLeads()),
    updateStatus: adminOnlyProcedure
      .input(
        z.object({
          id: z.number().int().positive(),
          status: z.enum([
            "NEW",
            "CONTACTED",
            "QUALIFIED",
            "PROPOSAL",
            "WON",
            "LOST",
          ]),
        })
      )
      .mutation(async ({ input }) => updateLeadStatus(input.id, input.status)),
  }),
});

export type AppRouter = typeof appRouter;
