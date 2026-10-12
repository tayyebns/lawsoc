import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { contactLinks } from "@/data/contactLinks";
import { siteConfig } from "@/data/siteConfig";
import { committeeMembers } from "@/data/committeeMembers";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with BCU Law & Debating Society, email us, connect on social media, or reach a committee member directly.",
};

const keyContacts = committeeMembers.filter((m) =>
  ["President", "Secretary"].includes(m.position),
);

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title={
          <>
            Get In <em className="not-italic text-gold-400">Touch</em>
          </>
        }
        description="Questions about events, membership, or working with us? Reach us directly."
      />

      {/* ── Primary contact, email hero ─────────────────────── */}
      <section className="bg-cream-50 pt-16 pb-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <AnimatedSection>
            <p className="section-label text-gold-500 mb-6 flex items-center gap-3">
              <span className="w-5 h-px bg-gold-500/50" aria-hidden="true" />
              Email
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group inline-block max-w-full break-all"
              aria-label={`Email BCU Law & Debating Society at ${siteConfig.email}`}
            >
              <p
                className="font-serif font-light text-navy-900 group-hover:text-gold-600 transition-colors duration-200 leading-none"
                style={{ fontSize: "clamp(1.75rem, 4vw, 3.5rem)" }}
              >
                {siteConfig.email}
              </p>
            </a>
            <p className="text-ink-400 text-sm font-light mt-4">
              {contactLinks.responseTime}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── Other channels ───────────────────────────────────── */}
      <section className="bg-cream-50 pt-12 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-ink-100 mt-10">
            {[
              {
                label: "Instagram",
                value: "@bcu.lawsociety",
                href: contactLinks.instagram,
                note: "Event announcements & society news",
              },
              {
                label: "LinkedIn",
                value: "bculawsociety",
                href: contactLinks.linkedin,
                note: "Professional updates & opportunities",
              },
              {
                label: "BCU Students’ Union",
                value: "bcusu.com/organisation/law",
                href: contactLinks.bcusu,
                note: "Membership & official page",
              },
            ].map((ch, i) => (
              <a
                key={ch.label}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex min-w-0 flex-col justify-between p-8 bg-white hover:bg-cream-50 transition-colors duration-200 ${i !== 0 ? "border-t md:border-t-0 md:border-l border-ink-100" : ""}`}
              >
                <div>
                  <p className="section-label text-gold-500 mb-3">{ch.label}</p>
                  <p className="font-serif text-xl break-words text-navy-900 font-light group-hover:text-navy-700 transition-colors leading-snug">
                    {ch.value}
                  </p>
                </div>
                <div className="flex items-end justify-between mt-6">
                  <p className="text-ink-400 text-xs font-light">{ch.note}</p>
                  <svg
                    className="w-3.5 h-3.5 text-ink-300 group-hover:text-gold-500 transition-colors flex-shrink-0 ml-3"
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
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Committee contacts ───────────────────────────────── */}
      <section className="bg-white py-16 md:py-20 border-t border-ink-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <AnimatedSection className="mb-12">
            <p className="section-label text-gold-500 mb-3">Committee</p>
            <h2
              className="font-serif font-light text-navy-900 leading-tight"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.75rem)" }}
            >
              Key Contacts
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink-100">
            {keyContacts.map((member) => (
              <StaggerItem key={member.id}>
                <div className="bg-white p-8 md:p-10 flex flex-col h-full">
                  <div className="flex-1">
                    <p className="section-label text-gold-500 mb-2">
                      {member.position}
                    </p>
                    <Link href={`/committee/${member.slug}`} className="group">
                      <h3 className="font-serif text-2xl text-navy-900 font-light group-hover:text-navy-700 transition-colors leading-snug">
                        {member.name}
                      </h3>
                    </Link>
                    <div
                      className="w-6 h-px bg-gold-500 mt-5 mb-5"
                      aria-hidden="true"
                    />
                    <p className="text-ink-500 text-sm leading-relaxed font-light line-clamp-2">
                      {member.bio.split(". ")[0]}.
                    </p>
                  </div>
                  <div className="mt-8 pt-6 border-t border-ink-100 flex items-center justify-between">
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="group/link inline-flex items-center gap-1.5 font-sans text-[0.65rem] font-semibold tracking-widest uppercase text-navy-900 hover:text-gold-600 transition-colors border-b border-navy-900/20 hover:border-gold-500 pb-0.5"
                      >
                        Email
                        <svg
                          className="w-3 h-3 transition-transform duration-200 group-hover/link:translate-x-0.5"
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
                    )}
                    <Link
                      href={`/committee/${member.slug}`}
                      className="text-[0.6rem] font-sans font-semibold tracking-widest uppercase text-ink-300 hover:text-navy-900 transition-colors"
                    >
                      Profile →
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
}
