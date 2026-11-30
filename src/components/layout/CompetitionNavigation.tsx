"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavIndicator } from "./NavIndicator";

const links = [
  { label: "Debate", href: "/competitions/debate", note: "Season standings and round results" },
  { label: "Moot", href: "/competitions/moot", note: "Rounds and external competitions" },
];

export function CompetitionNavigation({ mobile = false, onNavigate }: { mobile?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const active = pathname.startsWith("/competitions");
  const id = mobile ? "mobile-competition-links" : "desktop-competition-links";

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  // Close the menu after navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  function close() {
    setOpen(false);
    onNavigate?.();
  }

  // Desktop: open on hover (mouse only), with a short grace period on leave.
  const hoverProps = mobile
    ? {}
    : {
        onPointerEnter: (e: React.PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          window.clearTimeout(hoverTimer.current);
          setOpen(true);
        },
        onPointerLeave: (e: React.PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          hoverTimer.current = window.setTimeout(() => setOpen(false), 150);
        },
      };

  return (
    <div
      ref={container}
      className="relative"
      {...hoverProps}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      {mobile ? (
        <div className="flex items-center border-b border-white/10">
          <Link
            href="/competitions"
            onClick={close}
            aria-current={pathname === "/competitions" ? "page" : undefined}
            className={`flex-1 py-3.5 text-sm font-medium tracking-wide font-sans rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${active ? "text-gold-400" : "text-white/70 hover:text-white"}`}
          >
            Competitions
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-label="Competition options"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen(!open)}
            className="p-2 text-gold-400 rounded hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}>
              <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      ) : (
        <div className="nav-link group relative inline-flex items-center h-9">
          <Link
            href="/competitions"
            onClick={close}
            aria-current={pathname === "/competitions" ? "page" : undefined}
            className={`whitespace-nowrap pl-1.5 xl:pl-2 pr-0.5 h-full inline-flex items-center font-sans text-[0.7rem] font-semibold tracking-[0.1em] uppercase rounded transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${active ? "text-gold-400" : "text-white/70 group-hover:text-white"}`}
          >
            Competitions
          </Link>
          <button
            ref={toggle}
            type="button"
            aria-label="Competition options"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen(!open)}
            className={`pr-1.5 xl:pr-2 pl-0.5 h-full inline-flex items-center rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${active ? "text-gold-400" : "text-white/60 group-hover:text-white"}`}
          >
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={`h-3 w-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
              <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {active ? <NavIndicator /> : <span className="nav-hover-line" aria-hidden="true" />}
        </div>
      )}
      <ul
        id={id}
        hidden={!open}
        className={
          mobile
            ? "py-2 pl-4 border-l border-gold-500/40"
            : "nav-dropdown absolute top-full left-1/2 -translate-x-1/2 pt-3 w-64"
        }
      >
        {mobile ? (
          links.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} onClick={close} aria-current={pathname === href ? "page" : undefined} className={`block px-3 py-3 text-sm rounded hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${pathname === href ? "text-gold-400" : "text-white/80"}`}>
                {label}
              </Link>
            </li>
          ))
        ) : (
          <li className="border border-white/10 bg-navy-900 p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.4)]">
            <ul>
              {links.map(({ label, href, note }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={close}
                    aria-current={pathname === href ? "page" : undefined}
                    className="group/item flex items-start gap-3 px-3 py-2.5 hover:bg-white/[0.06] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                  >
                    <span className={`mt-1.5 h-1.5 w-1.5 rounded-full flex-shrink-0 ${pathname === href ? "bg-gold-400" : "bg-white/25 group-hover/item:bg-gold-500"} transition-colors`} aria-hidden="true" />
                    <span>
                      <span className={`block text-sm font-sans ${pathname === href ? "text-gold-400" : "text-white"}`}>{label}</span>
                      <span className="block text-xs text-white/50 mt-0.5">{note}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        )}
      </ul>
    </div>
  );
}
