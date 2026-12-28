import { IndexGrid } from "@/components/IndexGrid";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/lib/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Crane Rental Services in Taylor TX",
  description:
    "Crane rental services for Taylor and Williamson County: all-terrain, hydraulic, RT, crawler, boom truck, boom truck material delivery, rigging, HVAC, steel, tilt-wall, tree removal, trusses, spa lifts, containers, and emergency lifts.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <IndexGrid
        title="Crane rental services"
        intro="Operated crane and rigging services for commercial and industrial jobs in Taylor, Texas and the Williamson County corridor."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
        basePath="/services"
        items={services}
      />
    </>
  );
}
