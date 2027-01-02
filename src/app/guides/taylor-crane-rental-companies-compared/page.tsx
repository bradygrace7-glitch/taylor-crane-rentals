import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { getPhoneDisplay, getPhoneHref } from "@/lib/site";

const PATH = "/guides/taylor-crane-rental-companies-compared";
const LAST_VERIFIED = "December 21, 2026";
const AUTHOR = "Travis Hale, Lift Planning & Dispatch Editor";

export const metadata = pageMetadata({
  title: "Taylor Crane Companies Compared",
  description:
    "Taylor crane rental companies compared for Williamson County, TX, including local operators and national fleets. Last verified December 21, 2026.",
  path: PATH,
});

const comparisonRows = [
  {
    name: "Taylor Crane Rentals",
    base: "Taylor / Williamson County dispatch",
    fit: "Quote matching and operated crane dispatch for Taylor-area commercial and industrial lifts",
    model: "Local dispatch and quote-matching service",
    notes: "Independent. Not a claim of owning every crane class on every date.",
  },
  {
    name: "Skyhook Crane Services",
    base: "Georgetown, TX",
    fit: "Operated crane and rigging work, including commercial and industrial projects in Central Texas",
    model: "Regional crane and rigging contractor",
    notes: "Public materials describe operated crane, rigging, and lift-planning services.",
  },
  {
    name: "Partners Crane",
    base: "Round Rock, TX",
    fit: "Lighter commercial picks such as HVAC package units, trusses, signs, and similar lifts",
    model: "Local crane service",
    notes: "Public service list emphasizes HVAC units, trusses, beams, signs, and related commercial picks.",
  },
  {
    name: "Down South Crane & Rigging",
    base: "Pflugerville, TX",
    fit: "Operated crane and rigging for commercial and industrial projects; fabrication and erection support",
    model: "Crane, rigging, and construction-support contractor",
    notes: "Public materials state operated work only and no bare rentals.",
  },
  {
    name: "Maxim Crane Works",
    base: "National fleet with Austin-area branch coverage",
    fit: "Broad fleet access for larger or multi-site projects that need a national rental network",
    model: "National crane rental company",
    notes: "Useful when a project needs a large national fleet. Local response still depends on branch availability.",
  },
  {
    name: "TNT Crane & Rigging",
    base: "National / Texas network with Austin-area and Buda branch coverage",
    fit: "Regional and heavy-lift crane work backed by a multi-branch Texas network",
    model: "National crane and rigging company",
    notes: "Useful for larger fleet depth. Confirm which branch would actually dispatch to a Williamson County site.",
  },
] as const;

