import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { QuoteForm } from "@/components/QuoteForm";
import type { ContentPage } from "@/lib/content/types";

export function ContentArticle({
  page,
  crumbs,
  sourcePage,
  extra,
}: {
  page: ContentPage;
  crumbs: { name: string; path: string }[];
  sourcePage: string;
  extra?: ReactNode;
}) {
  return (
    <article className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1fr_340px]">
      <div>
        <Breadcrumbs items={crumbs} />
        <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-amber-dark">{page.eyebrow}</p>
        <h1 className="mt-2 font-display text-4xl leading-tight text-charcoal md:text-5xl">{page.h1}</h1>
        <p className="mt-4 text-lg leading-8 text-steel">{page.intro}</p>
        {extra}
        {page.sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="font-display text-3xl text-charcoal">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-7 text-steel">
                {paragraph}
              </p>
            ))}
            {section.bullets ? (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-steel">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        {page.faqs.length > 0 ? (
          <section className="mt-10">
            <h2 className="font-display text-3xl text-charcoal">Questions about this page</h2>
            <div className="mt-4">
              <FaqList items={page.faqs} />
            </div>
          </section>
        ) : null}
        <section className="mt-10">
          <h2 className="font-display text-3xl text-charcoal">Related pages</h2>
          <ul className="mt-3 flex flex-wrap gap-3">
            {page.related.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="rounded border border-charcoal/15 bg-card px-3 py-2 text-sm font-medium">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <QuoteForm sourcePage={sourcePage} compact />
      </aside>
    </article>
  );
}
