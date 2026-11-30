"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CompetitionNavigation } from "./CompetitionNavigation";
import Image from "next/image";
import { NavIndicator } from "./NavIndicator";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/calendar", label: "Calendar" },
  { href: "/competitions", label: "Competitions" },
  { href: "/committee", label: "Committee" },
  { href: "/publications", label: "Publications" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
          ${
            scrolled
              ? "bg-navy-900/85 backdrop-blur-md shadow-[0_1px_0_rgba(201,165,90,0.18),0_8px_24px_rgba(0,0,0,0.25)]"
              : "bg-navy-900"
          }`}
      >
        <nav
          className={`max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between transition-[height] duration-300 ${scrolled ? "h-14" : "h-16 md:h-[4.5rem]"}`}
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded"
            aria-label="BCU Law Society, Home"
          >
            <div className="relative w-8 h-8 flex-shrink-0">
              <Image
                src="/images/branding/Logo.png"
                alt="BCU Law Society"
                fill
                className="object-contain"
                sizes="32px"
                preload
              />
            </div>
            <div className="hidden sm:block lg:max-xl:hidden whitespace-nowrap">
              <p className="font-sans text-[0.6rem] font-semibold tracking-[0.2em] uppercase text-gold-500 leading-none">
                Birmingham City University
              </p>
              <p className="font-serif text-white text-[1.1rem] leading-none mt-0.5 font-light tracking-wide">
                Law &amp; Debating Society
              </p>
            </div>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-0.5" role="list">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                {href === "/competitions" ? <CompetitionNavigation  /> : <Link
                  href={href}
                  className={`nav-link group relative inline-flex items-center h-9 whitespace-nowrap px-1.5 xl:px-2 font-sans text-[0.7rem] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded
                    ${
                      isActive(href)
                        ? "text-gold-400"
                        : "text-white/70 hover:text-white"
                    }`}
                  aria-current={isActive(href) ? "page" : undefined}
                >
                  {label}
                  {isActive(href) ? (
                    <NavIndicator />
                  ) : (
                    <span className="nav-hover-line" aria-hidden="true" />
                  )}
                </Link>}
              </li>
            ))}
          </ul>

          {/* CTA + mobile trigger */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href={siteConfig.joinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 whitespace-nowrap font-sans text-[0.65rem] font-semibold tracking-[0.16em] uppercase bg-gold-500 text-navy-900 px-5 py-2.5 hover:bg-gold-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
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

            {/* Mobile hamburger */}
            <button
              className="lg:hidden flex flex-col gap-1.5 p-2 -mr-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <span className="block w-5 h-px bg-current transition-all" />
              <span className="block w-5 h-px bg-current transition-all" />
              <span className="block w-3.5 h-px bg-current transition-all" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        navLinks={navLinks}
        currentPath={pathname}
      />
    </>
  );
}
