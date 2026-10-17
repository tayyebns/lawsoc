"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { CompetitionNavigation } from "./CompetitionNavigation";
import { siteConfig } from "@/data/siteConfig";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { href: string; label: string }[];
  currentPath: string;
}

export function MobileMenu({
  isOpen,
  onClose,
  navLinks,
  currentPath,
}: MobileMenuProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Focus the close button when menu opens
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const isActive = (href: string) =>
    href === "/" ? currentPath === "/" : currentPath.startsWith(href);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-navy-950/80 backdrop-blur-sm transition-opacity duration-300 lg:hidden
          ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        inert={!isOpen}
        style={{ visibility: isOpen ? "visible" : "hidden" }}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const items =
            drawerRef.current?.querySelectorAll<HTMLElement>("a[href], button");
          if (!items?.length) return;
          const first = items[0],
            last = items[items.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed top-0 right-0 bottom-0 z-50 w-72 bg-navy-900 flex flex-col lg:hidden
          transition-transform duration-300 ease-[cubic-bezier(0.22,0.03,0.26,1)]
          ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 h-16 border-b border-white/10">
          <p className="font-serif text-white text-base font-light">
            Navigation
          </p>
          <button
            ref={closeRef}
            onClick={onClose}
            className="text-white/60 hover:text-white transition-colors p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded"
            aria-label="Close menu"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 4l12 12M16 4L4 16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto px-6 py-8">
          <ul className="space-y-1" role="list">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                {href === "/competitions" ? <CompetitionNavigation mobile onNavigate={onClose} /> : <Link
                  href={href}
                  onClick={onClose}
                  className={`flex items-center justify-between py-3.5 font-sans text-sm font-medium tracking-wide border-b border-white/10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded
                    ${isActive(href) ? "text-gold-400" : "text-white/70 hover:text-white"}`}
                  aria-current={isActive(href) ? "page" : undefined}
                >
                  {label}
                  {isActive(href) && (
                    <span
                      className="w-1 h-1 rounded-full bg-gold-500"
                      aria-hidden="true"
                    />
                  )}
                </Link>}
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA */}
        <div className="px-6 pb-10 pt-4 border-t border-white/10">
          <a
            href={siteConfig.joinUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center justify-center gap-2 w-full bg-gold-500 text-navy-900 font-sans text-xs font-semibold tracking-[0.15em] uppercase py-4 hover:bg-gold-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
          >
            Join Our Society
            <svg
              className="w-3 h-3"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 6h10M7 2l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <p className="text-center text-white/60 text-[0.65rem] tracking-wider mt-4">
            BCU Law &amp; Debating Society © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </>
  );
}
