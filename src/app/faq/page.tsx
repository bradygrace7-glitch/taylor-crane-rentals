import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/lib/content/faqs";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Crane Rental FAQ Taylor TX",
  description:
    "Answers to crane rental buyer questions in Taylor, TX: pricing, tonnage, NCCCO operators, OSHA rules, mobilization, and Samsung corridor lifts.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ]}
      />
      <h1 className="mt-4 font-display text-5xl">Crane rental FAQ</h1>
      <p className="mt-4 text-lg leading-8 text-steel">
        Straight answers for contractors and owners booking crane rental in Taylor, Texas and Williamson County. Taylor
        Crane Rentals is a local crane rental dispatch and quote service. Rentals are fulfilled by local crane companies
        whose operators are NCCCO-certified.
      </p>
      <div className="mt-8">
        <FaqList items={faqs} />
      </div>
    </div>
  );
}
