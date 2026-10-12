import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";

const benefits = [
  {
    title: "Commercial Awareness",
    body: "Stay ahead of the legal market with business-focused sessions, workshops, and speaker events. We prepare you to talk confidently about commercial matters in training contract interviews.",
  },
  {
    title: "Competitions & Advocacy",
    body: "Develop real advocacy skills through mooting, negotiation, mock trial, and client interview competitions. We enter national competitions and offer coaching at every level.",
  },
  {
    title: "Employability & Careers",
    body: "From CV clinics to assessment centre prep, our careers programme gives you a genuine advantage. We bring firms directly to you and support your journey from student to solicitor.",
  },
  {
    title: "Networking Opportunities",
    body: "Connect with legal professionals, alumni, and fellow students at our networking dinners and insight evenings, attended by trainees and partners from leading firms.",
  },
  {
    title: "Professional Development",
    body: "Develop the skills that define great lawyers, communication, resilience, leadership, and commercial thinking. We invest in you as a professional, not just a student.",
  },
];

export function BenefitsSection() {
  return (
    <section className="bg-navy-900 pt-16 pb-24 md:pt-20 md:pb-32" aria-label="Benefits of membership">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* ── Left: editorial heading ─────────────────────── */}
          <AnimatedSection className="lg:col-span-4" variant="fadeLeft">
            <div className="lg:sticky lg:top-24">
              <p className="section-label text-gold-400 mb-5">Why Join</p>
              <h2
                className="font-serif font-light text-white leading-tight"
                style={{ fontSize: "clamp(2.5rem, 4vw, 3.75rem)" }}
              >
                The Benefits
                <br />
                of{" "}
                <em className="not-italic text-gold-400">Membership</em>
              </h2>
              <div className="w-10 h-px bg-gold-500 mt-8 mb-8" aria-hidden="true" />
              <p className="text-white/45 text-sm leading-relaxed font-light">
                We go beyond the classroom to prepare you for a successful legal career in every
                dimension that matters.
              </p>
              <div className="mt-10">
                <a
                  href="https://www.bcusu.com/organisation/law/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 font-sans text-[0.65rem] font-semibold tracking-widest uppercase text-gold-400 border-b border-gold-400/40 pb-0.5 hover:border-gold-400 transition-colors duration-200"
                >
                  Join the society
                  <svg className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* ── Right: numbered vertical list ──────────────── */}
          <div className="lg:col-span-7 lg:col-start-6">
            <StaggerContainer className="divide-y divide-white/10 border-t border-white/10">
              {benefits.map((benefit, i) => (
                <StaggerItem key={benefit.title}>
                  <div className="grid grid-cols-12 gap-4 py-9 group min-h-[100px] items-start">
                    {/* Number */}
                    <div className="col-span-2 sm:col-span-1 pt-1">
                      <span className="font-serif text-2xl text-white/12 font-light select-none">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    {/* Content */}
                    <div className="col-span-10 sm:col-span-11">
                      <h3 className="font-serif text-2xl md:text-[1.6rem] text-white font-light leading-snug mb-3">
                        {benefit.title}
                      </h3>
                      <p className="text-white/45 text-sm leading-relaxed font-light">
                        {benefit.body}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

        </div>
      </div>
    </section>
  );
}
