import Link from "next/link";
import { areas } from "@/lib/content/areas";
import { services } from "@/lib/content/services";
import { BRAND, CONTACT_EMAIL, CONTACT_EMAIL_HREF } from "@/lib/site";

export function Footer({ phoneDisplay, phoneHref }: { phoneDisplay: string; phoneHref: string }) {
  return (
    <footer className="mt-auto bg-charcoal text-sand">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl text-amber">{BRAND}</p>
          <p className="mt-2 text-sm leading-6 text-sand/80">
            Local crane rental dispatch and quote service for Taylor, Texas and the Williamson County / Samsung fab corridor.
          </p>
          <a href={phoneHref} className="mt-3 inline-block font-semibold text-amber">
            {phoneDisplay}
          </a>
          <a href={CONTACT_EMAIL_HREF} className="mt-2 block text-sm font-semibold text-amber">
            {CONTACT_EMAIL}
          </a>
        </div>
        <div>
          <p className="font-display text-lg">Services</p>
          <ul className="mt-2 space-y-1 text-sm text-sand/80">
            {services.slice(0, 6).map((item) => (
              <li key={item.slug}>
                <Link href={`/services/${item.slug}`}>{item.h1}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-lg">Service areas</p>
          <ul className="mt-2 space-y-1 text-sm text-sand/80">
            {areas.map((item) => (
              <li key={item.slug}>
                <Link href={`/areas/${item.slug}`}>{item.h1.replace("Crane Rental in ", "").replace("Crane Rental for ", "")}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-lg">Company</p>
          <ul className="mt-2 space-y-1 text-sm text-sand/80">
            <li><Link href="/quote">Free lift quote</Link></li>
            <li><Link href="/fleet">Fleet and tonnage</Link></li>
            <li><Link href="/guides">Buyer guides</Link></li>
            <li><Link href="/guides/taylor-crane-rental-companies-compared">Crane companies compared</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/ai-info">AI info</Link></li>
            <li><Link href="/privacy">Privacy policy</Link></li>
            <li><Link href="/llms.txt">llms.txt</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-sand/60">
        © 2026 {BRAND}. Planning ranges are estimates, not bids. Independent local crane rental dispatch and quote service.
      </div>
    </footer>
  );
}
