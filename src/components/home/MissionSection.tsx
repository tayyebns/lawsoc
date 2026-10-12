import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";

const pillars = [
  {
    label: "Our Mission",
    heading: "Bridging Theory & Practice",
    body: "The premier student-led society at BCU dedicated to fostering professional excellence and commercial awareness among aspiring legal practitioners.",
  },
  {
    label: "Community",
    heading: "A Supportive Network",
    body: "A network of ambitious students who share a commitment to excellence, inside and outside the classroom.",
  },
  {
    label: "Advocacy",
    heading: "Mock Trials & Mooting",
    body: "From internal mooting competitions to full mock trials with practising barristers, we develop the advocacy skills that define great lawyers.",
  },
  {
    label: "Careers",
    heading: "Connections That Matter",
    body: "Networking dinners, City firm insight evenings, and career workshops that give our members a genuine professional edge.",
  },
];

export function MissionSection() {
  return (
    <section className="bg-white" aria-label="Society mission">
      {/* ── Editorial statement ─────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-12 border-b border-ink-100">
        <AnimatedSection variant="fadeUp">
          <p
            className="font-serif font-light text-navy-900 leading-tight max-w-4xl text-balance"
            style={{ fontSize: "clamp(1.5rem, 2.5vw, 2.25rem)" }}
          >
            From mock trials to networking dinners, we bridge the gap between legal education
            and the professional world.
          </p>
        </AnimatedSection>
      </div>

      {/* ── Four pillars, horizontal definition list ────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {pillars.map((pillar, i) => (
            <StaggerItem key={i} className="h-full">
              <div
                className={`h-full py-10 pr-8 flex flex-col ${
                  i !== 0 ? "lg:border-l lg:pl-8 lg:pr-0 border-ink-100" : ""
                } ${
                  i === 1 || i === 3 ? "sm:border-l sm:pl-8 border-ink-100" : ""
                }`}
              >
                <p className="section-label text-gold-500 mb-4">{pillar.label}</p>
                <h3 className="font-serif text-[1.35rem] text-navy-900 font-light leading-snug mb-3">
                  {pillar.heading}
                </h3>
                <p className="text-ink-500 text-sm leading-relaxed font-light">{pillar.body}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
