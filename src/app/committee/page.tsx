import { governanceDocuments } from "@/data/governance";
import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/shared/CTASection";
import { CommitteeCard } from "@/components/shared/CommitteeCard";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { committeeMembers } from "@/data/committeeMembers";

export const metadata: Metadata = {
  title: "Committee",
  description:
    "Meet the 2026/27 BCU Law & Debating Society executive, intermediary and subsidiary committees, including Head of Development Maryam Ahmad.",
};

export default function CommitteePage() {
  const president = committeeMembers.find((m) => m.position === "President");
  const rest = committeeMembers.filter((m) => m.position !== "President" && (m.committee === undefined || m.committee === "executive"));
  const intermediary = committeeMembers.filter((m) => m.committee === "intermediary");
  const subsidiary = committeeMembers.filter((m) => m.committee === "subsidiary");

  return (
    <>
      <PageHero
        label="The Committee"
        title={
          <>
            Our <em className="not-italic text-gold-400">People</em>
          </>
        }
        description="Meet the 2026/27 executive, intermediary and subsidiary committees, the students who lead BCU Law & Debating Society and deliver our events, advocacy programme, and professional development initiatives."
      />

      {/* President, featured */}
      {president && (
        <section className="bg-cream-50 py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <AnimatedSection className="mb-12">
              <p className="section-label text-gold-500 mb-3">
                Society Leadership
              </p>
              <h2 className="font-serif text-4xl text-navy-900 font-light">
                President
              </h2>
            </AnimatedSection>

            {/* Featured president layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <AnimatedSection className="lg:col-span-4" variant="fadeLeft">
                <CommitteeCard member={president} />
              </AnimatedSection>
              <AnimatedSection
                className="lg:col-span-7 lg:col-start-6 lg:pt-2"
                variant="fadeRight"
                delay={0.1}
              >
                <p className="section-label text-gold-500 mb-5">
                  A Message from the President
                </p>
                <blockquote className="font-serif text-3xl md:text-4xl text-navy-900 font-light leading-tight text-balance">
                  &ldquo;True leadership requires a shared vision and commitment
                  to excellence.&rdquo;
                </blockquote>
                <div
                  className="w-10 h-px bg-gold-500 my-8"
                  aria-hidden="true"
                />
                <p className="text-ink-500 text-base leading-relaxed font-light">
                  Under Armaanpreet&rsquo;s leadership, the society is focused
                  on expanding its professional networking programme,
                  strengthening relationships with law firms and chambers, and
                  delivering an advocacy and mooting curriculum that genuinely
                  prepares students for the legal profession.
                </p>
                <p className="text-ink-500 text-base leading-relaxed font-light mt-4">
                  The 2026/27 academic year marks a new chapter for BCU Law
                  &amp; Debating Society, with a stronger corporate connections
                  programme, a broader events calendar, and a renewed commitment
                  to bridging academic study with professional practice.
                </p>
              </AnimatedSection>
            </div>
          </div>
        </section>
      )}

      {/* Rest of executive committee */}
      <section className="bg-white py-20 md:py-28 border-t border-ink-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <AnimatedSection className="mb-12">
            <p className="section-label text-gold-500 mb-3">
              Executive Committee 2026/27
            </p>
            <h2 className="font-serif text-4xl text-navy-900 font-light">
              Executive Committee
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((member) => (
              <StaggerItem key={member.id}>
                <CommitteeCard member={member} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-cream-50 py-20 md:py-28 border-t border-ink-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <AnimatedSection className="mb-12">
            <p className="section-label text-gold-500 mb-3">Intermediary Committee 2026/27</p>
            <h2 className="font-serif text-4xl text-navy-900 font-light">Intermediary Committee</h2>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {intermediary.map((member) => (
              <StaggerItem key={member.id}>
                <CommitteeCard member={member} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28 border-t border-ink-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <AnimatedSection className="mb-12">
            <p className="section-label text-gold-500 mb-3">Subsidiary Committee 2026/27</p>
            <h2 className="font-serif text-4xl text-navy-900 font-light">Subsidiary Committee</h2>
          </AnimatedSection>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {subsidiary.map((member) => (
              <StaggerItem key={member.id}>
                <CommitteeCard member={member} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Code of Conduct & Constitution */}
      <section className="bg-cream-50 py-20 md:py-28 border-t border-ink-100">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <AnimatedSection>
            <p className="section-label text-gold-500 mb-3">
              Transparency & Governance
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-navy-900 font-light mb-6">
              Code of Conduct &amp; Society Constitution
            </h2>
            <div
              className="w-12 h-px bg-gold-500 mx-auto mb-8"
              aria-hidden="true"
            />
            <p className="text-ink-500 text-base leading-relaxed font-light mb-10 max-w-2xl mx-auto">
              We are committed to maintaining a transparent, inclusive, and
              professional environment for all our members. Our Code of Conduct
              outlines the standards expected at all our events, while our
              Society Constitution provides a comprehensive guide to our governance
              and operations.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 text-left">
              {governanceDocuments.map(({ title, href }) => (
                <div key={title} className="hub-card">
                  <h3 className="text-xl text-navy-900 mb-3">{title}</h3>
                  {href ? (
                    <a
                      className="hub-link"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open {title} ↗
                    </a>
                  ) : (
                    <p className="text-ink-500 text-sm">
                      Document awaiting publication.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <CTASection />
    </>
  );
}
