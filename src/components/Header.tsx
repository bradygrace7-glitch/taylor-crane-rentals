"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV } from "@/lib/site";

export function Header({ phoneDisplay, phoneHref }: { phoneDisplay: string; phoneHref: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-charcoal text-sand">
      <div className="hazard-stripe h-1.5" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="font-display text-2xl tracking-wide text-amber">
          Taylor Crane Rentals
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-amber">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={phoneHref} className="hidden rounded bg-amber px-3 py-2 text-sm font-semibold text-charcoal sm:inline-block">
            Call {phoneDisplay}
          </a>
          <button
            type="button"
            className="rounded border border-white/20 px-3 py-2 text-sm lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
          >
            Menu
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-white/10 px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-3 text-sm">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <a href={phoneHref} className="font-semibold text-amber">
              Call {phoneDisplay}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
