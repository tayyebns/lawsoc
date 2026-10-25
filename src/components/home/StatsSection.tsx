import { societyStats } from "@/data/societyStats";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function StatsSection() {
  return (
    <section className="bg-cream-100 border-y border-ink-100" aria-label="Society size">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <AnimatedSection variant="fadeLeft" className="flex items-baseline gap-4">
          <p
            className="font-serif text-navy-900 leading-none"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            {societyStats[0].value}
          </p>
          <p className="section-label text-ink-400">Active Members</p>
        </AnimatedSection>
      </div>
    </section>
  );
}
