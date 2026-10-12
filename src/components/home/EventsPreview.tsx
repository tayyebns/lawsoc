"use client";

import Link from "next/link";
import { events } from "@/data/events";
import { categoriseEvents } from "@/lib/events";
import { useNow } from "@/hooks/useNow";
import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

function formatDate(iso: string) {
  const d = new Date(iso);
  return {
    day: d.toLocaleDateString("en-GB", {
      timeZone: "Europe/London",
      day: "2-digit",
    }),
    month: d
      .toLocaleDateString("en-GB", {
        timeZone: "Europe/London",
        month: "short",
      })
      .toUpperCase(),
    weekday: d.toLocaleDateString("en-GB", {
      timeZone: "Europe/London",
      weekday: "long",
    }),
    long: d.toLocaleDateString("en-GB", {
      timeZone: "Europe/London",
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  };
}

export function EventsPreview({ initialNow }: { initialNow: number }) {
  const next = categoriseEvents(events, useNow(initialNow)).upcoming[0];
  if (!next)
    return (
      <section className="bg-cream-100 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="section-label mb-4">Next Event</p>
          <h2 className="font-serif text-3xl text-navy-900">
            More opportunities on the horizon
          </h2>
          <p className="text-ink-500 mt-4">
            No upcoming events are scheduled. Check back for our next
            announcement.
          </p>
          <Link className="hub-link" href="/events">
            Explore past events →
          </Link>
        </div>
      </section>
    );

  const date = formatDate(next.date);

  return (
    <section className="bg-cream-100 py-16 md:py-20" aria-label="Next event">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-ink-200">
          <AnimatedSection>
            <p className="section-label text-gold-700 flex items-center gap-3">
              <span className="w-5 h-px bg-gold-500/50" aria-hidden="true" />
              Next Event
            </p>
          </AnimatedSection>
          <AnimatedSection variant="fadeRight">
            <Link
              href="/events"
              className="group inline-flex items-center gap-1.5 font-sans text-[0.65rem] font-semibold tracking-widest uppercase text-ink-400 hover:text-navy-900 transition-colors duration-150"
            >
              All Events
              <svg
                className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5"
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
            </Link>
          </AnimatedSection>
        </div>

        <AnimatedSection variant="fadeUp">
          <Link
            href={`/events/${next.slug}`}
            className="group grid grid-cols-12 gap-6 md:gap-10 items-start"
          >
            {/* Date */}
            <div className="col-span-3 sm:col-span-2 lg:col-span-1 pt-1">
              <p
                className="font-sans font-semibold text-navy-900 leading-none tabular-nums"
                style={{ fontSize: "clamp(2.25rem, 4vw, 3.5rem)" }}
              >
                {date.day}
              </p>
              <p className="font-sans text-[0.58rem] font-semibold tracking-widest uppercase text-gold-700 mt-1.5">
                {date.month}
              </p>
            </div>

            {next.posters?.[0] && (
              <div className="hidden lg:block lg:col-span-3 relative aspect-[4/5]">
                <Image
                  src={next.posters[0].src}
                  alt={next.posters[0].alt}
                  fill
                  sizes="25vw"
                  className="object-contain"
                />
              </div>
            )}

            {/* Content */}
            <div
              className={`col-span-9 sm:col-span-10 ${next.posters?.[0] ? "lg:col-span-8" : "lg:col-span-11"}`}
            >
              <p className="section-label text-ink-400 mb-3">{next.category}</p>
              <h3
                className="font-serif text-navy-900 leading-tight group-hover:text-navy-700 transition-colors"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.75rem)" }}
              >
                {next.title}
              </h3>
              <p className="text-ink-500 text-sm font-light leading-relaxed mt-4 max-w-2xl">
                {next.description}
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-xs text-ink-400 font-sans">
                <span>
                  {date.weekday}, {date.long}
                </span>
                <span
                  className="w-px h-3 bg-ink-200 hidden sm:block"
                  aria-hidden="true"
                />
                <span>{next.time}</span>
                <span
                  className="w-px h-3 bg-ink-200 hidden sm:block"
                  aria-hidden="true"
                />
                <span>{next.location}</span>
              </div>
              <div className="mt-6 inline-flex items-center gap-2 font-sans text-[0.65rem] font-semibold tracking-widest uppercase text-navy-900 border-b border-navy-900/30 pb-0.5 group-hover:text-gold-600 group-hover:border-gold-500 transition-all duration-200">
                View Event Details
                <svg
                  className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5"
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
            </div>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
