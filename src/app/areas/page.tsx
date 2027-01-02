import { IndexGrid } from "@/components/IndexGrid";
import { JsonLd } from "@/components/JsonLd";
import { areas } from "@/lib/content/areas";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Crane Rental Service Areas TX",
  description:
    "Crane rental service areas: Taylor, Hutto, Round Rock, Georgetown, Pflugerville, Thrall, Granger, Jarrell, and the Samsung fab corridor.",
  path: "/areas",
});

export default function AreasPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/areas" },
        ])}
      />
      <IndexGrid
        title="Service areas"
        intro="Taylor Crane Rentals is a local crane rental dispatch and quote service for Taylor and the Williamson County cities that make up the commercial and Samsung fab corridor market."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/areas" },
        ]}
        basePath="/areas"
        items={areas}
      />
    </>
  );
}
