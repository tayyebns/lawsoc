import type { Metadata } from "next";
import { PageHero }          from "@/components/shared/PageHero";
import { CTASection }        from "@/components/shared/CTASection";
import { CommitteeCard }     from "@/components/shared/CommitteeCard";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { committeeMembers }  from "@/data/committeeMembers";
import { siteConfig }        from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Committee",
  description:
    "Meet the 2026/27 BCU Law & Debating Society executive committee, Armaanpreet Singh, Mursal Hottak, Gia Dhami, and Dora Smida.",
};

export default function CommitteePage() {
  const president = committeeMembers.find((m) => m.position === "President");
  const rest      = committeeMembers.filter((m) => m.position !== "President");

  return (
    <>
      <PageHero
        label="The Committee"
        title={<>Our <em className="not-italic text-gold-400">People</em></>}
        description="Meet the 2026/27 executive committee, the students who lead BCU Law & Debating Society and deliver our events, advocacy programme, and professional development initiatives."
      />

      {/* President, featured */}
      {president && (
        <section className="bg-cream-50 py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <AnimatedSection className="mb-12">
              <p className="section-label text-gold-500 mb-3">Society Leadership</p>
              <h2 className="font-serif text-4xl text-navy-900 font-light">President</h2>
            </AnimatedSection>

            {/* Featured president layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <AnimatedSection className="lg:col-span-4" variant="fadeLeft">
                <CommitteeCard member={president} />
              </AnimatedSection>
              <AnimatedSection className="lg:col-span-7 lg:col-start-6 lg:pt-2" variant="fadeRight" delay={0.1}>
                <p className="section-label text-gold-500 mb-5">A Message from the President</p>
                <blockquote className="font-serif text-3xl md:text-4xl text-navy-900 font-light leading-tight text-balance">
                  &ldquo;True leadership requires a shared vision and commitment to excellence.&rdquo;
                </blockquote>
                <div className="w-10 h-px bg-gold-500 my-8" aria-hidden="true" />
                <p className="text-ink-500 text-base leading-relaxed font-light">
                  Under Armaanpreet&rsquo;s leadership, the society is focused on expanding its professional networking programme, strengthening relationships with law firms and chambers, and delivering an advocacy and mooting curriculum that genuinely prepares students for the legal profession.
                </p>
                <p className="text-ink-500 text-base leading-relaxed font-light mt-4">
                  The 2026/27 academic year marks a new chapter for BCU Law &amp; Debating Society, with a stronger corporate connections programme, a broader events calendar, and a renewed commitment to bridging academic study with professional practice.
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
            <p className="section-label text-gold-500 mb-3">Executive Committee 2026/27</p>
            <h2 className="font-serif text-4xl text-navy-900 font-light">
              The Full Committee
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

      {/* Code of Conduct & Handbook */}
      <section className="bg-cream-50 py-20 md:py-28 border-t border-ink-100">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <AnimatedSection>
            <p className="section-label text-gold-500 mb-3">Transparency & Governance</p>
            <h2 className="font-serif text-3xl md:text-4xl text-navy-900 font-light mb-6">
              Code of Conduct &amp; Society Handbook
            </h2>
            <div className="w-12 h-px bg-gold-500 mx-auto mb-8" aria-hidden="true" />
            <p className="text-ink-500 text-base leading-relaxed font-light mb-10 max-w-2xl mx-auto">
              We are committed to maintaining a transparent, inclusive, and professional environment for all our members. Our Code of Conduct outlines the standards expected at all our events, while our Society Handbook provides a comprehensive guide to our governance and operations.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="/documents/BCU_Law_Society_Code_of_Conduct.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 bg-navy-900 text-white font-sans text-[0.65rem] font-semibold tracking-[0.18em] uppercase px-8 py-4 hover:bg-navy-800 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 w-full sm:w-auto justify-center"
              >
                Code of Conduct
                <svg className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a 
                href="/documents/BCU_Law_Society_Handbook.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 bg-gold-500 text-navy-900 font-sans text-[0.65rem] font-semibold tracking-[0.18em] uppercase px-8 py-4 hover:bg-gold-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 w-full sm:w-auto justify-center"
              >
                Society Handbook
                <svg className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <CTASection />
    </>
  );
}
