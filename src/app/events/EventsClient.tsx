"use client";

import { useState } from "react";
import Link from "next/link";
import { categoriseEvents } from "@/lib/events";
import { useNow } from "@/hooks/useNow";
import type { Event } from "@/data/events";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";

const categoryColour: Record<string, string> = {
  Careers: "text-gold-700",
  Skills: "text-ink-400",
  Mooting: "text-gold-700",
  Networking: "text-ink-400",
  Debating: "text-gold-700",
  Social: "text-ink-400",
  Inclusion: "text-gold-700",
};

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
  };
}

interface EventsClientProps {
  allEvents: Event[];
  initialNow: number;
}

function EventRow({ event }: { event: Event }) {
  const date = formatDate(event.date);
  return (
    <Link
      href={`/events/${event.slug}`}
      className="group grid grid-cols-12 gap-4 items-start py-7 border-b border-ink-200 hover:bg-cream-50 -mx-6 px-6 lg:-mx-10 lg:px-10 transition-colors duration-150"
    >
      <div className="col-span-2 sm:col-span-1 flex-shrink-0 pt-0.5">
        <p className="font-sans text-2xl md:text-3xl font-semibold text-navy-900 leading-none tabular-nums">
          {date.day}
        </p>
        <p className="font-sans text-[0.6rem] font-semibold tracking-widest uppercase text-gold-700 mt-0.5">
          {date.month} {event.date.slice(0, 4)}
        </p>
      </div>

      <div className="hidden md:flex col-span-2 items-start pt-2">
        <span
          className={`font-sans text-[0.6rem] font-semibold tracking-widest uppercase ${categoryColour[event.category] ?? "text-ink-400"}`}
        >
          {event.category}
        </span>
      </div>

      <div className="col-span-9 sm:col-span-8 md:col-span-6">
        <h3
          className="font-serif text-navy-900 leading-snug group-hover:text-navy-700 transition-colors"
          style={{ fontSize: "clamp(1.15rem, 1.6vw, 1.4rem)" }}
        >
          {event.title}
        </h3>
        {event.organiser === "partner" && (
          <p className="text-ink-700 text-xs mt-2">
            External partner event
            {event.partnerName ? ` · ${event.partnerName}` : ""}
          </p>
        )}
        <p className="text-ink-400 text-xs font-sans mt-1.5">
          {event.time}&nbsp;·&nbsp;{event.location}
        </p>
        {event.tags && event.tags.length > 0 && (
          <div className="hidden sm:flex flex-wrap gap-1.5 mt-3">
            {event.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[0.55rem] font-sans font-semibold tracking-wider uppercase text-ink-400 border border-ink-200 px-2 py-0.5"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="hidden md:flex col-span-3 items-start justify-end gap-6 pt-2">
        {event.capacity && (
          <p className="text-ink-500 text-xs font-sans">{event.capacity}</p>
        )}
        <span className="text-[0.6rem] font-sans font-semibold tracking-widest uppercase text-ink-500 group-hover:text-gold-700 transition-colors flex items-center gap-1.5 flex-shrink-0">
          View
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
        </span>
      </div>
    </Link>
  );
}

export function EventsClient({ allEvents, initialNow }: EventsClientProps) {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const grouped = categoriseEvents(allEvents, useNow(initialNow));
  const events = grouped[tab];

  return (
    <section className="bg-cream-50 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Tabs only */}
        <div
          className="flex mb-8 pb-6 border-b border-ink-200"
          role="group"
          aria-label="Choose upcoming or past events"
        >
          {(["upcoming", "past"] as const).map((t) => (
            <button
              key={t}
              aria-pressed={tab === t}
              onClick={() => setTab(t)}
              className={`px-6 py-2.5 font-sans text-[0.65rem] font-semibold tracking-widest uppercase transition-colors duration-150 border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500
                ${
                  tab === t
                    ? "bg-navy-900 text-white border-navy-900"
                    : "bg-transparent text-ink-500 border-ink-200 hover:border-navy-900 hover:text-navy-900"
                }`}
            >
              {t === "upcoming" ? "Upcoming Events" : "Past Events"}
            </button>
          ))}
          <Link
            href="/calendar"
            className="ml-auto self-center font-sans text-[0.65rem] font-semibold tracking-widest uppercase text-gold-700 hover:text-navy-900 transition-colors"
          >
            Calendar view →
          </Link>
        </div>

        {events.length === 0 ? (
          <AnimatedSection className="py-20 text-center">
            <p className="font-serif text-3xl text-navy-900 mb-3">
              No events to show
            </p>
            <p className="text-ink-400 text-sm font-light">
              Check back soon, new events are announced regularly.
            </p>
          </AnimatedSection>
        ) : (
          <>
            <div className="hidden md:grid grid-cols-12 gap-4 pb-3 -mx-6 px-6 lg:-mx-10 lg:px-10">
              <div className="col-span-1" />
              <div className="col-span-2">
                <p className="section-label text-ink-500">Category</p>
              </div>
              <div className="col-span-6">
                <p className="section-label text-ink-500">Event</p>
              </div>
              <div className="col-span-3 text-right">
                <p className="section-label text-ink-500">Capacity</p>
              </div>
            </div>
            <div className="border-t border-ink-200">
              <StaggerContainer key={tab} className="space-y-0">
                {events.map((event) => (
                  <StaggerItem key={event.id}>
                    <EventRow event={event} />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </>
        )}

        {events.length > 0 && (
          <p className="mt-8 text-ink-500 text-xs font-sans">
            {events.length} {events.length === 1 ? "event" : "events"}
          </p>
        )}
      </div>
    </section>
  );
}