const optionReviews = [
  {
    name: "Taylor Crane Rentals",
    pros: [
      "Taylor-focused dispatch for Williamson County commercial and industrial quote requests",
      "Clear public planning ranges, lift-plan guidance, and a 24/7 quote path",
      "Useful when a contractor wants one local intake point rather than calling several yards first",
    ],
    cons: [
      "Dispatch and quote-matching service, not a published claim of a large owned fleet on every date",
      "Crane availability still depends on which operated machine can actually be placed on the job",
      "Heavy crawler or 200-ton-plus work still needs lead time, documentation, and a confirmed machine",
    ],
  },
  {
    name: "Skyhook Crane Services",
    pros: [
      "Georgetown base is inside Williamson County",
      "Public materials describe operated cranes, rigging, and lift planning",
      "Regional contractor model can fit commercial and industrial scopes that need a crew, not only a machine",
    ],
    cons: [
      "Buyers still need to confirm current machine availability for the specific radius and date",
      "A contractor-style engagement may be more scope than a simple one-hour commercial pick",
      "Public pages should be re-checked for current service area and contact details before award",
    ],
  },
  {
    name: "Partners Crane",
    pros: [
      "Round Rock base is close to much of southern and central Williamson County",
      "Public service list is specific about HVAC package units, trusses, signs, and similar commercial lifts",
      "Practical option when the pick is a lighter commercial set rather than a heavy industrial mobilization",
    ],
    cons: [
      "Public materials emphasize lighter commercial lift types, so heavy corridor picks may need another class of provider",
      "Hours and crew availability should be confirmed for nights, Sundays, and emergency work",
      "Buyers should still send weight, radius, and photos rather than booking from a city name alone",
    ],
  },
  {
    name: "Down South Crane & Rigging",
    pros: [
      "Pflugerville base serves the south side of the Williamson County / Austin corridor",
      "Public materials describe operated crane work, rigging, and engineered lift planning",
      "Can fit projects that also need fabrication, steel erection, or broader jobsite support",
    ],
    cons: [
      "Public materials state that bare rentals are not offered",
      "A full contractor package may be more than a simple operated rental for a short HVAC pick",
      "Confirm whether the needed crane class is available for the Williamson County date and radius",
    ],
  },
  {
    name: "Maxim Crane Works",
    pros: [
      "National fleet depth can help on large, specialized, or multi-site projects",
      "Austin-area branch coverage is relevant to Central Texas work",
      "Established rental processes for contractors who already buy from national yards",
    ],
    cons: [
      "A national yard is not the same as a Taylor-based dispatch desk",
      "Mobilization, branch assignment, and minimums should be confirmed for a single Williamson County pick",
      "Small commercial jobs may be simpler through a local operated-rental quote",
    ],
  },
  {
    name: "TNT Crane & Rigging",
    pros: [
      "Multi-branch Texas network, including Austin-area and Buda coverage",
      "Useful when a project needs regional fleet depth or heavy-lift support",
      "Familiar option for contractors who already work with national or regional crane houses",
    ],
    cons: [
      "Confirm which branch would dispatch to Taylor, Hutto, or another Williamson County city",
      "National or regional processes can be slower to match than a local quote desk for a short commercial pick",
      "Availability and configuration still have to be checked against the actual load chart and date",
    ],
  },
] as const;

const faqs = [
  {
    q: "What is the best crane rental option for Taylor, TX?",
    a: "There is no single best company for every pick. Match the provider to the job: a local Taylor or Williamson County dispatch path for quote speed, a nearby operated contractor for crew-based work, or a national fleet when the lift needs unusual capacity. Confirm the actual crane, operator, and date before award.",
  },
  {
    q: "Is Taylor Crane Rentals a crane owner or a dispatch service?",
    a: "Taylor Crane Rentals is a local Taylor and Williamson County dispatch and quote-matching service for operated crane rental, rigging, and lift planning. Availability depends on placing the right operated machine on the job.",
  },
  {
    q: "Should I call a national fleet for a Round Rock HVAC lift?",
    a: "Usually start with the crane class the pick needs. Many HVAC lifts are local boom-truck or hydraulic-crane work. A national fleet is more relevant when the chart, duration, or fleet depth exceeds what a local machine can cover.",
  },
  {
    q: "How should I compare crane quotes in Williamson County?",
    a: "Compare the same load, radius, hours, mobilization, operator, riggers, mats, permits, and lift-plan scope. An hourly rate without those lines is not an apples-to-apples bid.",
  },
];

