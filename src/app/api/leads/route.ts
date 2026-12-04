import { NextResponse, type NextRequest } from "next/server";
import { leadSchema, recipientsFor, teamEmail, leadAutoReply, formMeta } from "@/lib/leads";
import { getTransport, isMailConfigured, fromAddress } from "@/lib/mailer";

/* Simple in-memory rate limit: 6 submissions per IP per 10 minutes. */
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 6;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "The form couldn't be read. Refresh the page and try again." }, { status: 400 });
  }

  // Honeypot: real people never fill the hidden "company_website" field.
  if (typeof body.company_website === "string" && body.company_website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }
  delete body.company_website;

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions from this connection. Wait a few minutes, or call us at (555) 214-7700." },
      { status: 429 },
    );
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json({ ok: false, error: "Check the highlighted fields.", fieldErrors }, { status: 422 });
  }

  const lead = parsed.data;
  const to = recipientsFor(lead.formType);
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin).replace(/\/$/, "");
  const meta = {
    ip,
    userAgent: req.headers.get("user-agent") ?? "",
    receivedAt: new Date().toLocaleString("en-US", { timeZone: process.env.LEADS_TIMEZONE || "America/New_York" }),
  };
  const team = teamEmail(lead, meta);

  if (!isMailConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`\n[leads] SMTP not configured — would email ${to.join(", ")}\n${team.text}`);
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("[leads] SMTP_HOST / SMTP_USER / SMTP_PASS are not set; lead not delivered", lead.formType);
    return NextResponse.json(
      { ok: false, error: "We couldn't send your request right now. Call us at (555) 214-7700 or email hello@havenrowrealty.com." },
      { status: 500 },
    );
  }

  try {
    const transport = getTransport();
    await transport.sendMail({
      from: fromAddress(),
      to,
      replyTo: lead.email,
      subject: team.subject,
      text: team.text,
      html: team.html,
    });

    if (process.env.LEADS_AUTO_REPLY !== "false") {
      const reply = leadAutoReply(lead, siteUrl);
      await transport
        .sendMail({
          from: fromAddress(),
          to: lead.email,
          replyTo: to[0],
          subject: reply.subject,
          text: reply.text,
          html: reply.html,
        })
        .catch((err: unknown) => console.warn("[leads] auto-reply failed", err));
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(`[leads] failed to send ${formMeta[lead.formType].label}`, err);
    return NextResponse.json(
      { ok: false, error: "We couldn't send your request right now. Call us at (555) 214-7700 or email hello@havenrowrealty.com." },
      { status: 502 },
    );
  }
}
