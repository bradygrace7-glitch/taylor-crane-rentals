import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-5xl">Page not found</h1>
      <p className="mt-4 text-steel">That crane page is not on this site. Start from the homepage or request a lift quote.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="rounded bg-charcoal px-4 py-2 text-sand">
          Home
        </Link>
        <Link href="/quote" className="rounded bg-amber px-4 py-2 font-semibold text-charcoal">
          Get a Free Lift Quote
        </Link>
      </div>
    </div>
  );
}
