import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { areas } from "@/lib/content/areas";
import { faqPreview } from "@/lib/content/faqs";
import { fleet } from "@/lib/content/fleet";
import { homeContractorFaqs, homeUseCases } from "@/lib/content/home";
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
  const homepageFaqs = [...faqPreview, ...homeContractorFaqs];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }])} />
      <JsonLd data={faqJsonLd(homepageFaqs)} />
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

      <section className="bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-4xl">Industrial and commercial lift work across the corridor</h2>
          <p className="mt-3 max-w-3xl leading-7 text-steel">
            Taylor Crane Rentals quotes operated crane rental for contractors who need a machine, a certified operator, and a
            plan that matches the pad. The work is commercial and industrial: rooftop HVAC, structural steel, tilt-wall and
            modular panels, plant equipment, generators, chillers, and 24/7 recoveries when a dock or process line cannot wait.
            Use the city notes below to brief dispatch, then send weight, radius, and photos on the quote form or call{" "}
            {phoneDisplay}.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {homeUseCases.map((item) => (
              <article key={item.city} className="rounded-lg border border-charcoal/10 bg-card p-5">
                <h3 className="font-display text-2xl text-charcoal">{item.city}</h3>
                <p className="mt-2 text-sm leading-7 text-steel">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl leading-7 text-steel">
            Thrall, Granger, and Jarrell stay on the same dispatch map. Rural approaches east and north of Taylor add travel,
            county-road limits, and ground that changes after a Central Texas rain. Jarrell sites along I-35 see more wind on
            steel and panel days. Those constraints belong in the first quote conversation, not on the morning the crane is
            already rolling.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-display text-4xl">Crane sizing guidance for Taylor-area picks</h2>
        <div className="mt-4 max-w-3xl space-y-4 leading-7 text-steel">
          <p>
            Start with the load, not the crane brochure. Add the weight of slings, spreader bars, shackles, and any curb
            adapter or lifting frame. Measure the horizontal radius from the crane center pin to the pick point and again to
            the set point. Record hook height, parapet or screen height, and anything the boom must clear. A boom truck or
            30-ton class machine covers many lighter commercial picks when the crane can sit close to the wall. A 50-ton
            hydraulic crane is the usual step-up for mid-size RTUs, steel bays, and equipment with moderate radius. 100-ton
            and 150-ton all-terrain cranes show up when the setup point is across a lot, a street, or a laydown yard. 200-ton
            and heavier machines, including crawlers, are project mobilizations for long-radius industrial and corridor work.
          </p>
          <p>
            Chart capacity is configuration-specific. Jib work, pick-and-carry, out-of-level setup, and wind all reduce what
            the crane can hold. If the planning estimate sits near a class boundary, quote the larger crane. The{" "}
            <Link href="/guides/crane-tonnage-reach-selector" className="font-semibold underline">
              tonnage and reach selector
            </Link>{" "}
            is a planning aid. It is not a load chart and not an engineered lift plan. Final selection uses the manufacturer
            chart for the exact crane that will arrive.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Boom truck: signs, light steel, and many RTU changeouts with a short setback.</li>
            <li>30-ton to 50-ton hydraulic: heavier HVAC, small steel packages, and tighter commercial radii.</li>
            <li>100-ton to 150-ton all-terrain: longer commercial radii, tilt-wall, and industrial equipment.</li>
            <li>200-ton-plus and crawler: fab-corridor process equipment, long steel, and multi-day pad work.</li>
          </ul>
        </div>
      </section>

      <section className="bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-4xl">Operated rental versus bare crane rental</h2>
          <div className="mt-4 max-w-3xl space-y-4 leading-7 text-steel">
            <p>
              Operated rental is what most GCs, HVAC contractors, and owners book in Williamson County. The package is the
              crane, an NCCCO-certified operator, and standard rigging for the pick. Billing is usually hourly with a 3- or
              4-hour minimum. Riggers, a signal person, mats, and a lift plan can be added. The operator works the crane to
              the chart. The customer still owns site access, the load data, and any GC lift-director rules.
            </p>
            <p>
              Bare rental is equipment only. Your company supplies the certified operator, rigger, insurance, inspection
              duties that belong to the employer of the crew, and the lift plan. Bare rates are typically daily, weekly, or
              monthly. The equipment line can look lower than an operated hourly total, but only if you already run a crane
              program. Bare AT or crawler rental is a poor fit for a one-off commercial pick. Read the{" "}
              <Link href="/fleet/operated-vs-bare-crane-rental" className="font-semibold underline">
                operated vs. bare rental guide
              </Link>{" "}
              before you compare invoices.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-display text-4xl">Permits, ground bearing, and site prep</h2>
        <div className="mt-4 max-w-3xl space-y-4 leading-7 text-steel">
          <p>
            Outriggers and tracks need firm, level bearing that can take concentrated loads. Williamson County clay after
            rain, uncompacted fill, vaults, and trenches backfilled last week are common reasons a pick waits. Timber mats
            or steel plates spread the load. Tell dispatch about slopes, underground structures, and septic or utility
            corridors before the crane arrives. A pretty parking lot can still hide a hollow lid.
          </p>
          <p>
            Overhead lines set the boom path. OSHA clearance distances apply. If the boom, load, or rigging can enter the
            minimum approach, the lift is redesigned or the line is de-energized and grounded by the utility. Never assume a
            line is dead. Rural feeders around Thrall and Granger are easy to underestimate on a long boom.
          </p>
          <p>
            Street occupancy, lane closures, and sidewalk setups in Round Rock, Georgetown, Taylor, and other cities often
            need a municipal permit. Larger all-terrain cranes and counterweight trucks can also need TxDOT oversize or
            overweight permits and escorts on the travel route. Permit lead time belongs on the schedule. Dispatch flags
            likely permits during quoting. Fees and windows vary by city and crane class.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Confirm a crane pad that fits outrigger spread, tail swing, and counterweight assembly.</li>
            <li>Keep the exclusion zone clear of the public, other trades, and occupied entries.</li>
            <li>Share gate hours, escort rules, and PPE requirements for industrial and corridor sites.</li>
            <li>Plan mats, plates, or a compacted pad when the ground report or recent weather says the soil is soft.</li>
          </ul>
        </div>
      </section>

      <section className="bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-4xl">What changes a Williamson County crane quote</h2>
          <div className="mt-4 max-w-3xl space-y-4 leading-7 text-steel">
            <p>
              Operated crane rental in this market is usually an hourly rate plus mobilization, not a single sticker price.
              Planning ranges used on this site, drawn from recent Texas published rate sheets and typical adders, are
              estimates for budgeting. They are not a bid. Boom truck operated work often plans around $155–$220 per hour.
              30-ton class work often plans around $175–$230 per hour. 50-ton work often plans around $220–$290 per hour.
              100-ton work often plans around $320–$430 per hour. 150-ton work often plans around $450–$620 per hour.
              200-ton-plus heavy lift often plans around $650–$980 per hour. Most hydraulic jobs use a 4-hour minimum.
            </p>
            <p>
              The invoice moves when radius forces a larger crane, when the window is nights or Sunday, when counterweight
              trucks and escorts are required, or when the owner wants an engineered lift plan. Local boom-truck or 30–50
              ton mobilization inside Williamson County often plans from a few hundred dollars to about $1,800 each way.
              Larger all-terrain moves commonly run higher. A rigger or signal person often plans around $85–$125 per hour
              with a 4-hour minimum. See the{" "}
              <Link href="/guides/taylor-tx-crane-rental-pricing" className="font-semibold underline">
                Taylor TX pricing guide
              </Link>{" "}
              for the full planning table, then request a job-specific quote.
            </p>
          </div>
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

      <section className="bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-4xl">Contractor FAQs for Taylor and Williamson County lifts</h2>
          <p className="mt-3 max-w-3xl leading-7 text-steel">
            These are the questions dispatch hears from GCs, HVAC crews, steel erectors, and plant teams before a crane is
            booked. Answers are planning guidance for commercial and industrial work. They are not a substitute for a lift
            plan or a job-specific quote.
          </p>
          <dl className="mt-8 space-y-6">
            {homeContractorFaqs.map((item) => (
              <div key={item.q} className="rounded-lg border border-charcoal/10 bg-card p-5">
                <dt className="font-display text-2xl text-charcoal">{item.q}</dt>
                <dd className="mt-2 leading-7 text-steel">{item.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-3xl leading-7 text-steel">
            Ready to price a pick? Call{" "}
            <a href={phoneHref} className="font-semibold underline">
              {phoneDisplay}
            </a>{" "}
            or send the lift details on the{" "}
            <Link href="/quote" className="font-semibold underline">
              free quote form
            </Link>
            . Compare regional crane options on the{" "}
            <Link href="/guides/taylor-crane-rental-companies-compared" className="font-semibold underline">
              Taylor crane rental companies comparison
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
