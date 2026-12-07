import "./bootstrapEnv";

export const ENV = {
  cookieSecret: process.env.JWT_SECRET ?? "",
  databaseUrl: process.env.DATABASE_URL ?? "",
  isProduction: process.env.NODE_ENV === "production",
  contactToEmail: process.env.CONTACT_TO_EMAIL || "bugbise@gmail.com",
  resendApiKey: process.env.RESEND_API_KEY || "",
  resendFromEmail:
    process.env.RESEND_FROM_EMAIL || "BUGBISE <onboarding@resend.dev>",
};
