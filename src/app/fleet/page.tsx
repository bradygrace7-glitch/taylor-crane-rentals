import { IndexGrid } from "@/components/IndexGrid";
import { JsonLd } from "@/components/JsonLd";
import { fleet } from "@/lib/content/fleet";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Crane Fleet and Tonnage | Taylor TX",
  description:
    "Crane fleet and tonnage guide for Taylor, TX: 30-ton, 50-ton, 100-ton, 150-ton, 200-ton+ heavy lift, and operated vs bare rental.",
  path: "/fleet",
});

export default function FleetPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Fleet", path: "/fleet" },
        ])}
      />
      <IndexGrid
        title="Fleet and tonnage"
        intro="Choose a starting crane class for Williamson County work. Taylor Crane Rentals quotes these classes through local crane companies. Final selection depends on weight, radius, height, and the load chart."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Fleet", path: "/fleet" },
        ]}
        basePath="/fleet"
        items={fleet}
      />
    </>
  );
}
