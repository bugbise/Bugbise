import { Resend } from "resend";
import { ENV } from "./_core/env";

export type LeadNotificationPayload = {
  id: number | null;
  name: string;
  company?: string | null;
  email: string;
  phone?: string | null;
  interestedIn: string;
  budget?: string | null;
  message: string;
  mode: "growth" | "innovation";
};

export type EmailDeliveryResult =
  | { sent: true; provider: "resend"; id?: string }
  | { sent: false; reason: string };

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatLeadEmail(lead: LeadNotificationPayload) {
  const subject = `New BUGBISE Enquiry (${lead.mode.toUpperCase()}): ${lead.name} — ${lead.interestedIn}`;
  const text = [
    "New enquiry submitted on BUGBISE",
    "----------------------------------------",
    `Lead ID: ${lead.id ?? "in-memory"}`,
    `Mode: ${lead.mode}`,
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Company: ${lead.company || "—"}`,
    `Phone: ${lead.phone || "—"}`,
    `Interested In: ${lead.interestedIn}`,
    `Budget: ${lead.budget || "Not decided"}`,
    "",
    "Message:",
    lead.message,
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #11110f; color: #f2f0e9; padding: 28px; border: 1px solid #d7b873;">
      <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #d7b873;">BUGBISE / NEW ENQUIRY</p>
      <h2 style="margin: 0 0 20px; font-size: 22px; color: #f2f0e9;">${escapeHtml(lead.name)}</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px 0; color: #aaa79f; width: 130px;">Mode</td><td style="padding: 8px 0; text-transform: uppercase;">${escapeHtml(lead.mode)}</td></tr>
        <tr><td style="padding: 8px 0; color: #aaa79f;">Email</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(lead.email)}" style="color: #d7b873;">${escapeHtml(lead.email)}</a></td></tr>
        <tr><td style="padding: 8px 0; color: #aaa79f;">Company</td><td style="padding: 8px 0;">${escapeHtml(lead.company || "—")}</td></tr>
        <tr><td style="padding: 8px 0; color: #aaa79f;">Phone</td><td style="padding: 8px 0;">${escapeHtml(lead.phone || "—")}</td></tr>
        <tr><td style="padding: 8px 0; color: #aaa79f;">Interested In</td><td style="padding: 8px 0;">${escapeHtml(lead.interestedIn)}</td></tr>
        <tr><td style="padding: 8px 0; color: #aaa79f;">Budget</td><td style="padding: 8px 0;">${escapeHtml(lead.budget || "Not decided")}</td></tr>
      </table>
      <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid rgba(242,240,235,0.18);">
        <p style="margin: 0 0 8px; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #d7b873;">Project Details</p>
        <p style="margin: 0; white-space: pre-wrap; line-height: 1.6; color: #f2f0e9;">${escapeHtml(lead.message)}</p>
      </div>
    </div>
  `;

  return { subject, text, html };
}

export async function sendLeadNotificationEmail(
  lead: LeadNotificationPayload
): Promise<EmailDeliveryResult> {
  const toEmail = ENV.contactToEmail.trim() || "bugbise@gmail.com";
  const fromEmail =
    ENV.resendFromEmail.trim() || "BUGBISE <onboarding@resend.dev>";
  const resendApiKey = ENV.resendApiKey.trim();
  const { subject, text, html } = formatLeadEmail(lead);

  if (!resendApiKey) {
    console.warn(
      `[Email] Lead #${lead.id ?? "local"} from ${lead.email} saved, but RESEND_API_KEY is not configured yet. Set RESEND_API_KEY in .env / Render Environment Variables.`
    );
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  try {
    const resend = new Resend(resendApiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: lead.email,
      subject,
      text,
      html,
    });

    if (error) {
      console.error(
        `[Email] Resend failed (${error.name ?? "error"}): ${error.message}`
      );
      return {
        sent: false,
        reason: error.message || "Resend API error",
      };
    }

    return { sent: true, provider: "resend", id: data?.id };
  } catch (error) {
    console.error("[Email] Resend error:", error);
    return {
      sent: false,
      reason: error instanceof Error ? error.message : "Resend request error",
    };
  }
}
