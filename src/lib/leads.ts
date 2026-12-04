import { z } from "zod";

const name = z.string().trim().min(2, "Enter your name").max(120);
const email = z.string().trim().toLowerCase().email("Enter a valid email address").max(200);
const phone = z
  .string()
  .trim()
  .max(40)
  .refine((v) => v === "" || v.replace(/\D/g, "").length >= 10, "Enter a 10-digit phone number")
  .optional()
  .default("");
const optionalText = (max = 2000) => z.string().trim().max(max).optional().default("");

/** Each form on the site posts one of these shapes to /api/leads. */
export const leadSchema = z.discriminatedUnion("formType", [
  z.object({
    formType: z.literal("consultation"),
    name,
    email,
    phone,
    timeline: optionalText(80),
    preapproved: optionalText(80),
    budget: optionalText(80),
    message: optionalText(),
    source: optionalText(200),
  }),
  z.object({
    formType: z.literal("tour"),
    name,
    email,
    phone,
    listing: z.string().trim().min(1).max(200),
    date: optionalText(40),
    time: optionalText(40),
    tourType: optionalText(40),
    message: optionalText(),
    source: optionalText(200),
  }),
  z.object({
    formType: z.literal("valuation"),
    name,
    email,
    phone,
    address: z.string().trim().min(5, "Enter the property address").max(300),
    beds: optionalText(10),
    timeline: optionalText(80),
    buyingNext: optionalText(80),
    message: optionalText(),
    source: optionalText(200),
  }),
  z.object({
    formType: z.literal("preapproval"),
    name,
    email,
    phone,
    income: optionalText(40),
    debts: optionalText(40),
    downPayment: optionalText(40),
    estimate: optionalText(80),
    source: optionalText(200),
  }),
  z.object({
    formType: z.literal("playbook"),
    name,
    email,
    stage: optionalText(80),
    source: optionalText(200),
  }),
  z.object({
    formType: z.literal("alerts"),
    email,
    neighborhood: optionalText(120),
    maxPrice: optionalText(40),
    source: optionalText(200),
  }),
  z.object({
    formType: z.literal("newsletter"),
    email,
    source: optionalText(200),
  }),
  z.object({
    formType: z.literal("contact"),
    name,
    email,
    phone,
    topic: optionalText(80),
    message: z.string().trim().min(5, "Add a short message").max(4000),
    source: optionalText(200),
  }),
]);

export type Lead = z.infer<typeof leadSchema>;
export type FormType = Lead["formType"];

/** Human-readable label and the inbox each form is routed to. */
export const formMeta: Record<FormType, { label: string; envKey: string }> = {
  consultation: { label: "Buyer consultation request", envKey: "LEADS_TO_BUYERS" },
  preapproval: { label: "Pre-approval / affordability lead", envKey: "LEADS_TO_BUYERS" },
  alerts: { label: "Listing alert sign-up", envKey: "LEADS_TO_BUYERS" },
  tour: { label: "Home tour request", envKey: "LEADS_TO_TOURS" },
  valuation: { label: "Home valuation request", envKey: "LEADS_TO_SELLERS" },
  playbook: { label: "Buyer playbook download", envKey: "LEADS_TO_MARKETING" },
  newsletter: { label: "Newsletter sign-up", envKey: "LEADS_TO_MARKETING" },
  contact: { label: "General enquiry", envKey: "LEADS_TO_GENERAL" },
};

/** Resolve the recipient list for a form: specific inbox → default inbox → hard fallback. */
export function recipientsFor(formType: FormType): string[] {
  const specific = process.env[formMeta[formType].envKey];
  const fallback = process.env.LEADS_TO_DEFAULT || "hello@havenrowrealty.com";
  return (specific || fallback)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

const fieldLabels: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  timeline: "Timeline",
  preapproved: "Pre-approved?",
  budget: "Budget",
  message: "Message",
  listing: "Home",
  date: "Preferred date",
  time: "Preferred time",
  tourType: "Tour type",
  address: "Property address",
  beds: "Bedrooms",
  buyingNext: "Buying next?",
  income: "Household income (yearly)",
  debts: "Monthly debts",
  downPayment: "Down payment saved",
  estimate: "Calculator estimate",
  stage: "Where they are",
  neighborhood: "Neighborhood",
  maxPrice: "Max price",
  topic: "Topic",
  source: "Submitted from",
};

export function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function rows(lead: Lead) {
  return Object.entries(lead)
    .filter(([k, v]) => k !== "formType" && typeof v === "string" && v !== "")
    .map(([k, v]) => [fieldLabels[k] ?? k, v as string] as const);
}