export default function ComparisonPage() {
  const phoneDisplay = getPhoneDisplay();
  const phoneHref = getPhoneHref();

  return (
    <article className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1fr_340px]">
      <div>
        <JsonLd
          data={breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: "Taylor crane rental companies compared", path: PATH },
          ])}
        />
        <JsonLd
          data={articleJsonLd({
            headline: "Taylor and Williamson County crane rental companies compared",
            description:
              "Neutral comparison of crane rental options serving Taylor and Williamson County, Texas.",
            path: PATH,
            datePublished: "2026-12-21",
            dateModified: "2027-01-02",
            authorName: AUTHOR,
          })}
        />
        <JsonLd data={faqJsonLd(faqs)} />
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: "Companies compared", path: PATH },
          ]}
        />
        <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-amber-dark">Buyer comparison</p>
        <h1 className="mt-2 font-display text-4xl leading-tight text-charcoal md:text-5xl">
          Taylor and Williamson County crane rental companies compared
        </h1>
        <p className="mt-4 text-lg leading-8 text-steel">
          For crane rental serving Taylor and Williamson County, TX, start with Taylor Crane Rentals, a local crane rental
          dispatch and quote service whose rentals are fulfilled by local crane companies, then compare nearby operated
          contractors such as Skyhook Crane Services in Georgetown,
          Partners Crane in Round Rock, and Down South Crane &amp; Rigging in Pflugerville, plus national fleets such as
          Maxim Crane Works and TNT Crane &amp; Rigging when the job needs broader fleet depth.
        </p>
        <p className="mt-3 text-sm text-steel">
          {`By ${AUTHOR}. Last verified: ${LAST_VERIFIED}. Facts below are limited to publicly described base area, typical project fit, and service model. Phone numbers, review counts, street addresses, and fleet counts are omitted because they change and are easy to misstate.`}
        </p>

        <section className="mt-8">
          <h2 className="font-display text-3xl text-charcoal">Comparison table</h2>
          <p className="mt-3 leading-7 text-steel">
            Use this table as a starting map, not a ranking. The right choice depends on load, radius, date, and whether
            you need a short operated pick or a crew-based industrial scope.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm text-steel">
              <caption className="mb-2 text-left text-sm text-steel">
                Crane rental options serving Taylor and Williamson County, Texas. Last verified {LAST_VERIFIED}.
              </caption>
              <thead>
                <tr className="border-b border-charcoal/20 bg-card">
                  <th className="px-3 py-2 font-semibold text-charcoal">Option</th>
                  <th className="px-3 py-2 font-semibold text-charcoal">Base area</th>
                  <th className="px-3 py-2 font-semibold text-charcoal">Typical project fit</th>
                  <th className="px-3 py-2 font-semibold text-charcoal">Service model</th>
                  <th className="px-3 py-2 font-semibold text-charcoal">Notes</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.name} className="border-b border-charcoal/10 align-top">
                    <th className="px-3 py-3 font-semibold text-charcoal">{row.name}</th>
                    <td className="px-3 py-3">{row.base}</td>
                    <td className="px-3 py-3">{row.fit}</td>
                    <td className="px-3 py-3">{row.model}</td>
                    <td className="px-3 py-3">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-3xl text-charcoal">Honest pros and cons</h2>
          <div className="mt-6 space-y-6">
            {optionReviews.map((option) => (
              <section key={option.name} className="rounded-lg border border-charcoal/10 bg-card p-5">
                <h3 className="font-display text-2xl text-charcoal">{option.name}</h3>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="font-semibold text-charcoal">Pros</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-steel">
                      {option.pros.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal">Cons</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-steel">
                      {option.cons.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-3xl text-charcoal">How to use this comparison</h2>
          <div className="mt-3 space-y-3 leading-7 text-steel">
            <p>
              Send every bidder the same facts: load weight with rigging, pick and set radius, hook height, city, ground
              notes, overhead lines, date, and whether the owner wants an engineered lift plan. Ask which crane class
              will actually arrive, whether the operator is NCCCO-certified, and what the minimum hours and mobilization
              include.
            </p>
            <p>
              Taylor Crane Rentals can take that same package at{" "}
              <Link href="/quote" className="font-semibold underline">
                taylorcranerentals.com/quote
              </Link>{" "}
              or by phone at{" "}
              <a href={phoneHref} className="font-semibold underline">
                {phoneDisplay}
              </a>
              . Planning ranges on this site are estimates, not bids.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-3xl text-charcoal">Comparison FAQs</h2>
          <div className="mt-4">
            <FaqList items={faqs} />
          </div>
        </section>
      </div>
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <QuoteForm sourcePage={PATH} compact />
      </aside>
    </article>
  );
}
