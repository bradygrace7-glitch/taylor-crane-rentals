import { notFound } from "next/navigation";
import { ContentArticle } from "@/components/ContentArticle";
import { JsonLd } from "@/components/JsonLd";
import { fleet, getFleetItem } from "@/lib/content/fleet";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return fleet.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/fleet/[slug]">) {
  const { slug } = await params;
  const page = getFleetItem(slug);
  if (!page) return {};
  return pageMetadata({ title: page.title, description: page.description, path: `/fleet/${page.slug}` });
}

export default async function FleetItemPage({ params }: PageProps<"/fleet/[slug]">) {
  const { slug } = await params;
  const page = getFleetItem(slug);
  if (!page) notFound();
  const path = `/fleet/${page.slug}`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Fleet", path: "/fleet" },
          { name: page.h1, path },
        ])}
      />
      <JsonLd data={serviceJsonLd({ name: page.h1, description: page.description, path })} />
      <JsonLd data={faqJsonLd(page.faqs)} />
      <ContentArticle
        page={page}
        sourcePage={path}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Fleet", path: "/fleet" },
          { name: page.h1, path },
        ]}
      />
    </>
  );
}
