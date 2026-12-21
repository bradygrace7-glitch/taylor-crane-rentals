export function StickyCallBar({ phoneDisplay, phoneHref }: { phoneDisplay: string; phoneHref: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-amber/40 bg-charcoal p-2 md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a href={phoneHref} className="rounded bg-slate px-3 py-3 text-center text-sm font-semibold text-sand">
          Call {phoneDisplay}
        </a>
        <a href="/quote" className="rounded bg-amber px-3 py-3 text-center text-sm font-semibold text-charcoal">
          Get a Free Lift Quote
        </a>
      </div>
    </div>
  );
}
