"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function CompetitionNavigation({ mobile = false, onNavigate }: { mobile?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  const toggle = useRef<HTMLButtonElement>(null);
  const active = pathname.startsWith("/competitions");
  const id = mobile ? "mobile-competition-links" : "desktop-competition-links";
  function close() { setOpen(false); onNavigate?.(); }

  return (
    <div ref={container} className="relative" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className={`flex items-center ${mobile ? "border-b border-white/10" : ""}`}>
        <Link href="/competitions" onClick={close} aria-current={pathname === "/competitions" ? "page" : undefined}
          className={`${mobile ? "flex-1 py-3.5 text-sm font-medium tracking-wide" : "whitespace-nowrap px-1.5 xl:px-2 py-2 text-[0.7rem] font-semibold tracking-[0.1em] uppercase"} font-sans rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${active ? "text-gold-400" : "text-white/70 hover:text-white"}`}>
          Competitions
        </Link>
        <button ref={toggle} type="button" aria-label="Competition options" aria-expanded={open} aria-controls={id}
          onClick={() => setOpen(!open)} className="p-2 text-gold-400 rounded hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500">
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      <ul id={id} hidden={!open} className={mobile ? "py-2 pl-4 border-l border-gold-500/40" : "absolute top-full left-0 mt-2 w-48 border border-white/15 bg-navy-900 p-2 shadow-xl"}>
        {[{ label: "Debate", href: "/competitions/debate" }, { label: "Moot", href: "/competitions/moot" }].map(({label, href}) => (
          <li key={href}><Link href={href} onClick={close} aria-current={pathname === href ? "page" : undefined} className={`block px-3 py-3 text-sm rounded hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${pathname === href ? "text-gold-400" : "text-white/80"}`}>{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
