import { notFound } from "next/navigation";
import { ContentArticle } from "@/components/ContentArticle";
import { JsonLd } from "@/components/JsonLd";
import { getService, services } from "@/lib/content/services";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const page = getService(slug);
  if (!page) return {};
  return pageMetadata({ title: page.title, description: page.description, path: `/services/${page.slug}` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const page = getService(slug);
  if (!page) notFound();
  const path = `/services/${page.slug}`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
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
          { name: "Services", path: "/services" },
          { name: page.h1, path },
        ]}
      />
    </>
  );
}
