import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, CONTACT_EMAIL_HREF, getPhoneDisplay, getPhoneHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Free Lift Quote Taylor TX",
  description:
    "Request a free crane lift quote for Taylor, TX and Williamson County. Send weight, radius, city, and date for operated crane availability.",
  path: "/quote",
});

export default function QuotePage() {
  const phoneDisplay = getPhoneDisplay();
  const phoneHref = getPhoneHref();

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1fr_420px]">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Free Lift Quote", path: "/quote" },
        ])}
      />
      <div>
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Quote", path: "/quote" },
          ]}
        />
        <h1 className="mt-4 font-display text-5xl">Get a Free Lift Quote</h1>
        <p className="mt-4 text-lg leading-8 text-steel">
          Tell dispatch what you need to lift, where the crane can set up, and when the pick has to happen. Taylor Crane
          Rentals is a local crane rental dispatch and quote service for Taylor, Hutto, Round Rock, Georgetown,
          Pflugerville, Thrall, Granger, Jarrell, and the Williamson County fab corridor. Rentals are fulfilled by local
          crane companies whose operators are NCCCO-certified.
        </p>
        <ul className="mt-6 space-y-2 text-steel">
          <li>Load weight, dimensions, and rigging if known</li>
          <li>Pick radius, set radius, and hook height</li>
          <li>Site city, ground conditions, and access limits</li>
          <li>Preferred date and whether you need riggers</li>
        </ul>
        <p className="mt-6">
          Prefer to talk it through?{" "}
          <a href={phoneHref} className="font-semibold text-amber-dark underline">
            Call {phoneDisplay}
          </a>
          {" "}or email{" "}
          <a href={CONTACT_EMAIL_HREF} className="font-semibold text-amber-dark underline">
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
      <QuoteForm sourcePage="/quote" />
    </div>
  );
}
