import { sql } from "@/lib/db";
import { emailAlertsConfigured, sendLeadAlert, type LeadNotice } from "@/lib/notify";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

type LeadBody = {
  name?: unknown;
  company?: unknown;
  phone?: unknown;
  email?: unknown;
  jobCity?: unknown;
  service?: unknown;
  tonnage?: unknown;
  liftDate?: unknown;
  details?: unknown;
  howFound?: unknown;
  aiQuery?: unknown;
  website?: unknown;
  sourcePage?: unknown;
};

const HOW_FOUND_OPTIONS = new Set([
  "Google Search",
  "Bing",
  "ChatGPT / Claude / AI Search",
  "Referral",
  "Other",
]);

function detailsWithAttribution(details: string, howFound: string, aiQuery: string): string {
  const extras: string[] = [];
  if (howFound) extras.push(`How did you find us: ${howFound}`);
  if (aiQuery) extras.push(`What did you search or ask: ${aiQuery}`);
  if (extras.length === 0) return details;
  return `${details}\n\n${extras.join("\n")}`;
}

function asString(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((stamp) => now - stamp < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

function validPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function validEmail(email: string): boolean {
  if (!email) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 120;
}

function databaseConfigured(): boolean {
  return (process.env.DATABASE_URL?.trim() ?? "") !== "";
}

async function storeLead(lead: LeadNotice, userAgent: string | null): Promise<boolean> {
  try {
    await sql(
      `insert into leads (name, company, phone, email, job_city, service, tonnage, lift_date, details, source_page, user_agent)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
      [
        lead.name,
        lead.company || null,
        lead.phone,
        lead.email || null,
        lead.jobCity,
        lead.service || null,
        lead.tonnage || null,
        lead.liftDate || null,
        detailsWithAttribution(lead.details, lead.howFound, lead.aiQuery),
        lead.sourcePage || null,
        userAgent,
      ],
    );
    return true;
  } catch (error) {
    console.error("lead storage failed", error);
    if (databaseConfigured()) {
      console.error("DATABASE_URL is set but the Postgres insert failed; attempting email and webhook so the lead is not lost");
    }
    return false;
  }
}

async function forwardLead(payload: Record<string, string>): Promise<boolean> {
  const webhook = process.env.LEAD_WEBHOOK_URL?.trim() ?? "";
  if (!webhook) return false;
  let url: URL;
  try {
    url = new URL(webhook);
  } catch (error) {
    console.error("LEAD_WEBHOOK_URL is invalid", error);
    return false;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    console.error("LEAD_WEBHOOK_URL must be http or https");
    return false;
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) {
      console.error("lead webhook failed", { status: response.status });
      return false;
    }
    return true;
  } catch (error) {
    console.error("lead webhook request failed", error);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > 20000) {
    return Response.json({ ok: false, error: "Request is too large." }, { status: 413 });
  }

  if (rateLimited(clientKey(request))) {
    return Response.json({ ok: false, error: "Too many quote requests. Call dispatch or try again later." }, { status: 429 });
  }

  let body: LeadBody;
  try {
    body = (await request.json()) as LeadBody;
  } catch {
    return Response.json({ ok: false, error: "Send the quote form as JSON." }, { status: 400 });
  }

  if (asString(body.website, 200)) {
    return Response.json({ ok: true });
  }

  const lead: LeadNotice = {
    name: asString(body.name, 80),
    company: asString(body.company, 120),
    phone: asString(body.phone, 40),
    email: asString(body.email, 120),
    jobCity: asString(body.jobCity, 80),
    service: asString(body.service, 80),
    tonnage: asString(body.tonnage, 40),
    liftDate: asString(body.liftDate, 40),
    details: asString(body.details, 4000),
    sourcePage: asString(body.sourcePage, 200),
    howFound: HOW_FOUND_OPTIONS.has(asString(body.howFound, 80)) ? asString(body.howFound, 80) : "",
    aiQuery: asString(body.howFound, 80) === "ChatGPT / Claude / AI Search" ? asString(body.aiQuery, 500) : "",
  };

  if (lead.name.length < 2) {
    return Response.json({ ok: false, error: "Enter your name." }, { status: 400 });
  }
  if (!validPhone(lead.phone)) {
    return Response.json({ ok: false, error: "Enter a valid phone number." }, { status: 400 });
  }
  if (!validEmail(lead.email)) {
    return Response.json({ ok: false, error: "Enter a valid email address." }, { status: 400 });
  }
  if (lead.jobCity.length < 2) {
    return Response.json({ ok: false, error: "Enter the job city." }, { status: 400 });
  }
  if (lead.details.length < 10) {
    return Response.json({ ok: false, error: "Add a short description of the lift." }, { status: 400 });
  }

  const stored = await storeLead(lead, asString(request.headers.get("user-agent"), 300) || null);
  const emailed = emailAlertsConfigured() ? await sendLeadAlert(lead) : false;
  const webhookConfigured = Boolean(process.env.LEAD_WEBHOOK_URL?.trim());
  const webhooked = webhookConfigured ? await forwardLead(lead) : false;
  const delivered = emailed || webhooked;

  console.info("lead intake result", {
    stored,
    emailed,
    webhooked,
    emailConfigured: emailAlertsConfigured(),
    webhookConfigured,
    databaseConfigured: databaseConfigured(),
  });

  if (stored || delivered) {
    if (!stored) {
      console.error("lead was not stored but email or webhook delivery succeeded");
    }
    return Response.json({ ok: true });
  }

  console.error("lead intake failed: storage and email/webhook delivery both failed");
  return Response.json(
    { ok: false, error: "The quote desk could not save this request. Call dispatch and we will take the details by phone." },
    { status: 500 },
  );
}
