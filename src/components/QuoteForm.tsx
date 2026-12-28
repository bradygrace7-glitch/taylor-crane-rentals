"use client";

import { FormEvent, useState } from "react";

const SERVICES = [
  "All-terrain crane rental",
  "Mobile hydraulic crane rental",
  "Rough-terrain crane rental",
  "Crawler crane rental",
  "Boom truck rental",
  "Boom truck material delivery",
  "Heavy rigging and machinery moving",
  "HVAC / RTU lift",
  "Structural steel erection",
  "Tilt-wall or modular panels",
  "24/7 emergency crane service",
  "Tree removal crane service",
  "Truss setting crane rental",
  "Hot tub, spa, and pool crane lifts",
  "Shipping container placement",
  "Not sure yet",
];

const TONNAGE = [
  "Not sure",
  "Boom truck / 30-ton",
  "50-ton",
  "100-ton",
  "150-ton",
  "200-ton+",
];

const HOW_FOUND = [
  "Google Search",
  "Bing",
  "ChatGPT / Claude / AI Search",
  "Referral",
  "Other",
];

const AI_SEARCH = "ChatGPT / Claude / AI Search";

type QuoteFormProps = {
  sourcePage: string;
  compact?: boolean;
};

export function QuoteForm({ sourcePage, compact = false }: QuoteFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const [howFound, setHowFound] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          company: data.get("company"),
          phone: data.get("phone"),
          email: data.get("email"),
          jobCity: data.get("jobCity"),
          service: data.get("service"),
          tonnage: data.get("tonnage"),
          liftDate: data.get("liftDate"),
          details: data.get("details"),
          howFound: data.get("howFound"),
          aiQuery: data.get("aiQuery"),
          website: data.get("website"),
          sourcePage,
        }),
      });
      const payload = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!response.ok || !payload?.ok) {
        setStatus("error");
        setMessage(payload?.error || "Please check the form and try again.");
        return;
      }
      setStatus("sent");
      setHowFound("");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("The quote desk could not be reached. Call dispatch and we will take the details by phone.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-lg border border-amber/40 bg-charcoal p-6 text-sand">
        <p className="font-display text-2xl text-amber">Quote request received</p>
        <p className="mt-2 text-sm leading-6 text-sand/90">
          Dispatch will follow up with availability and a planning range. For an urgent pick, call the number on this page.
        </p>
        <button
          type="button"
          className="mt-4 text-sm font-semibold text-amber underline"
          onClick={() => setStatus("idle")}
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-white/10 bg-charcoal p-5 text-sand shadow-xl md:p-6">
      <p className="font-display text-2xl text-amber">Get a Free Lift Quote</p>
      <p className="mt-1 text-sm text-sand/80">Weight, radius, city, and date are enough to start.</p>
      <div className={`mt-4 grid gap-3 ${compact ? "" : "md:grid-cols-2"}`}>
        <label className="block text-sm">
          Name
          <input required name="name" autoComplete="name" className="mt-1 w-full rounded border border-white/15 bg-slate px-3 py-2 text-sand" />
        </label>
        <label className="block text-sm">
          Company
          <input name="company" autoComplete="organization" className="mt-1 w-full rounded border border-white/15 bg-slate px-3 py-2 text-sand" />
        </label>
        <label className="block text-sm">
          Phone
          <input required name="phone" type="tel" autoComplete="tel" className="mt-1 w-full rounded border border-white/15 bg-slate px-3 py-2 text-sand" />
        </label>
        <label className="block text-sm">
          Email
          <input name="email" type="email" autoComplete="email" className="mt-1 w-full rounded border border-white/15 bg-slate px-3 py-2 text-sand" />
        </label>
        <label className="block text-sm">
          Job city
          <input required name="jobCity" placeholder="Taylor, Round Rock, Hutto..." className="mt-1 w-full rounded border border-white/15 bg-slate px-3 py-2 text-sand" />
        </label>
        <label className="block text-sm">
          Preferred date
          <input name="liftDate" type="date" className="mt-1 w-full rounded border border-white/15 bg-slate px-3 py-2 text-sand" />
        </label>
        <label className="block text-sm">
          Service
          <select name="service" className="mt-1 w-full rounded border border-white/15 bg-slate px-3 py-2 text-sand" defaultValue="Not sure yet">
            {SERVICES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          Crane class
          <select name="tonnage" className="mt-1 w-full rounded border border-white/15 bg-slate px-3 py-2 text-sand" defaultValue="Not sure">
            {TONNAGE.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className={`block text-sm ${compact ? "" : "md:col-span-2"}`}>
          Lift details
          <textarea
            required
            name="details"
            rows={compact ? 3 : 4}
            placeholder="Load weight, radius, height, ground conditions, and anything the crane must clear."
            className="mt-1 w-full rounded border border-white/15 bg-slate px-3 py-2 text-sand"
          />
        </label>
        <label className={`block text-sm ${compact ? "" : "md:col-span-2"}`}>
          How did you find us?
          <select
            name="howFound"
            value={howFound}
            onChange={(event) => setHowFound(event.target.value)}
            className="mt-1 w-full rounded border border-white/15 bg-slate px-3 py-2 text-sand"
          >
            <option value="">Optional</option>
            {HOW_FOUND.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        {howFound === AI_SEARCH ? (
          <label className={`block text-sm ${compact ? "" : "md:col-span-2"}`}>
            What did you search or ask?
            <input
              name="aiQuery"
              maxLength={500}
              placeholder="Optional. The question you asked ChatGPT, Claude, or another AI search tool."
              className="mt-1 w-full rounded border border-white/15 bg-slate px-3 py-2 text-sand"
            />
          </label>
        ) : null}
        <div className="hidden" aria-hidden="true">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>
      {status === "error" ? <p className="mt-3 text-sm text-amber">{message}</p> : null}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-4 w-full rounded bg-amber px-4 py-3 font-display text-lg font-semibold text-charcoal hover:bg-amber-dark disabled:opacity-70"
      >
        {status === "sending" ? "Sending..." : "Request Free Lift Quote"}
      </button>
    </form>
  );
}
