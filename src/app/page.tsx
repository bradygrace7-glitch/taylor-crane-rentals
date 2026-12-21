import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { areas } from "@/lib/content/areas";
import { faqPreview } from "@/lib/content/faqs";
import { fleet } from "@/lib/content/fleet";
import { services } from "@/lib/content/services";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { TRUST_SIGNALS, getPhoneDisplay, getPhoneHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Crane Rental Taylor TX | Williamson County Lift Quotes",
  description:
    "Taylor Crane Rentals: operated crane rental, HVAC lifts, steel, rigging, and 24/7 emergency crane service in Taylor, TX and the Samsung fab corridor.",
  path: "/",
});

export default function HomePage() {
  const phoneDisplay = getPhoneDisplay();
  const phoneHref = getPhoneHref();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }])} />
      <JsonLd data={faqJsonLd(faqPreview)} />
      <section className="bg-charcoal text-sand">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber">Taylor, Texas · Williamson County</p>
            <h1 className="mt-3 font-display text-5xl leading-none md:text-6xl">
              Crane rental for Taylor and the Samsung fab corridor
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-sand/85">
              Operated hydraulic, all-terrain, rough-terrain, and crawler cranes for commercial and industrial lifts.
              NCCCO-certified operators, OSHA 1926.1400 planning, engineered lift plans, and 24/7 dispatch.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={phoneHref} className="rounded bg-amber px-5 py-3 font-display text-xl font-semibold text-charcoal">
                Call {phoneDisplay}
              </a>
              <Link href="/quote" className="rounded border border-amber px-5 py-3 font-display text-xl text-amber">
                Get a Free Lift Quote
              </Link>
            </div>
            <ul className="mt-8 grid gap-2 text-sm text-sand/80 sm:grid-cols-2">
              <li>All-terrain and mobile hydraulic cranes</li>
              <li>30-ton through 200-ton+ heavy lift</li>
              <li>HVAC, steel, tilt-wall, and rigging</li>
              <li>Taylor, Hutto, Round Rock, Georgetown, and more</li>
            </ul>
          </div>
          <QuoteForm sourcePage="/" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-display text-4xl">Crane services</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((item) => (
            <Link key={item.slug} href={`/services/${item.slug}`} className="rounded-lg border border-charcoal/10 bg-card p-5 hover:border-amber">
              <h3 className="font-display text-2xl">{item.h1}</h3>
              <p className="mt-2 text-sm leading-6 text-steel">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-4xl">Fleet and tonnage</h2>
          <p className="mt-2 max-w-3xl text-steel">
            Nameplate tonnage is not capacity at radius. Start with the class that matches your pick, then confirm with a lift plan.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {fleet.map((item) => (
              <Link key={item.slug} href={`/fleet/${item.slug}`} className="rounded-lg bg-charcoal p-5 text-sand">
                <h3 className="font-display text-2xl text-amber">{item.h1}</h3>
                <p className="mt-2 text-sm leading-6 text-sand/80">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-display text-4xl">Williamson County and Samsung corridor coverage</h2>
        <p className="mt-2 max-w-3xl text-steel">
          Dispatch covers Taylor and the surrounding cities that feed commercial construction and industrial heavy-lift work.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((item) => (
            <Link key={item.slug} href={`/areas/${item.slug}`} className="rounded border border-charcoal/10 bg-card px-4 py-3 font-medium">
              {item.title}
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-charcoal text-sand">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-12 md:grid-cols-2 lg:grid-cols-4">
          {TRUST_SIGNALS.map((item) => (
            <div key={item.title} className="rounded border border-white/10 p-4">
              <h2 className="font-display text-2xl text-amber">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-sand/80">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-4xl">Buyer questions</h2>
          <Link href="/faq" className="text-sm font-semibold underline">
            All FAQs
          </Link>
        </div>
        <div className="mt-6">
          <FaqList items={faqPreview} />
        </div>
      </section>
    </>
  );
}
