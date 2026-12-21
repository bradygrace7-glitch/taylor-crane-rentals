import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { ContentPage } from "@/lib/content/types";

export function IndexGrid({
  title,
  intro,
  crumbs,
  basePath,
  items,
}: {
  title: string;
  intro: string;
  crumbs: { name: string; path: string }[];
  basePath: string;
  items: ContentPage[];
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-4 font-display text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-steel">{intro}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <Link key={item.slug} href={`${basePath}/${item.slug}`} className="rounded-lg border border-charcoal/10 bg-card p-5 hover:border-amber">
            <h2 className="font-display text-3xl">{item.h1}</h2>
            <p className="mt-2 text-sm leading-6 text-steel">{item.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
