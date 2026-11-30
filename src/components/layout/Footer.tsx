import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";

const footerNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/calendar", label: "Calendar" },
  { href: "/competitions", label: "Competitions" },
  { href: "/committee", label: "Committee" },
  { href: "/publications", label: "Publications" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white" aria-label="Site footer">
      {/* Gold top rule */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-3 mb-6 group"
            >
              <div className="relative w-10 h-10 flex-shrink-0">
                <Image
                  src="/images/branding/Logo.png"
                  alt="BCU Law Society"
                  fill
                  className="object-contain"
                  sizes="40px"
                />
              </div>
              <div>
                <p className="font-sans text-[0.6rem] font-semibold tracking-[0.2em] uppercase text-gold-500 leading-none">
                  Birmingham City University
                </p>
                <p className="font-serif text-xl text-white font-light leading-none mt-1 tracking-wide">
                  Law &amp; Debating Society
                </p>
              </div>
            </Link>
            <p className="text-white/55 text-sm leading-relaxed max-w-xs font-light">
              From mock trials to networking dinners, the premier student-led
              society at BCU dedicated to professional excellence and commercial
              awareness since 2017.
            </p>
            <div className="mt-6 flex items-center gap-4">
              {/* Instagram */}
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white/60 hover:text-gold-400 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-white/60 hover:text-gold-400 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              {/* Email */}
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email"
                className="text-white/60 hover:text-gold-400 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 md:col-start-7">
            <p className="section-label text-gold-500/80 mb-5">Navigation</p>
            <ul className="space-y-3" role="list">
              {footerNav.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/55 hover:text-white text-sm font-light transition-colors duration-200 hover:translate-x-0.5 inline-block"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <p className="section-label text-gold-500/80 mb-5">Get In Touch</p>
            <div className="space-y-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-white/55 hover:text-gold-400 text-sm font-light block transition-colors duration-200"
              >
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.social.bcusu}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/55 hover:text-gold-400 text-sm font-light block transition-colors duration-200"
              >
                BCU Students&rsquo; Union
              </a>
              <p className="text-white/60 text-xs font-light pt-2">
                Responds within 48 hours during term time.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-white/60 text-xs font-light">
            {`© ${year} BCU Law & Debating Society, Birmingham City University. All rights reserved.`}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={siteConfig.joinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/60 hover:text-gold-400 transition-colors text-xs font-sans font-semibold tracking-widest uppercase"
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
            <a
              href="https://www.keystonedigitalstrategy.co.uk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white/60 transition-colors text-[0.6rem] font-sans tracking-wide"
            >
              Built by Keystone
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
