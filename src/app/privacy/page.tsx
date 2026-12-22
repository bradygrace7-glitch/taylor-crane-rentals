import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { BRAND, getPhoneDisplay } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy | Taylor Crane Rentals",
  description:
    "Privacy policy for Taylor Crane Rentals quote requests, phone calls, and lead handling for taylorcranerentals.com.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const phoneDisplay = getPhoneDisplay();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ]}
      />
      <h1 className="mt-4 font-display text-5xl">Privacy policy</h1>
      <div className="mt-6 space-y-4 leading-7 text-steel">
        <p>
          {BRAND} collects the information you submit on quote forms so dispatch can respond to a crane rental or lift request.
          That information typically includes your name, company, phone number, email, job city, service interest, lift details,
          and optional answers about how you found the site.
        </p>
        <p>
          Quote requests are stored so the lead can be followed up. If a lead webhook is configured by the site operator, the same
          request may be forwarded to that operator’s intake system. We do not sell quote-request data.
        </p>
        <p>
          Phone calls to {phoneDisplay} may be handled by a call-tracking number supplied by the site operator. Call records are
          used to return the inquiry and measure which pages produce calls.
        </p>
        <p>
          This site may use standard server logs, including IP address and browser type, for security and rate limiting. We do not
          use quote-form data for unrelated advertising profiles.
        </p>
        <p>
          To ask about a stored quote request, call {phoneDisplay} and provide the name and phone number used on the form.
        </p>
        <p>This policy was last updated on December 21, 2026.</p>
      </div>
    </div>
  );
}
