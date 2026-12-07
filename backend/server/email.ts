import net from "node:net";
import nodemailer from "nodemailer";
import { ENV } from "./_core/env";

const SMTP_CONNECTION_TIMEOUT_MS = 10_000;
const SMTP_GREETING_TIMEOUT_MS = 10_000;
const SMTP_SOCKET_TIMEOUT_MS = 15_000;

type IPv4SocketCallback = (
  err: Error | null,
  socketOptions?: { connection: net.Socket }
) => void;

type SmtpTransportOptions = {
  host: string;
  port: number;
  secure: boolean;
  requireTLS: boolean;
  family: 4;
  connectionTimeout: number;
  greetingTimeout: number;
  socketTimeout: number;
  tls: { servername: string };
  auth: { user: string; pass: string };
  getSocket: (
    options: { host?: string; port?: number; connectionTimeout?: number },
    callback: IPv4SocketCallback
  ) => void;
};

/**
 * Opens an IPv4 TCP socket for Nodemailer so dual-stack cloud hosts do not stall on unreachable IPv6 routes.
 */
function connectIPv4Socket(
  options: { host?: string; port?: number; connectionTimeout?: number },
  callback: IPv4SocketCallback
): void {
  const host = options.host || "smtp.gmail.com";
  const port = Number(options.port) || 465;
  const timeoutMs =
    Number(options.connectionTimeout) || SMTP_CONNECTION_TIMEOUT_MS;
  let settled = false;

  const socket = net.connect({ host, port, family: 4 });
  const timer = setTimeout(() => {
    finish(new Error(`SMTP IPv4 connection to ${host}:${port} timed out`));
  }, timeoutMs);

  function finish(err: Error | null) {
    if (settled) return;
    settled = true;
    clearTimeout(timer);
    socket.removeListener("connect", onConnect);
    socket.removeListener("error", onError);
    if (err) {
      socket.destroy();
      callback(err);
      return;
    }
    callback(null, { connection: socket });
  }

  function onConnect() {
    // Nodemailer expects pre-opened sockets paused until SMTPConnection attaches its data handler.
    socket.pause();
    finish(null);
  }

  function onError(err: Error) {
    finish(err);
  }

  socket.once("connect", onConnect);
  socket.once("error", onError);
}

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
  { sent: true; provider: "resend" | "smtp" } | { sent: false; reason: string };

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
  const resendApiKey = ENV.resendApiKey.trim();
  const smtpUser = ENV.smtpUser.trim();
  const smtpPass = ENV.smtpPass.trim();
  const { subject, text, html } = formatLeadEmail(lead);

  if (resendApiKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: ENV.resendFromEmail,
          to: [toEmail],
          reply_to: lead.email,
          subject,
          text,
          html,
        }),
      });
      if (!response.ok) {
        const detail = await response.text().catch(() => response.statusText);
        console.error(`[Email] Resend failed (${response.status}): ${detail}`);
        return { sent: false, reason: `Resend HTTP ${response.status}` };
      }
      return { sent: true, provider: "resend" };
    } catch (error) {
      console.error("[Email] Resend error:", error);
      return {
        sent: false,
        reason: error instanceof Error ? error.message : "Resend request error",
      };
    }
  }

  if (smtpUser && smtpPass) {
    try {
      const host = ENV.smtpHost.trim() || "smtp.gmail.com";
      const port =
        Number.isFinite(ENV.smtpPort) && ENV.smtpPort > 0 ? ENV.smtpPort : 465;
      const isImplicitTls = port === 465;
      const transportConfig: SmtpTransportOptions = {
        host,
        port,
        secure: isImplicitTls,
        requireTLS: port === 587,
        family: 4,
        connectionTimeout: SMTP_CONNECTION_TIMEOUT_MS,
        greetingTimeout: SMTP_GREETING_TIMEOUT_MS,
        socketTimeout: SMTP_SOCKET_TIMEOUT_MS,
        tls: {
          servername: host,
        },
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
        getSocket: connectIPv4Socket,
      };
      const transporter = nodemailer.createTransport(transportConfig);
      await transporter.sendMail({
        from: `"BUGBISE Website" <${smtpUser}>`,
        to: toEmail,
        replyTo: lead.email,
        subject,
        text,
        html,
      });
      return { sent: true, provider: "smtp" };
    } catch (error) {
      console.error("[Email] SMTP send failed:", error);
      return {
        sent: false,
        reason: error instanceof Error ? error.message : "SMTP send error",
      };
    }
  }

  console.warn(
    `[Email] Lead #${lead.id ?? "local"} from ${lead.email} saved, but email delivery is not configured yet. Set SMTP_USER + SMTP_PASS (Gmail App Password) or RESEND_API_KEY in .env / Render Environment Variables.`
  );
  return { sent: false, reason: "Email credentials not configured" };
}