export function teamEmail(lead: Lead, meta: { ip: string; userAgent: string; receivedAt: string }) {
  const label = formMeta[lead.formType].label;
  const who = "name" in lead && lead.name ? lead.name : lead.email;
  const subject = `New lead: ${label} — ${who}`;
  const r = rows(lead);

  const text =
    `${label}\n\n` +
    r.map(([k, v]) => `${k}: ${v}`).join("\n") +
    `\n\nReceived: ${meta.receivedAt}\nIP: ${meta.ip}\nBrowser: ${meta.userAgent}\n`;

  const html = `<!doctype html><html><body style="margin:0;background:#eaf1f4;font-family:Arial,Helvetica,sans-serif;color:#102a3c">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 0"><tr><td align="center">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden">
    <tr><td style="background:#102a3c;padding:20px 28px;color:#ffffff;font-size:18px;font-weight:bold">Haven Row Realty · ${escapeHtml(label)}</td></tr>
    <tr><td style="padding:24px 28px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;line-height:1.5">
        ${r
          .map(
            ([k, v]) =>
              `<tr><td style="padding:8px 12px 8px 0;color:#5b7282;vertical-align:top;width:180px">${escapeHtml(k)}</td><td style="padding:8px 0;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <p style="margin:24px 0 0;font-size:12px;color:#5b7282">Received ${escapeHtml(meta.receivedAt)} · IP ${escapeHtml(meta.ip)}</p>
    </td></tr>
  </table></td></tr></table></body></html>`;

  return { subject, text, html };
}

const autoReplyCopy: Record<FormType, { subject: string; body: string }> = {
  consultation: {
    subject: "We got your request — Haven Row Realty",
    body: "Thanks for reaching out. A buyer specialist will call or email you within one business day to book your free consultation. Bring any questions, even the ones that feel basic. That's what the first call is for.",
  },
  preapproval: {
    subject: "Your affordability estimate — Haven Row Realty",
    body: "Thanks for running the numbers with us. Andre, our mortgage partner liaison, will review your estimate and follow up within one business day with lenders and assistance programs that may fit.",
  },
  alerts: {
    subject: "Listing alerts are on — Haven Row Realty",
    body: "You're on the list. We'll email you when a home that matches your neighborhood and price comes on the market, often before it shows up on the big listing sites.",
  },
  tour: {
    subject: "Your tour request — Haven Row Realty",
    body: "Thanks for requesting a tour. We'll confirm your time within a few business hours. If the time you picked isn't available, we'll offer the closest alternatives.",
  },
  valuation: {
    subject: "Your home valuation request — Haven Row Realty",
    body: "Thanks for asking us to value your home. Emily from our family relocation team will prepare a comparative market analysis and contact you within two business days.",
  },
  playbook: {
    subject: "Your First-Time Buyer Playbook — Haven Row Realty",
    body: "Here's your playbook. Start with step one: check your credit and gather two months of pay stubs and bank statements. Then use our affordability calculator and book a free call when you're ready. The full playbook is on our site at /buyers.",
  },
  newsletter: {
    subject: "Welcome to Haven Row Realty",
    body: "Thanks for subscribing. Once a month we'll send new listings, neighborhood news and practical tips for first-time buyers and growing families. Unsubscribe anytime.",
  },
  contact: {
    subject: "Thanks for your message — Haven Row Realty",
    body: "We received your message and will reply within one business day.",
  },
};

export function leadAutoReply(lead: Lead, siteUrl: string) {
  const c = autoReplyCopy[lead.formType];
  const first = "name" in lead && lead.name ? lead.name.split(" ")[0] : "there";
  const body = c.body.replace("/buyers", `${siteUrl}/buyers`);
  const text = `Hi ${first},\n\n${body}\n\nHaven Row Realty\n(555) 214-7700 · hello@havenrowrealty.com\n${siteUrl}`;
  const html = `<!doctype html><html><body style="margin:0;background:#eaf1f4;font-family:Arial,Helvetica,sans-serif;color:#102a3c">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 0"><tr><td align="center">
  <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden">
    <tr><td style="background:#102a3c;padding:22px 28px;color:#f2b43c;font-size:20px;font-weight:bold">Haven Row Realty</td></tr>
    <tr><td style="padding:28px;font-size:16px;line-height:1.6">
      <p style="margin:0 0 14px">Hi ${escapeHtml(first)},</p>
      <p style="margin:0 0 22px">${escapeHtml(body)}</p>
      <a href="${escapeHtml(siteUrl)}/contact" style="display:inline-block;background:#f2b43c;color:#102a3c;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px">Book a free call</a>
      <p style="margin:28px 0 0;font-size:14px;color:#5b7282">Haven Row Realty · (555) 214-7700 · hello@havenrowrealty.com</p>
    </td></tr>
  </table></td></tr></table></body></html>`;
  return { subject: c.subject, text, html };
}
