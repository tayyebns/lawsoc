import { siteConfig } from "@/data/siteConfig";

interface CTASectionProps {
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
}

export function CTASection({
  heading = "Be part of something greater.",
  subheading = "Join a community that inspires, supports and empowers BCU law students to achieve their full potential.",
  ctaLabel = "Join Our Society",
}: CTASectionProps) {
  return (
    <section className="bg-navy-950 overflow-hidden" aria-label="Join the society">
      {/* Gold top rule */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-18 md:py-24">
        <div className="border-t border-white/8 pt-14 md:pt-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:items-end">

            {/* Heading */}
            <div className="md:col-span-8">
              <p className="section-label text-gold-400/70 mb-6">Become a Member</p>
              <h2
                className="font-serif font-light text-white leading-tight text-balance"
                style={{ fontSize: "clamp(2.25rem, 4.5vw, 4.5rem)" }}
              >
                {heading}
              </h2>
              <p className="mt-5 text-white/40 text-base font-light leading-relaxed max-w-xl">
                {subheading}
              </p>
            </div>

            {/* CTA block */}
            <div className="md:col-span-3 md:col-start-10 md:text-right flex flex-col md:items-end gap-4">
              <a
                href={siteConfig.joinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 bg-gold-500 text-navy-900 font-sans text-[0.65rem] font-semibold tracking-[0.18em] uppercase px-7 py-4 hover:bg-gold-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 w-fit"
              >
                {ctaLabel}
                <svg
                  className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <p className="text-white/20 text-xs font-sans">Via BCU Students&rsquo; Union</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
