import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { areas } from "@/lib/content/areas";
import { fleet } from "@/lib/content/fleet";
import { homeFleetLines, homepageFaqs, homeServiceLines, homeUseCases } from "@/lib/content/home";
import { services } from "@/lib/content/services";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { TRUST_SIGNALS, getPhoneDisplay, getPhoneHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Crane Rental Taylor TX",
  description:
    "Crane rental Taylor TX dispatch and quotes for HVAC, steel, rigging, and 24/7 emergency lifts across Williamson County and the Samsung fab corridor.",
  path: "/",
});

export default function HomePage() {
  const phoneDisplay = getPhoneDisplay();
  const phoneHref = getPhoneHref();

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
              Taylor Crane Rentals is a local crane rental dispatch and quote service for operated hydraulic,
              all-terrain, rough-terrain, and crawler lifts. Local crane companies fulfill rentals with NCCCO-certified
              operators, OSHA 1926.1400 planning, engineered lift plans, and 24/7 dispatch.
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
              <li>HVAC, steel, tilt-wall, trusses, and rigging</li>
              <li>Taylor, Hutto, Round Rock, Georgetown, and more</li>
            </ul>
          </div>
          <QuoteForm sourcePage="/" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-display text-4xl">Taylor crane dispatch for commercial and industrial lifts</h2>
        <p className="mt-2 max-w-3xl text-steel">
          Operated crane and rigging quotes for Taylor and the Williamson County corridor. Open a service page for
          crane class, access, and quote notes, including{" "}
          <Link href="/services/boom-truck-material-delivery" className="font-semibold underline">
            boom truck material delivery
          </Link>
          .
        </p>
        <ul className="mt-6 grid gap-2 md:grid-cols-2">
          {services.map((item) => (
            <li key={item.slug} className="rounded border border-charcoal/10 bg-card px-4 py-3">
              <Link href={`/services/${item.slug}`} className="font-semibold underline">
                {item.h1}
              </Link>
              <span className="text-steel"> — {homeServiceLines[item.slug] ?? item.description}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-4xl">Fleet and tonnage</h2>
          <p className="mt-2 max-w-3xl text-steel">
            Nameplate tonnage is not capacity at radius. Start with the class that matches your pick, then confirm with a lift plan.
          </p>
          <ul className="mt-6 grid gap-2 md:grid-cols-2">
            {fleet.map((item) => (
              <li key={item.slug} className="rounded bg-charcoal px-4 py-3 text-sand">
                <Link href={`/fleet/${item.slug}`} className="font-semibold text-amber underline">
                  {item.h1}
                </Link>
                <span className="text-sand/80"> — {homeFleetLines[item.slug] ?? item.description}</span>
              </li>
            ))}
          </ul>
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
            Taylor Crane Rentals quotes operated crane rental for contractors who need a machine, an NCCCO-certified
            operator from a local crane company, and a plan that matches the pad. Use the city notes below, then send
            weight, radius, and photos or call {phoneDisplay}.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {homeUseCases.map((item) => (
              <article key={item.city} className="rounded-lg border border-charcoal/10 bg-card p-5">
                <h3 className="font-display text-2xl text-charcoal">
                  <Link href={item.href} className="underline">
                    {item.city}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-7 text-steel">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl leading-7 text-steel">
            Thrall, Granger, and Jarrell stay on the same dispatch map. See{" "}
            <Link href="/areas/thrall-granger-tx" className="font-semibold underline">
              Thrall and Granger crane rental
            </Link>{" "}
            and{" "}
            <Link href="/areas/jarrell-tx" className="font-semibold underline">
              Jarrell crane rental
            </Link>{" "}
            for rural access, wind, and unfinished-pad notes.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-display text-4xl">Crane sizing guidance for Taylor-area picks</h2>
        <div className="mt-4 max-w-3xl space-y-4 leading-7 text-steel">
          <p>
            Start with the load, including slings and spreader bars. Measure pick radius, set radius, and hook height. Chart
            capacity falls as radius grows. If the estimate sits near a class boundary, quote the larger crane. The{" "}
            <Link href="/guides/crane-tonnage-reach-selector" className="font-semibold underline">
              tonnage and reach selector
            </Link>{" "}
            is a planning aid, not a load chart.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Boom truck: signs, light steel, and many RTU changeouts with a short setback.</li>
            <li>30-ton to 50-ton hydraulic: heavier HVAC, small steel packages, and tighter commercial radii.</li>
            <li>100-ton to 150-ton all-terrain: longer commercial radii, tilt-wall, and industrial equipment.</li>
            <li>
              <Link href="/fleet/200-ton-heavy-lift-crane-rental" className="font-semibold underline">
                200-ton-plus heavy lift
              </Link>{" "}
              and crawler: fab-corridor process equipment, long steel, and multi-day pad work.
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-4xl">Operated rental versus bare crane rental</h2>
          <p className="mt-4 max-w-3xl leading-7 text-steel">
            Most GCs book operated rental: the crane, an NCCCO-certified operator from the fulfilling local crane company,
            and standard rigging, billed hourly with a minimum. Bare rental is equipment only for contractors who already
            employ certified operators and run their own lift plans. Read the{" "}
            <Link href="/fleet/operated-vs-bare-crane-rental" className="font-semibold underline">
              operated vs. bare rental guide
            </Link>{" "}
            before you compare invoices.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-display text-4xl">Permits, ground bearing, and site prep</h2>
        <div className="mt-4 max-w-3xl space-y-4 leading-7 text-steel">
          <p>
            Outriggers need firm, level bearing. Williamson County clay after rain, fill, vaults, and trenches are common
            hold points. Mats or plates may be required. Overhead lines set the boom path. OSHA clearance distances apply.
            If the boom or load can enter the minimum approach, the lift is redesigned or the utility de-energizes the line.
          </p>
          <p>
            Street occupancy in Round Rock, Georgetown, Taylor, and other cities often needs a municipal permit. Larger
            all-terrain cranes can also need TxDOT oversize permits and escorts. Dispatch flags likely permits during
            quoting. Use the{" "}
            <Link href="/guides/commercial-lift-plan-checklist" className="font-semibold underline">
              commercial lift plan checklist
            </Link>{" "}
            before a critical pick.
          </p>
        </div>
      </section>

      <section className="bg-white/60">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-4xl">What changes a Williamson County crane quote</h2>
          <div className="mt-4 max-w-3xl space-y-4 leading-7 text-steel">
            <p>
              Operated crane rental in this market is usually an hourly rate plus mobilization. Planning ranges are
              estimates, not a bid. Boom truck operated work often plans around $155–$220 per hour. 30-ton class work often
              plans around $175–$230 per hour. 50-ton work often plans around $220–$290 per hour. 100-ton work often plans
              around $320–$430 per hour. 150-ton work often plans around $450–$620 per hour. 200-ton-plus heavy lift often
              plans around $650–$980 per hour. Most hydraulic jobs use a 4-hour minimum.
            </p>
            <p>
              The invoice moves when radius forces a larger crane, the window is nights or Sunday, or the owner wants an
              engineered lift plan. See the{" "}
              <Link href="/guides/taylor-tx-crane-rental-pricing" className="font-semibold underline">
                Taylor TX pricing guide
              </Link>{" "}
              for the full planning table.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-charcoal text-sand">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-4xl text-amber">Why contractors use Taylor Crane Rentals</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {TRUST_SIGNALS.map((item) => (
              <div key={item.title} className="rounded border border-white/10 p-4">
                <h3 className="font-display text-2xl text-amber">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-sand/80">{item.body}</p>
              </div>
            ))}
          </div>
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
          <FaqList items={homepageFaqs} />
        </div>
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
      </section>
    </>
  );
}
