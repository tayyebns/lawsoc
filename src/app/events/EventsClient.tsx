"use client";

import { useState } from "react";
import Link from "next/link";
import { categoriseEvents, londonDate } from "@/lib/events";
import { type CalendarItem, isPastItem, londonMinutes } from "@/lib/calendar";
import { useNow } from "@/hooks/useNow";
import type { Event } from "@/data/events";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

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
  // Calendar-only dates (no event page) from src/data/calendar.ts
  entries?: CalendarItem[];
  initialNow: number;
  viewSwitch?: React.ReactNode;
}

type Row =
  | { kind: "event"; key: string; date: string; start: number; event: Event }
  | { kind: "entry"; key: string; date: string; start: number; entry: CalendarItem };

const NO_TIME = 24 * 60;

function monthHeading(iso: string) {
  return new Date(`${iso.slice(0, 7)}-01T12:00:00Z`).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    month: "long",
    year: "numeric",
  });
}

// A date from the term plan without its own event page: same layout, not a link.
function EntryRow({ entry }: { entry: CalendarItem }) {
  const date = formatDate(entry.date);
  return (
    <div className="grid grid-cols-12 gap-4 items-start py-6 border-b border-ink-200 -mx-6 px-6 lg:-mx-10 lg:px-10">
      <div className="col-span-2 sm:col-span-1 flex-shrink-0 pt-0.5">
        <p className="font-sans text-2xl md:text-3xl font-semibold text-navy-900 leading-none tabular-nums">
          {date.day}
        </p>
        <p className="font-sans text-[0.6rem] font-semibold tracking-widest uppercase text-gold-700 mt-0.5">
          {date.month} {entry.date.slice(0, 4)}
        </p>
      </div>
      <div className="hidden md:flex col-span-2 items-start pt-2">
        <span className={`font-sans text-[0.6rem] font-semibold tracking-widest uppercase ${categoryColour[entry.category] ?? "text-ink-400"}`}>
          {entry.category}
        </span>
      </div>
      <div className="col-span-10 sm:col-span-11 md:col-span-9">
        <h3 className="font-serif text-navy-900 leading-snug" style={{ fontSize: "clamp(1.1rem, 1.5vw, 1.3rem)" }}>
          {entry.title}
          {entry.status === "tbc" && (
            <span className="inline-block align-middle ml-2 px-1.5 py-px text-[0.55rem] font-sans font-semibold tracking-widest uppercase text-gold-700 border border-dashed border-gold-600 leading-tight">
              TBC
            </span>
          )}
        </h3>
        <p className="text-ink-400 text-xs font-sans mt-1.5">
          {[entry.time ?? (entry.status === "tbc" ? "Time to be confirmed" : null), entry.location]
            .filter(Boolean)
            .join(" · ") || "Details to follow"}
        </p>
      </div>
    </div>
  );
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

export function EventsClient({ allEvents, entries = [], initialNow, viewSwitch }: EventsClientProps) {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const now = useNow(initialNow);
  const today = londonDate(now);
  const grouped = categoriseEvents(allEvents, now);
  const toRow = (event: Event): Row => ({
    kind: "event",
    key: `event-${event.id}`,
    date: event.date,
    start: event.startsAt ? londonMinutes(event.startsAt) : NO_TIME,
    event,
  });
  const entryRow = (entry: CalendarItem): Row => ({
    kind: "entry",
    key: entry.key,
    date: entry.date,
    start: entry.start ?? NO_TIME,
    entry,
  });
  const byTime = (a: Row, b: Row) => a.date.localeCompare(b.date) || a.start - b.start;
  // Unconfirmed dates that have passed are left out of Past Events.
  const rows: Row[] =
    tab === "upcoming"
      ? [
          ...grouped.upcoming.map(toRow),
          ...entries.filter((e) => !isPastItem(e, now, today)).map(entryRow),
        ].sort(byTime)
      : [
          ...grouped.past.map(toRow),
          ...entries
            .filter((e) => isPastItem(e, now, today) && e.status === "confirmed")
            .map(entryRow),
        ]
          .sort(byTime)
          .reverse();
  const months: { label: string; rows: Row[] }[] = [];
  for (const row of rows) {
    const label = monthHeading(row.date);
    if (months.at(-1)?.label !== label) months.push({ label, rows: [] });
    months.at(-1)!.rows.push(row);
  }

  return (
    <section className="bg-cream-50 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Tabs only */}
        <div
          className="flex flex-wrap gap-y-4 mb-8 pb-6 border-b border-ink-200"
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
          <div className="w-full sm:w-auto sm:ml-auto self-center">{viewSwitch}</div>
        </div>

        {rows.length === 0 ? (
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
            {tab === "upcoming" && entries.length > 0 && (
              <p className="text-ink-500 text-sm mb-6">
                Events marked TBC are still being confirmed. Select an event for full details and registration.
              </p>
            )}
            {months.map(({ label, rows: monthRows }) => (
              <section key={label} aria-label={label} className="mb-10 last:mb-0">
                <h2 className="section-label mb-0 pb-3 border-b border-ink-200">{label}</h2>
                {monthRows.map((row) =>
                  row.kind === "event" ? (
                    <EventRow key={row.key} event={row.event} />
                  ) : (
                    <EntryRow key={row.key} entry={row.entry} />
                  ),
                )}
              </section>
            ))}
          </>
        )}

        {rows.length > 0 && (
          <p className="mt-8 text-ink-500 text-xs font-sans">
            {rows.length} {rows.length === 1 ? "event" : "events"}
          </p>
        )}
      </div>
    </section>
  );
}
