import Link from "next/link";

// List / Calendar toggle for the Events page. Plain links, so each view has
// a shareable URL and the switch works before JavaScript loads.
export function ViewSwitch({ current }: { current: "list" | "calendar" }) {
  const item = (active: boolean) =>
    `inline-flex items-center gap-2 h-9 px-4 font-sans text-[0.65rem] font-semibold tracking-widest uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
      active ? "bg-navy-900 text-white" : "text-ink-500 hover:text-navy-900"
    }`;
  return (
    <nav aria-label="Events view" className="inline-flex border border-ink-200 p-0.5 bg-white">
      <Link href="/events" scroll={false} aria-current={current === "list" ? "page" : undefined} className={item(current === "list")}>
        <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
          <path d="M5 4h9M5 8h9M5 12h9M2 4h.01M2 8h.01M2 12h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        List
      </Link>
      <Link href="/events?view=calendar" scroll={false} aria-current={current === "calendar" ? "page" : undefined} className={item(current === "calendar")}>
        <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
          <rect x="2" y="3" width="12" height="11" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <path d="M2 7h12M5 1.5v3M11 1.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        Calendar
      </Link>
    </nav>
  );
}
