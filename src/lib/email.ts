import nodemailer, { type Transporter } from "nodemailer";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/data";
import type { LeadFormValues } from "@/lib/validation/lead";

let transporter: Transporter | null = null;

function getTransporter(): Transporter {
  const user = process.env.MAIL_USER;
  const pass = process.env.MAIL_PASS;
  if (!user || !pass) {
    throw new Error("MAIL_USER / MAIL_PASS environment variables are not set");
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });
  }

  return transporter;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Brand palette (kept in sync with the CSS custom properties in globals.css).
const BRAND = {
  blue: "#2563eb",
  indigo: "#4f46e5",
  purple: "#9333ea",
  navy: "#05070f",
  ink: "#111827",
  muted: "#6b7280",
  border: "#e5e7eb",
  surface: "#f4f6fb",
};

// Table-based, inline-styled layout so the branding renders consistently
// across Gmail, Outlook and other mail clients that strip <style> blocks.
function renderEmailShell(opts: { preheader: string; bodyHtml: string }): string {
  const year = new Date().getFullYear();

  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background-color:${BRAND.surface};font-family:'Segoe UI',Helvetica,Arial,sans-serif;">
    <span style="display:none;visibility:hidden;opacity:0;overflow:hidden;height:0;width:0;">${escapeHtml(opts.preheader)}</span>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${BRAND.surface};padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 2px 12px rgba(15,23,42,0.06);">
            <tr>
              <td bgcolor="${BRAND.blue}" style="background:linear-gradient(135deg, ${BRAND.blue}, ${BRAND.indigo} 55%, ${BRAND.purple}); padding:28px 32px;">
                <table role="presentation" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="width:36px;height:36px;border-radius:10px;background-color:rgba(255,255,255,0.16);text-align:center;vertical-align:middle;font-family:Helvetica,Arial,sans-serif;font-size:13px;font-weight:700;color:#ffffff;">
                      DS
                    </td>
                    <td style="padding-left:12px;font-family:Helvetica,Arial,sans-serif;font-size:18px;font-weight:700;color:#ffffff;">
                      ${escapeHtml(SITE_NAME)}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:36px 32px;color:${BRAND.ink};font-size:15px;line-height:1.6;">
                ${opts.bodyHtml}
              </td>
            </tr>
            <tr>
              <td style="padding:24px 32px;border-top:1px solid ${BRAND.border};background-color:${BRAND.surface};">
                <p style="margin:0;font-family:Helvetica,Arial,sans-serif;font-size:12px;color:${BRAND.muted};">
                  © ${year} ${escapeHtml(SITE_NAME)}. ${escapeHtml(SITE_TAGLINE)}
                </p>
                <p style="margin:6px 0 0;font-family:Helvetica,Arial,sans-serif;font-size:12px;">
                  <a href="${SITE_URL}" style="color:${BRAND.blue};text-decoration:none;">${SITE_URL.replace(/^https?:\/\//, "")}</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function renderInfoCard(rows: [string, string][]): string {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin:20px 0;border:1px solid ${BRAND.border};border-radius:12px;overflow:hidden;">
      ${rows
        .map(
          ([label, value], i) => `
        <tr style="${i % 2 === 1 ? `background-color:${BRAND.surface};` : ""}">
          <td style="padding:12px 16px;font-family:Helvetica,Arial,sans-serif;font-size:13px;font-weight:600;color:${BRAND.muted};white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:12px 16px;font-family:Helvetica,Arial,sans-serif;font-size:13px;color:${BRAND.ink};word-break:break-word;">${escapeHtml(value)}</td>
        </tr>`,
        )
        .join("")}
    </table>
  `;
}

function renderInternalNotification(lead: LeadFormValues): { subject: string; html: string; text: string } {
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone || "—"],
    ["Company", lead.company || "—"],
  ];

  const bodyHtml = `
    <h1 style="margin:0 0 4px;font-family:Helvetica,Arial,sans-serif;font-size:20px;font-weight:700;color:${BRAND.ink};">New inquiry received</h1>
    <p style="margin:0;color:${BRAND.muted};">A prospective client just reached out. Here are their details:</p>
    ${renderInfoCard(rows)}
    <p style="margin:0;color:${BRAND.muted};">Please follow up with this lead as soon as possible to keep response time sharp.</p>
  `;

  const html = renderEmailShell({ preheader: `New inquiry from ${lead.name}`, bodyHtml });
  const text = [
    "New inquiry received",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "Please follow up with this lead as soon as possible.",
  ].join("\n");

  return { subject: `New inquiry: ${lead.name}`, html, text };
}

function renderVisitorConfirmation(lead: LeadFormValues): { subject: string; html: string; text: string } {
  const bodyHtml = `
    <h1 style="margin:0 0 4px;font-family:Helvetica,Arial,sans-serif;font-size:20px;font-weight:700;color:${BRAND.ink};">Thanks for reaching out, ${escapeHtml(lead.name)}!</h1>
    <p style="margin:16px 0 0;color:${BRAND.ink};">We've received your request and a member of our team will get back to you within one business day.</p>
    <p style="margin:16px 0 0;color:${BRAND.muted};">In the meantime, feel free to explore more about what we do.</p>
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0 4px;">
      <tr>
        <td style="border-radius:999px;background:linear-gradient(135deg, ${BRAND.blue}, ${BRAND.indigo} 55%, ${BRAND.purple});">
          <a href="${SITE_URL}" style="display:inline-block;padding:12px 24px;font-family:Helvetica,Arial,sans-serif;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:999px;">
            Visit our website
          </a>
        </td>
      </tr>
    </table>
    <p style="margin:24px 0 0;color:${BRAND.ink};">— The ${escapeHtml(SITE_NAME)} team</p>
  `;

  const html = renderEmailShell({ preheader: "We've received your request — our team will be in touch shortly.", bodyHtml });
  const text = `Thanks for reaching out, ${lead.name}!\n\nWe've received your request and a member of our team will get back to you within one business day.\n\n— The ${SITE_NAME} team`;

  return { subject: `We've received your request — ${SITE_NAME}`, html, text };
}

// Best-effort: the lead is already persisted before this runs, so a mail
// failure here is logged but never fails the request.
export async function sendLeadEmails(lead: LeadFormValues): Promise<void> {
  const from = process.env.MAIL_FROM;
  const to = process.env.MAIL_USER;
  if (!from || !to) {
    throw new Error("MAIL_FROM / MAIL_USER environment variables are not set");
  }

  const client = getTransporter();
  const internal = renderInternalNotification(lead);
  const confirmation = renderVisitorConfirmation(lead);

  const results = await Promise.allSettled([
    client.sendMail({ from, to, replyTo: lead.email, ...internal }),
    client.sendMail({ from, to: lead.email, ...confirmation }),
  ]);

  for (const result of results) {
    if (result.status === "rejected") {
      console.error("Lead email failed:", result.reason);
    }
  }
}
