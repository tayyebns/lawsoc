import type { Metadata } from "next";
import { notFound }     from "next/navigation";
import Image            from "next/image";
import Link             from "next/link";
import { committeeMembers } from "@/data/committeeMembers";
import { CTASection }   from "@/components/shared/CTASection";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export async function generateStaticParams() {
  return committeeMembers.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = committeeMembers.find((m) => m.slug === slug);
  if (!member) return { title: "Not Found" };
  return {
    title: `${member.name}, ${member.position}`,
    description: `${member.name} is the ${member.position} of BCU Law & Debating Society.`,
  };
}

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}

// Split bio into readable paragraphs at sentence boundaries
function splitBio(bio: string): string[] {
  const sentences = bio.match(/[^.!?]+[.!?]+/g) ?? [bio];
  const paras: string[] = [];
  let current = "";
  sentences.forEach((s, i) => {
    current += s.trim() + " ";
    // Break into paragraph every ~2-3 sentences
    if ((i + 1) % 2 === 0 || i === sentences.length - 1) {
      const t = current.trim();
      if (t) paras.push(t);
      current = "";
    }
  });
  return paras.filter(Boolean);
}

export default async function CommitteeMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const member = committeeMembers.find((m) => m.slug === slug);
  if (!member) notFound();

  const currentIndex = committeeMembers.findIndex((m) => m.slug === slug);
  const prev = committeeMembers[currentIndex - 1];
  const next = committeeMembers[currentIndex + 1];
  const paras = splitBio(member.bio);

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="bg-navy-900 pt-32 pb-14 md:pt-44 md:pb-18 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(rgba(201,165,90,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,165,90,1) 1px, transparent 1px)`,
            backgroundSize: "100px 100px",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-white/35 text-[0.65rem] font-sans font-medium tracking-wider uppercase mb-10" aria-label="Breadcrumb">
            <Link href="/committee" className="hover:text-white/70 transition-colors">Committee</Link>
            <span className="text-white/20" aria-hidden="true">/</span>
            <span className="text-white/50">{member.name}</span>
          </nav>

          <p className="section-label text-gold-400 mb-5">{member.position}</p>
          <h1
            className="font-serif font-light text-white leading-[1.0] tracking-tight"
            style={{ fontSize: "clamp(3rem, 7vw, 6.5rem)" }}
          >
            {member.name}
          </h1>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-gold-500/40 via-gold-500/15 to-transparent" />
      </section>

      {/* ── Profile body ───────────────────────────────────── */}
      <section className="bg-cream-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">

            {/* Photo */}
            <AnimatedSection className="lg:col-span-3" variant="fadeLeft">
              <div className="relative bg-navy-900 overflow-hidden aspect-square">
                {member.photo ? (
                  <Image
                    src={member.photo}
                    style={{
              objectPosition: member.photoPosition ?? "center",
              scale: member.photoScale,
            }}
                    alt={member.name}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    priority
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950">
                    <span
                      className="font-serif text-white/15 font-light select-none"
                      style={{ fontSize: "clamp(4rem, 8vw, 6rem)" }}
                    >
                      {getInitials(member.name)}
                    </span>
                  </div>
                )}
                {/* Gold accent at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500" />
              </div>

              {/* Contact details below photo */}
              <div className="mt-6 space-y-4 border-t border-ink-100 pt-6">
                {member.email && (
                  <div>
                    <p className="section-label text-ink-300 mb-1">Email</p>
                    <a
                      href={`mailto:${member.email}`}
                      className="text-navy-900 text-sm font-light hover:text-gold-600 transition-colors break-all"
                    >
                      {member.email}
                    </a>
                  </div>
                )}
                {member.linkedin && (
                  <div>
                    <p className="section-label text-ink-300 mb-1">LinkedIn</p>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy-900 text-sm font-light hover:text-gold-600 transition-colors"
                    >
                      View profile →
                    </a>
                  </div>
                )}
              </div>
            </AnimatedSection>

            {/* Bio */}
            <AnimatedSection className="lg:col-span-8 lg:col-start-5" variant="fadeRight" delay={0.1}>
              <div className="flex items-baseline gap-4 mb-8">
                <p className="section-label text-gold-500">{member.position}</p>
                <div className="flex-1 h-px bg-ink-100" aria-hidden="true" />
              </div>

              <div className="space-y-6">
                {paras.map((para, i) => (
                  <p
                    key={i}
                    className={`font-light leading-relaxed text-balance ${
                      i === 0
                        ? "text-ink-700"
                        : "text-ink-500"
                    }`}
                    style={{ fontSize: i === 0 ? "clamp(1rem, 1.4vw, 1.15rem)" : "0.9375rem" }}
                  >
                    {para}
                  </p>
                ))}
              </div>

              {/* CTA */}
              {member.email && (
                <div className="mt-12 pt-10 border-t border-ink-100 flex flex-wrap items-center gap-6">
                  <a
                    href={`mailto:${member.email}`}
                    className="group inline-flex items-center gap-2 font-sans text-[0.65rem] font-semibold tracking-widest uppercase text-navy-900 border-b border-navy-900/30 pb-0.5 hover:text-gold-600 hover:border-gold-600 transition-all duration-200"
                  >
                    Email {member.name.split(" ")[0]}
                    <svg className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 font-sans text-[0.65rem] font-semibold tracking-widest uppercase text-ink-400 hover:text-navy-900 transition-colors"
                    >
                      LinkedIn Profile
                      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M5 2H2v8h8V7M7 1h4v4M11 1L6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  )}
                </div>
              )}
            </AnimatedSection>

          </div>
        </div>
      </section>

      {/* ── Prev / Next navigation ─────────────────────────── */}
      <nav className="bg-white border-t border-ink-100" aria-label="Committee navigation">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 divide-x divide-ink-100">
            {prev ? (
              <Link
                href={`/committee/${prev.slug}`}
                className="group flex flex-col gap-1 py-8 pr-8 hover:bg-cream-50 transition-colors"
              >
                <span className="section-label text-ink-300">← Previous</span>
                <span
                  className="font-serif text-navy-900 font-light group-hover:text-navy-700 transition-colors mt-1"
                  style={{ fontSize: "clamp(1.1rem, 1.5vw, 1.4rem)" }}
                >
                  {prev.name}
                </span>
                <span className="section-label text-gold-500">{prev.position}</span>
              </Link>
            ) : <div />}
            {next ? (
              <Link
                href={`/committee/${next.slug}`}
                className="group flex flex-col gap-1 py-8 pl-8 text-right hover:bg-cream-50 transition-colors"
              >
                <span className="section-label text-ink-300">Next →</span>
                <span
                  className="font-serif text-navy-900 font-light group-hover:text-navy-700 transition-colors mt-1"
                  style={{ fontSize: "clamp(1.1rem, 1.5vw, 1.4rem)" }}
                >
                  {next.name}
                </span>
                <span className="section-label text-gold-500">{next.position}</span>
              </Link>
            ) : <div />}
          </div>
        </div>
      </nav>

      <CTASection />
    </>
  );
}
