import { sql } from "@/lib/db";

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
  website?: unknown;
  sourcePage?: unknown;
};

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

async function forwardLead(payload: Record<string, string>) {
  const webhook = process.env.LEAD_WEBHOOK_URL?.trim() ?? "";
  if (!webhook) return;
  let url: URL;
  try {
    url = new URL(webhook);
  } catch {
    return;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch {
    // Quote intake still succeeds if the optional webhook is down.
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

  const lead = {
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
        lead.details,
        lead.sourcePage || null,
        asString(request.headers.get("user-agent"), 300) || null,
      ],
    );
  } catch {
    console.error("lead storage unavailable");
  }

  await forwardLead(lead);
  return Response.json({ ok: true });
}
