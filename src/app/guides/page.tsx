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
        intro="Practical guides for pricing, crane selection, OSHA and NCCCO requirements, lift plans, and fab-corridor logistics."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ]}
        basePath="/guides"
        items={guides}
      />
    </>
  );
}
