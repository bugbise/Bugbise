import fs from "node:fs/promises";
import nodemailer from "nodemailer";
import { afterEach, describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { ENV } from "./_core/env";
import { sendLeadNotificationEmail } from "./email";
import {
  LOCAL_STORAGE_DIR,
  resolveLocalStoragePath,
  storagePut,
} from "./storage";

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: { protocol: "http", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("leads.create & local storage fallback", () => {
  afterEach(async () => {
    vi.restoreAllMocks();
    await fs.rm(LOCAL_STORAGE_DIR, { recursive: true, force: true });
  });

  it("stores a submitted lead when DATABASE_URL is unset", async () => {
    const caller = appRouter.createCaller(createPublicContext());
    const result = await caller.leads.create({
      name: "Test Lead",
      company: "BUGBISE",
      email: "lead@bugbise.com",
      interestedIn: "Product Development",
      message: "Building a new digital platform with BUGBISE.",
      mode: "innovation",
    });

    expect(result.success).toBe(true);
    expect(typeof result.id).toBe("number");
    expect(result.emailed).toBe(false);
  });

  it("sends enquiry notification to bugbise@gmail.com when SMTP is configured", async () => {
    const sendMail = vi.fn().mockResolvedValue({ messageId: "test-msg" });
    vi.spyOn(nodemailer, "createTransport").mockReturnValue({
      sendMail,
    } as unknown as ReturnType<typeof nodemailer.createTransport>);

    const prevUser = ENV.smtpUser;
    const prevPass = ENV.smtpPass;
    ENV.smtpUser = "bugbise@gmail.com";
    ENV.smtpPass = "app-password-test";

    try {
      const result = await sendLeadNotificationEmail({
        id: 7,
        name: "Aarav",
        email: "aarav@example.com",
        interestedIn: "Branding",
        message: "Looking to refresh our brand identity.",
        mode: "growth",
      });

      expect(result).toEqual({ sent: true, provider: "smtp" });
      expect(sendMail).toHaveBeenCalledWith(
        expect.objectContaining({
          to: "bugbise@gmail.com",
          replyTo: "aarav@example.com",
        })
      );
    } finally {
      ENV.smtpUser = prevUser;
      ENV.smtpPass = prevPass;
    }
  });

  it("writes files to local storage", async () => {
    const saved = await storagePut("test/hello.txt", "hello bugbise");
    expect(saved.url).toBe(`/storage/${saved.key}`);

    const content = await fs.readFile(
      resolveLocalStoragePath(saved.key),
      "utf-8"
    );
    expect(content).toBe("hello bugbise");
  });
});
