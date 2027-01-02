import Link from "next/link";
import { IndexGrid } from "@/components/IndexGrid";
import { JsonLd } from "@/components/JsonLd";
import { guides } from "@/lib/content/guides";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Crane Rental Buyer Guides | Taylor TX",
  description:
    "Buyer guides for Taylor TX crane rental: pricing, tonnage selector, OSHA and NCCCO rules, lift plan checklist, and Samsung corridor logistics.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ])}
      />
      <IndexGrid
        title="Buyer guides"
        intro="Practical guides for pricing, crane selection, OSHA and NCCCO requirements, lift plans, and fab-corridor logistics from a local crane rental dispatch and quote service."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ]}
        basePath="/guides"
        items={guides}
      />
      <div className="mx-auto max-w-6xl px-4 pb-12">
        <Link
          href="/guides/taylor-crane-rental-companies-compared"
          className="block rounded-lg border border-charcoal/10 bg-card p-5 hover:border-amber"
        >
          <h2 className="font-display text-3xl">Taylor crane rental companies compared</h2>
          <p className="mt-2 text-sm leading-6 text-steel">
            Neutral comparison of crane rental options serving Taylor and Williamson County, including local operators
            and national fleets. Last verified December 21, 2026.
          </p>
        </Link>
      </div>
    </>
  );
}
