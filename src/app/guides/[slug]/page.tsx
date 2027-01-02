import { notFound } from "next/navigation";
import { ContentArticle } from "@/components/ContentArticle";
import { JsonLd } from "@/components/JsonLd";
import { TonnageEstimator } from "@/components/TonnageEstimator";
import { getGuide, guides } from "@/lib/content/guides";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return guides.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const page = getGuide(slug);
  if (!page) return {};
  return pageMetadata({ title: page.title, description: page.description, path: `/guides/${page.slug}` });
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const page = getGuide(slug);
  if (!page) notFound();
  const path = `/guides/${page.slug}`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: page.h1, path },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          headline: page.h1,
          description: page.description,
          path,
          datePublished: page.datePublished ?? "2026-12-21",
          dateModified: page.dateModified ?? "2027-01-02",
          authorName: "Travis Hale, Lift Planning & Dispatch Editor",
        })}
      />
      <JsonLd data={faqJsonLd(page.faqs)} />
      <ContentArticle
        page={page}
        sourcePage={path}
        extra={page.slug === "crane-tonnage-reach-selector" ? <div className="mt-8"><TonnageEstimator /></div> : null}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: page.h1, path },
        ]}
      />
    </>
  );
}
