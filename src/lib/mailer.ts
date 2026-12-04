import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

let cached: Transporter | null = null;

export function isMailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

/**
 * SMTP transport built from environment variables.
 * Works with any SMTP provider: Google Workspace, Microsoft 365, Resend, SendGrid, Postmark, Mailgun, Zoho…
 */
export function getTransport(): Transporter {
  if (cached) return cached;
  const port = Number(process.env.SMTP_PORT || 587);
  cached = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  return cached;
}

export function fromAddress() {
  return process.env.MAIL_FROM || `Haven Row Realty <${process.env.SMTP_USER}>`;
}
