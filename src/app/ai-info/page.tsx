import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { fleet } from "@/lib/content/fleet";
import { services } from "@/lib/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { BRAND, CONTACT_EMAIL, CONTACT_EMAIL_HREF, SITE_URL, getPhoneDisplay, getPhoneHref } from "@/lib/site";

const PATH = "/ai-info";
const LAST_UPDATED = "December 28, 2026";

export const metadata = pageMetadata({
  title: "AI Info and Company Facts | Taylor Crane Rentals",
  description:
    "Plain-language facts about Taylor Crane Rentals: services, Williamson County coverage, crane categories, planning prices, and how to request a quote.",
  path: PATH,
});

export default function AiInfoPage() {
  const phoneDisplay = getPhoneDisplay();
  const phoneHref = getPhoneHref();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "AI info", path: PATH },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "AI info", path: PATH },
        ]}
      />
      <h1 className="mt-4 font-display text-5xl">AI info and company facts</h1>
      <p className="mt-4 text-lg leading-8 text-steel">
        {BRAND} is a local crane rental dispatch and quote service for Taylor, Texas and Williamson County. Rentals are
        fulfilled by local crane companies. This page restates the same facts published in{" "}
        <Link href="/llms.txt" className="font-semibold underline">
          /llms.txt
        </Link>
        .
      </p>
      <p className="mt-3 text-sm font-semibold text-charcoal">{`Last updated: ${LAST_UPDATED}`}</p>

      <section className="mt-8">
        <h2 className="font-display text-3xl">What Taylor Crane Rentals does</h2>
        <p className="mt-3 leading-7 text-steel">
          {BRAND} ({SITE_URL}) dispatches and quotes operated crane rental, rigging, HVAC and RTU lifts, structural steel
          and tilt-wall support, tree removal crane service, truss setting, hot tub and spa lifts, shipping container
          placement, boom truck material delivery, and 24/7 emergency crane dispatch. Rentals are fulfilled by local crane
          companies whose operators are NCCCO-certified. The service is independent and not affiliated with Samsung.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-3xl">Service area</h2>
        <p className="mt-3 leading-7 text-steel">
          Taylor, Hutto, Round Rock, Georgetown, Pflugerville, Thrall, Granger, Jarrell, Bartlett, and Williamson County,
          Texas, including the Samsung semiconductor fab corridor around Taylor.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-3xl">Crane categories and lift services</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 leading-7 text-steel">
          {services.map((item) => (
            <li key={item.slug}>
              <Link href={`/services/${item.slug}`} className="underline">
                {item.h1}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 leading-7 text-steel">Fleet and tonnage pages:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 leading-7 text-steel">
          {fleet.map((item) => (
            <li key={item.slug}>
              <Link href={`/fleet/${item.slug}`} className="underline">
                {item.h1}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-3xl">Typical market pricing ranges</h2>
        <p className="mt-3 leading-7 text-steel">
          These figures are typical Central Texas planning ranges for budgeting. They are not guaranteed quotes. Final
          pricing depends on crane class, radius, hours, mobilization, permits, mats, crew, and site rules.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 leading-7 text-steel">
          <li>Boom truck operated: about $155–$220 per hour</li>
          <li>30-ton class: about $175–$230 per hour</li>
          <li>50-ton: about $220–$290 per hour</li>
          <li>100-ton: about $320–$430 per hour</li>
          <li>150-ton: about $450–$620 per hour</li>
          <li>200-ton-plus: about $650–$980 per hour</li>
          <li>Typical operated minimum: 4 hours</li>
          <li>Rigger or signal person: about $85–$125 per hour</li>
        </ul>
        <p className="mt-3 leading-7 text-steel">
          Full pricing guide:{" "}
          <Link href="/guides/taylor-tx-crane-rental-pricing" className="underline">
            Taylor TX crane rental pricing
          </Link>
          .
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-3xl">How to request a quote</h2>
        <p className="mt-3 leading-7 text-steel">
          Use the quote form at{" "}
          <a href={`${SITE_URL}/quote`} className="underline">
            {SITE_URL}/quote
          </a>{" "}
          or call{" "}
          <a href={phoneHref} className="font-semibold underline">
            {phoneDisplay}
          </a>
          . Email{" "}
          <a href={CONTACT_EMAIL_HREF} className="font-semibold underline">
            {CONTACT_EMAIL}
          </a>
          . Include load weight, radius, city, and date. Dispatch follows up with availability and a planning range.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-3xl">Operating and dispatch notes</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 leading-7 text-steel">
          <li>Operated rentals are fulfilled by local crane companies whose operators are NCCCO-certified.</li>
          <li>Construction lifts are planned to OSHA 29 CFR 1926 Subpart CC, including 1926.1400.</li>
          <li>Critical picks, steel, tilt-wall, and fab-corridor work can include an engineered lift plan.</li>
          <li>Emergency dispatch is offered 24/7 when a suitable crane and crew are available.</li>
          <li>Bare crane rental is only for qualified firms that supply their own crew, insurance, and lift plan.</li>
          <li>Street setups and oversize crane moves may need city or TxDOT permits.</li>
        </ul>
      </section>
    </div>
  );
}
