import "server-only";
import nodemailer from "nodemailer";
import { mailEnv } from "./env";

let transporter: ReturnType<typeof nodemailer.createTransport> | null = null;

function getTransporter() {
  if (transporter) return transporter;
  const env = mailEnv();
  const port = Number(env.SMTP_PORT);
  transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  });
  return transporter;
}

export async function sendMail(opts: { subject: string; text: string; html: string; replyTo?: string }) {
  const env = mailEnv();
  await getTransporter().sendMail({
    from: env.MAIL_FROM,
    to: env.QUOTE_TO_EMAIL,
    replyTo: opts.replyTo,
    subject: opts.subject,
    text: opts.text,
    html: opts.html,
  });
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Renders label/value rows as plain text and a simple HTML table. */
export function renderRows(title: string, rows: [string, string][]) {
  const text = [title, "", ...rows.map(([k, v]) => `${k}: ${v || "—"}`)].join("\n");
  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#122423;background:#F5F2ED;padding:24px">
<h2 style="font-weight:400;margin:0 0 16px">${escapeHtml(title)}</h2>
<table cellpadding="8" style="border-collapse:collapse;background:#fff">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="border:1px solid #E9E5DD;font-weight:600;vertical-align:top">${escapeHtml(k)}</td><td style="border:1px solid #E9E5DD;white-space:pre-wrap">${escapeHtml(v || "—")}</td></tr>`,
  )
  .join("\n")}
</table></body></html>`;
  return { text, html };
}
