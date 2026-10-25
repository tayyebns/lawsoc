import { societyStats } from "@/data/societyStats";
import type { Metadata } from "next";
import { PageHero }    from "@/components/shared/PageHero";
import { CTASection }  from "@/components/shared/CTASection";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/ui/AnimatedSection";
import { siteConfig }  from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about BCU Law & Debating Society, our mission, history, values, and how we prepare Birmingham City University law students for successful legal careers.",
};

const values = [
  {
    title: "Professional Excellence",
    body: "We hold ourselves to the highest standards in everything we do, from the quality of our events to how we support every member's development.",
  },
  {
    title: "Inclusivity",
    body: "We welcome every BCU law student. Our Participation & Inclusion Executive ensures that professional opportunities are accessible to all, regardless of background.",
  },
  {
    title: "Ambition",
    body: "We believe in the potential of our members and create opportunities that go far beyond what the degree alone can offer.",
  },
  {
    title: "Commercial Awareness",
    body: "We actively bridge the gap between legal theory and commercial practice, preparing our members to engage confidently with the business of law.",
  },
];

const activities = [
  {
    term: "Autumn",
    items: [
      "Freshers Welcome Evening",
      "Pupillage & Bar Careers Panel",
      "Pro Bono Law Clinic Information Session",
      "Mooting Training Programme Begins",
    ],
  },
  {
    term: "Spring",
    items: [
      "Spring Networking Evening",
      "Training Contract Panel",
      "Interview Preparation Masterclass",
      "Internal Moot Competition",
    ],
  },
  {
    term: "Summer",
    items: [
      "City Law Firm Insight Evening",
      "CVs & Applications Workshop",
      "Commercial Awareness Bootcamp",
      "Mock Trial & Annual Networking Dinner",
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Us"
        title={
          <>
            BCU Law &amp;{" "}
            <em className="not-italic text-gold-400">Debating</em>
            <br />
            Society
          </>
        }
        description="The premier student-led organisation at BCU dedicated to fostering professional excellence and commercial awareness among aspiring legal practitioners."
      />

      {/* Harvard Law-style institutional stat strip */}
      <section className="bg-white border-b border-ink-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 flex items-baseline gap-5">
          <p
            className="font-serif text-navy-900 leading-none"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            {societyStats[0].value}
          </p>
          <p className="section-label text-ink-400">Active Members</p>
        </div>
      </section>

      {/* Mission & History */}
      <section className="bg-cream-50 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

            <AnimatedSection className="lg:col-span-5" variant="fadeLeft">
              <p className="section-label text-gold-500 mb-5">Our Mission</p>
              <h2 className="font-serif text-4xl md:text-5xl text-navy-900 font-light leading-tight">
                More than a society.
                <br />
                <em className="not-italic text-gold-500">A launchpad.</em>
              </h2>
              <div className="w-12 h-px bg-gold-500 my-8" aria-hidden="true" />
              <p className="text-ink-500 text-base leading-relaxed font-light">
                BCU Law &amp; Debating Society is the premier student-led organisation at Birmingham City University dedicated to fostering professional excellence and commercial awareness among aspiring legal practitioners.
              </p>
              <p className="text-ink-500 text-base leading-relaxed font-light mt-4">
                We bridge the gap between academic study and professional practice through advocacy initiatives, networking opportunities, and a full programme of events, from mock trials to networking dinners.
              </p>
            </AnimatedSection>

            <AnimatedSection className="lg:col-span-6 lg:col-start-7" variant="fadeRight" delay={0.15}>
              <p className="section-label text-gold-500 mb-5">Our History</p>
              <h2 className="font-serif text-4xl md:text-5xl text-navy-900 font-light leading-tight">
                Founded in{" "}
                <em className="not-italic text-gold-500">{siteConfig.foundedYear}</em>
              </h2>
              <div className="w-12 h-px bg-gold-500 my-8" aria-hidden="true" />
              <p className="text-ink-500 text-base leading-relaxed font-light">
                BCU Law &amp; Debating Society was founded in 2017 by a group of students who recognised a gap between legal education and the professional world. What began as a small community of ambitious students has grown into one of BCU&rsquo;s most active and respected societies.
              </p>
              <p className="text-ink-500 text-base leading-relaxed font-light mt-4">
                Today, under new executive leadership, the society continues to expand its professional networking programme, strengthen corporate connections, and deliver an ever-broader range of advocacy and mooting workshops.
              </p>
            </AnimatedSection>

          </div>
        </div>
      </section>

      {/* Annual programme */}
      <section className="bg-white py-20 md:py-24 border-y border-ink-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <AnimatedSection className="max-w-2xl mb-16">
            <p className="section-label text-gold-500 mb-4">What We Do</p>
            <h2 className="font-serif text-4xl md:text-5xl text-navy-900 font-light leading-tight">
              Our Annual Programme
            </h2>
            <p className="mt-5 text-ink-500 text-base font-light leading-relaxed">
              Each year we run a full programme of events across three terms, covering every dimension of professional legal development.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink-100">
            {activities.map((term) => (
              <StaggerItem key={term.term}>
                <div className="bg-white p-8 md:p-10">
                  <p className="section-label text-gold-500 mb-6">{term.term} Term</p>
                  <ul className="space-y-4">
                    {term.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0" aria-hidden="true" />
                        <span className="text-ink-700 text-sm font-light leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Values */}
      <section className="bg-navy-900 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <AnimatedSection className="mb-16">
            <p className="section-label text-gold-400 mb-4">Our Values</p>
            <h2 className="font-serif text-4xl md:text-5xl text-white font-light leading-tight">
              What We Stand For
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
            {values.map((value, i) => (
              <StaggerItem key={value.title}>
                <div className={`bg-navy-900 p-8 md:p-10 hover:bg-navy-800 transition-colors duration-300 border-white/5 ${i > 0 ? "border-t sm:border-t-0 sm:border-l" : ""} ${i >= 2 ? "lg:border-t-0" : ""} ${i === 2 ? "sm:border-l-0 lg:border-l" : ""}`}>
                  <div className="w-8 h-px bg-gold-500 mb-8" aria-hidden="true" />
                  <h3 className="font-serif text-2xl text-white font-light mb-4">{value.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed font-light">{value.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Stats */}

      {/* Why join */}
      <section className="bg-cream-100 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <AnimatedSection>
              <p className="section-label text-gold-500 mb-5">Why Join</p>
              <h2 className="font-serif text-4xl md:text-5xl text-navy-900 font-light leading-tight">
                The Case for
                <br />
                <em className="not-italic text-gold-500">Membership</em>
              </h2>
              <div className="w-12 h-px bg-gold-500 my-8" aria-hidden="true" />
              <p className="text-ink-500 text-base leading-relaxed font-light">
                The legal profession is competitive. Training contract acceptance rates at top firms are under 5%. The difference between candidates who succeed and those who don&rsquo;t is rarely academic ability, it&rsquo;s the experience, commercial awareness, and professional network they have built.
              </p>
              <p className="text-ink-500 text-base leading-relaxed font-light mt-4">
                BCU Law &amp; Debating Society is the most direct way to build all three while you study. From mock trials to insight evenings with City firms, we give you the tools to compete at the highest level.
              </p>
            </AnimatedSection>

            <AnimatedSection variant="fadeRight" delay={0.15} className="flex flex-col justify-center">
              <div className="bg-navy-900 p-10 space-y-6">
                {[
                  "Access to careers events, insight evenings, and networking opportunities with legal professionals.",
                  "Practical experience through mooting, mock trials, and debating competitions.",
                  "A supportive community of ambitious law students at every stage of their degree.",
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0" aria-hidden="true" />
                    <p className="text-white/70 text-base font-light leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
