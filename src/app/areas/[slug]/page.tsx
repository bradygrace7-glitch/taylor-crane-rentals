import { notFound } from "next/navigation";
import { ContentArticle } from "@/components/ContentArticle";
import { JsonLd } from "@/components/JsonLd";
import { areas, getArea } from "@/lib/content/areas";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return areas.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/areas/[slug]">) {
  const { slug } = await params;
  const page = getArea(slug);
  if (!page) return {};
  return pageMetadata({ title: page.title, description: page.description, path: `/areas/${page.slug}` });
}

export default async function AreaPage({ params }: PageProps<"/areas/[slug]">) {
  const { slug } = await params;
  const page = getArea(slug);
  if (!page) notFound();
  const path = `/areas/${page.slug}`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/areas" },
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
          { name: "Service Areas", path: "/areas" },
          { name: page.h1, path },
        ]}
      />
    </>
  );
}
