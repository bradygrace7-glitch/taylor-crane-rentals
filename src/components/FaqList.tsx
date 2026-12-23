import { RichText } from "@/components/RichText";
import type { FaqItem } from "@/lib/content/types";

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.q} className="rounded-lg border border-charcoal/10 bg-card p-4">
          <summary className="cursor-pointer font-display text-xl text-charcoal">{item.q}</summary>
          <p className="mt-2 text-sm leading-6 text-steel">
            <RichText text={item.a} />
          </p>
        </details>
      ))}
    </div>
  );
}
