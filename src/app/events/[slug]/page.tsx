import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { events as allEvents } from "@/data/events";
import { requestTime } from "@/lib/requestTime";
import { isPastEvent } from "@/lib/events";
import { EventRegistration } from "@/components/shared/EventRegistration";
import { CTASection } from "@/components/shared/CTASection";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const categoryColour: Record<string, string> = {
  Careers: "bg-navy-800 text-gold-400",
  Skills: "bg-navy-800 text-cream-200",
  Mooting: "bg-gold-500/15 text-gold-500",
  Networking: "bg-navy-800 text-cream-200",
  Debating: "bg-gold-500/15 text-gold-500",
  Social: "bg-navy-800 text-cream-200",
  Inclusion: "bg-gold-500/15 text-gold-500",
};

function formatFullDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    timeZone: "Europe/London",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export async function generateStaticParams() {
  return allEvents.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = allEvents.find((e) => e.slug === slug);
  if (!event) return { title: "Event Not Found" };
  return {
    title: event.title,
    description: event.description,
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = allEvents.find((e) => e.slug === slug);
  if (!event) notFound();

  const now = await requestTime();
  const initialNow = now;
  const isPast = isPastEvent(event, initialNow);
  const related = allEvents
    .filter((e) => e.slug !== slug && e.category === event.category)
    .slice(0, 2);

  const paragraphs = (event.fullDescription ?? event.description)
    .split("\n\n")
    .filter(Boolean);

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="bg-navy-900 pt-32 pb-16 md:pt-40 md:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(201,165,90,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(201,165,90,0.6) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
          {/* Breadcrumb */}
          <nav
            className="flex items-center gap-2 text-white/40 text-xs font-sans mb-8"
            aria-label="Breadcrumb"
          >
            <Link href="/events" className="hover:text-white transition-colors">
              Events
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white/60">{event.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span
              className={`text-[0.6rem] font-sans font-semibold tracking-widest uppercase px-2.5 py-1 ${categoryColour[event.category] ?? "bg-navy-800 text-gold-400"}`}
            >
              {event.category}
            </span>
            {isPast && (
              <span className="text-[0.6rem] font-sans font-semibold tracking-widest uppercase px-2.5 py-1 bg-white/10 text-white/50">
                Past Event
              </span>
            )}
          </div>

          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white font-light leading-[1.05] max-w-4xl text-balance">
            {event.title}
          </h1>

          {/* Meta strip */}
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/60 font-sans font-light">
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-gold-500 flex-shrink-0"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="12" height="12" rx="1.5" />
                <path d="M5 1v2M11 1v2M2 6h12" strokeLinecap="round" />
              </svg>
              {formatFullDate(event.date)}
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-gold-500 flex-shrink-0"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                aria-hidden="true"
              >
                <circle cx="8" cy="8" r="6" />
                <path d="M8 4.5V8l2.5 2" strokeLinecap="round" />
              </svg>
              {event.time}
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-gold-500 flex-shrink-0"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                aria-hidden="true"
              >
                <path d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6c0 3.5 4.5 9 4.5 9s4.5-5.5 4.5-9c0-2.485-2.015-4.5-4.5-4.5z" />
                <circle cx="8" cy="6" r="1.5" />
              </svg>
              {event.location}
            </div>
            {event.capacity && (
              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-gold-500 flex-shrink-0"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  aria-hidden="true"
                >
                  <circle cx="6" cy="5" r="2.5" />
                  <path
                    d="M1.5 13.5c0-2.485 2.015-4.5 4.5-4.5s4.5 2.015 4.5 4.5"
                    strokeLinecap="round"
                  />
                  <circle cx="11.5" cy="5" r="2" />
                  <path
                    d="M13.5 13.5c0-1.933-1.343-3.565-3.2-4.183"
                    strokeLinecap="round"
                  />
                </svg>
                {event.capacity}
              </div>
            )}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-gold-500/40 via-gold-500/20 to-transparent" />
      </section>

      {/* ── Content ────────────────────────────────────────── */}
      <section className="bg-cream-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Main content */}
            <AnimatedSection className="lg:col-span-7" variant="fadeLeft">
              <div className="prose-custom space-y-5">
                {paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="text-ink-700 text-base md:text-lg leading-relaxed font-light"
                  >
                    {p}
                  </p>
                ))}
              </div>

              {event.posters && event.posters.length > 0 && (
                <div className="mt-12 space-y-6">
                  {event.posters.map((poster) => (
                    <a
                      key={poster.src}
                      href={poster.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block focus-visible:outline-2 focus-visible:outline-gold-500"
                    >
                      <Image
                        src={poster.src}
                        alt={poster.alt}
                        width={1080}
                        height={1350}
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        className="w-full h-auto border border-gold-500/20"
                      />
                    </a>
                  ))}
                </div>
              )}

              {/* Speakers */}
              {event.speakers && event.speakers.length > 0 && (
                <div className="mt-12">
                  <p className="section-label text-gold-500 mb-5">Speakers</p>
                  <ul className="space-y-3">
                    {event.speakers.map((s) => (
                      <li key={s} className="flex items-start gap-3">
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-ink-700 text-sm font-light">
                          {s}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Collaborators */}
              {event.collaborators && event.collaborators.length > 0 && (
                <div className="mt-12">
                  <p className="section-label text-gold-500 mb-5">
                    Co-hosted with
                  </p>
                  <ul className="space-y-3">
                    {event.collaborators.map((c) => (
                      <li key={c.name} className="flex items-start gap-3">
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0"
                          aria-hidden="true"
                        />
                        {c.url ? (
                          <a
                            href={c.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-ink-700 text-sm font-light hover:text-gold-600 transition-colors"
                          >
                            {c.name} ↗
                          </a>
                        ) : (
                          <span className="text-ink-700 text-sm font-light">
                            {c.name}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {event.competitionId && (
                <Link
                  className="hub-link"
                  href={`/competitions#${event.competitionId}`}
                >
                  Competition record, leaderboard and results →
                </Link>
              )}
              {event.organiser === "partner" && (
                <p className="text-ink-700 mt-6">
                  External partner event
                  {event.partnerName
                    ? ` organised by ${event.partnerName}`
                    : ""}
                  .
                </p>
              )}

              {/* Tags */}
              {event.tags && event.tags.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-2">
                  {event.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[0.6rem] font-sans font-semibold tracking-wider uppercase text-ink-400 border border-ink-200 px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </AnimatedSection>

            {/* Sidebar */}
            <AnimatedSection
              className="lg:col-span-4 lg:col-start-9"
              variant="fadeRight"
              delay={0.15}
            >
              <div className="bg-navy-900 p-8 sticky top-24">
                <p className="section-label text-gold-400 mb-6">
                  Event Details
                </p>

                <dl className="space-y-5 mb-8">
                  {[
                    { label: "Date", value: formatFullDate(event.date) },
                    { label: "Time", value: event.time },
                    { label: "Location", value: event.location },
                    ...(event.capacity
                      ? [{ label: "Capacity", value: event.capacity }]
                      : []),
                    { label: "Category", value: event.category },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <dt className="text-[0.6rem] font-sans font-semibold tracking-widest uppercase text-white/30 mb-1">
                        {label}
                      </dt>
                      <dd className="text-white/80 text-sm font-light">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="pt-6 border-t border-white/10">
                  <EventRegistration event={event} initialNow={initialNow} />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── Related events ─────────────────────────────────── */}
      {related.length > 0 && (
        <section className="bg-white py-16 border-t border-ink-100">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <p className="section-label text-gold-500 mb-3">More Events</p>
            <h2 className="font-serif text-3xl text-navy-900 font-light mb-10">
              Similar Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((e) => (
                <Link
                  key={e.id}
                  href={`/events/${e.slug}`}
                  className="group flex gap-5 p-6 border border-ink-100 hover:border-gold-500/30 transition-all duration-200 bg-cream-50 hover:bg-white"
                >
                  <div className="text-center flex-shrink-0 w-12">
                    <p className="font-sans text-2xl font-semibold text-navy-900 leading-none">
                      {new Date(e.date).toLocaleDateString("en-GB", {
                        timeZone: "Europe/London",
                        day: "numeric",
                      })}
                    </p>
                    <p className="font-sans text-[0.6rem] font-semibold tracking-widest uppercase text-gold-500 mt-0.5">
                      {new Date(e.date)
                        .toLocaleDateString("en-GB", {
                          timeZone: "Europe/London",
                          month: "short",
                        })
                        .toUpperCase()}
                    </p>
                  </div>
                  <div>
                    <p className="section-label text-gold-500 mb-1">
                      {e.category}
                    </p>
                    <h3 className="font-serif text-xl text-navy-900 font-light group-hover:text-navy-700 transition-colors leading-snug">
                      {e.title}
                    </h3>
                    <p className="text-ink-400 text-xs mt-1">{e.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        heading="Don't miss future events."
        subheading="Join BCU Law & Debating Society to receive event announcements and access the full programme."
      />
    </>
  );
}
