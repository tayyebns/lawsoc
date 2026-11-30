"use client";

import { useState } from "react";
import Link from "next/link";
import type { EventCategory } from "@/data/events";
import { londonDate } from "@/lib/events";
import { type CalendarItem, formatStart, isPastItem } from "@/lib/calendar";
import { useNow } from "@/hooks/useNow";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// One colour per category: used for the chip edge, dots and legend.
const categoryColour: Record<EventCategory, string> = {
  Mooting: "bg-gold-500",
  Debating: "bg-navy-500",
  Careers: "bg-emerald-600",
  Skills: "bg-sky-600",
  Networking: "bg-violet-500",
  Social: "bg-rose-500",
  Inclusion: "bg-teal-600",
};

type Month = { year: number; month: number }; // month is 0-based

const pad = (n: number) => String(n).padStart(2, "0");
const isoDay = (year: number, month: number, day: number) =>
  `${year}-${pad(month + 1)}-${pad(day)}`;

function shiftMonth({ year, month }: Month, by: number): Month {
  const d = new Date(Date.UTC(year, month + by, 1));
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() };
}

function monthLabel({ year, month }: Month) {
  return new Date(Date.UTC(year, month, 1)).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    month: "long",
    year: "numeric",
  });
}

function dayLabel(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function TbcTag() {
  return (
    <span className="inline-block align-middle ml-1.5 px-1.5 py-px text-[0.55rem] font-semibold tracking-widest uppercase text-gold-700 border border-dashed border-gold-600 leading-tight">
      TBC
    </span>
  );
}

export function CalendarClient({
  items,
  initialNow,
  viewSwitch,
}: {
  items: CalendarItem[];
  initialNow: number;
  viewSwitch?: React.ReactNode;
}) {
  const now = useNow(initialNow);
  const today = londonDate(now);
  const [month, setMonth] = useState<Month>(() => {
    const [y, m] = londonDate(initialNow).split("-").map(Number);
    return { year: y, month: m - 1 };
  });
  const [hideTbc, setHideTbc] = useState(false);

  const prefix = `${month.year}-${pad(month.month + 1)}-`;
  const monthItems = items.filter(
    (e) => e.date.startsWith(prefix) && !(hideTbc && e.status === "tbc"),
  );
  const tbcThisMonth = items.filter(
    (e) => e.date.startsWith(prefix) && e.status === "tbc",
  ).length;
  const byDay = new Map<string, CalendarItem[]>();
  for (const item of monthItems) {
    byDay.set(item.date, [...(byDay.get(item.date) ?? []), item]);
  }

  const daysInMonth = new Date(Date.UTC(month.year, month.month + 1, 0)).getUTCDate();
  const leading = (new Date(Date.UTC(month.year, month.month, 1)).getUTCDay() + 6) % 7;
  const cells: (string | null)[] = [
    ...Array<null>(leading).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => isoDay(month.year, month.month, i + 1)),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const usedCategories = (Object.keys(categoryColour) as EventCategory[]).filter((c) =>
    items.some((e) => e.category === c),
  );

  const navButton =
    "inline-flex items-center justify-center h-10 min-w-10 px-3 border border-ink-200 text-navy-900 hover:border-navy-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500";

  return (
    <section className="bg-cream-50 py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {viewSwitch && (
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-ink-200">
            <p className="text-ink-500 text-sm max-w-md">
              Every date in the society’s term plan, including those still to be confirmed.
            </p>
            {viewSwitch}
          </div>
        )}
        {/* Month controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="font-serif text-3xl md:text-4xl text-navy-900" aria-live="polite">
            {monthLabel(month)}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className={navButton}
              onClick={() => setMonth((m) => shiftMonth(m, -1))}
              aria-label="Previous month"
            >
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              className={`${navButton} font-sans text-[0.65rem] font-semibold tracking-widest uppercase`}
              onClick={() => {
                const [y, m] = today.split("-").map(Number);
                setMonth({ year: y, month: m - 1 });
              }}
            >
              Today
            </button>
            <button
              type="button"
              className={navButton}
              onClick={() => setMonth((m) => shiftMonth(m, 1))}
              aria-label="Next month"
            >
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Legend + TBC filter */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Event categories">
            {usedCategories.map((c) => (
              <li key={c} className="flex items-center gap-2 text-xs text-ink-500 font-sans">
                <span className={`w-2.5 h-2.5 rounded-full ${categoryColour[c]}`} aria-hidden="true" />
                {c}
              </li>
            ))}
            <li className="flex items-center text-xs text-ink-500 font-sans">
              <TbcTag />
              <span className="ml-1.5">Date or time to be confirmed</span>
            </li>
          </ul>
          <label className="flex items-center gap-2 text-xs font-sans text-ink-700 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={hideTbc}
              onChange={(e) => setHideTbc(e.target.checked)}
              className="w-4 h-4 accent-gold-600"
            />
            Confirmed only
          </label>
        </div>

        {/* Month grid (visual overview; the agenda below is the accessible list) */}
        <div className="border-l border-t border-ink-200 bg-white" aria-hidden="true">
          <div className="grid grid-cols-7">
            {WEEKDAYS.map((d) => (
              <div
                key={d}
                className="border-r border-b border-ink-200 px-1.5 sm:px-2 py-2 font-sans text-[0.6rem] font-semibold tracking-widest uppercase text-ink-500"
              >
                <span className="sm:hidden">{d[0]}</span>
                <span className="hidden sm:inline">{d}</span>
              </div>
            ))}
            {cells.map((iso, i) => {
              if (!iso)
                return (
                  <div key={`blank-${i}`} className="border-r border-b border-ink-200 bg-cream-100 min-h-14 md:min-h-28" />
                );
              const dayItems = byDay.get(iso) ?? [];
              const isToday = iso === today;
              const dayNumber = (
                <span
                  className={`inline-flex items-center justify-center w-6 h-6 text-xs font-sans font-semibold tabular-nums rounded-full ${
                    isToday ? "bg-gold-500 text-navy-950" : iso < today ? "text-ink-400" : "text-navy-900"
                  }`}
                >
                  {Number(iso.slice(8))}
                </span>
              );
              return (
                <div key={iso} className="border-r border-b border-ink-200 min-h-14 md:min-h-28 p-1 sm:p-1.5 flex flex-col gap-1 min-w-0">
                  {dayItems.length > 0 ? (
                    <a href={`#day-${iso}`} tabIndex={-1} className="self-start flex">
                      {dayNumber}
                    </a>
                  ) : (
                    dayNumber
                  )}
                  {/* Small screens: dots (hollow = TBC) */}
                  {dayItems.length > 0 && (
                    <a href={`#day-${iso}`} tabIndex={-1} className="md:hidden flex flex-wrap gap-1 px-1">
                      {dayItems.map((e) => (
                        <span
                          key={e.key}
                          className={`w-2 h-2 rounded-full ${categoryColour[e.category]} ${
                            e.status === "tbc" ? "opacity-40" : ""
                          }`}
                        />
                      ))}
                    </a>
                  )}
                  {/* Larger screens: chips */}
                  <div className="hidden md:flex flex-col gap-1">
                    {dayItems.map((e) => {
                      const chip = (
                        <>
                          <span className={`w-1 flex-shrink-0 ${categoryColour[e.category]}`} />
                          <span className="py-1 pr-1.5 min-w-0">
                            <span className="text-[0.7rem] leading-tight text-ink-900 line-clamp-2">
                              {formatStart(e.start) && (
                                <span className="font-semibold tabular-nums">{formatStart(e.start)} </span>
                              )}
                              {e.title}
                              {e.status === "tbc" && " · TBC"}
                            </span>
                          </span>
                        </>
                      );
                      const chipClass = `flex items-stretch gap-1.5 ${
                        e.status === "tbc"
                          ? "bg-transparent outline outline-1 outline-dashed outline-ink-300 -outline-offset-1"
                          : "bg-cream-100"
                      } ${isPastItem(e, now, today) ? "opacity-60" : ""}`;
                      return e.href ? (
                        <Link
                          key={e.key}
                          href={e.href}
                          tabIndex={-1}
                          title={e.title}
                          className={`${chipClass} hover:bg-cream-200 transition-colors`}
                        >
                          {chip}
                        </Link>
                      ) : (
                        <a key={e.key} href={`#day-${iso}`} tabIndex={-1} title={e.title} className={chipClass}>
                          {chip}
                        </a>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Agenda for the month */}
        <div className="mt-14">
          <p className="section-label mb-3">This month</p>
          <h3 className="font-serif text-2xl md:text-3xl text-navy-900 mb-2">
            {monthItems.length === 0
              ? `Nothing scheduled in ${monthLabel(month)}`
              : `${monthItems.length} ${monthItems.length === 1 ? "event" : "events"} in ${monthLabel(month)}`}
          </h3>
          {tbcThisMonth > 0 && (
            <p className="text-ink-500 text-sm mb-6">
              {hideTbc
                ? `${tbcThisMonth} more ${tbcThisMonth === 1 ? "date is" : "dates are"} awaiting confirmation.`
                : `${tbcThisMonth} of these ${tbcThisMonth === 1 ? "is" : "are"} awaiting confirmation; details may change.`}
            </p>
          )}
          {monthItems.length === 0 ? (
            <p className="text-ink-500 text-sm mt-4">
              New dates are added regularly. Try another month, or{" "}
              <Link href="/events" className="hub-link">browse all events</Link>.
            </p>
          ) : (
            <ol className="border-t border-ink-200 mt-6">
              {[...byDay].map(([iso, dayItems]) => (
                <li key={iso} id={`day-${iso}`} className="scroll-mt-24 grid sm:grid-cols-12 gap-2 sm:gap-6 py-6 border-b border-ink-200">
                  <p className={`sm:col-span-3 font-sans text-sm font-semibold ${iso === today ? "text-gold-700" : "text-navy-900"}`}>
                    {dayLabel(iso)}
                    {iso === today && <span className="ml-2 section-label">Today</span>}
                  </p>
                  <ul className="sm:col-span-9 space-y-4">
                    {dayItems.map((e) => {
                      const past = isPastItem(e, now, today);
                      const meta = [
                        e.category,
                        e.partner ? "External" : null,
                        e.time,
                        e.location,
                        past ? "Past event" : null,
                      ].filter(Boolean);
                      const body = (
                        <span className="min-w-0">
                          <span
                            className={`block font-serif text-lg text-navy-900 leading-snug ${
                              e.href ? "group-hover:text-gold-700 transition-colors" : ""
                            }`}
                          >
                            {e.title}
                            {e.status === "tbc" && <TbcTag />}
                            {e.href && <span className="sr-only"> (event details)</span>}
                          </span>
                          <span className="block text-ink-500 text-xs font-sans mt-1">
                            {meta.join(" · ")}
                          </span>
                        </span>
                      );
                      const dot = (
                        <span
                          className={`mt-1.5 w-2.5 h-2.5 rounded-full flex-shrink-0 ${categoryColour[e.category]} ${
                            e.status === "tbc" ? "opacity-40" : ""
                          }`}
                          aria-hidden="true"
                        />
                      );
                      return (
                        <li key={e.key}>
                          {e.href ? (
                            <Link href={e.href} className="group flex gap-3 items-start">
                              {dot}
                              {body}
                              <span className="ml-auto self-center text-gold-700 text-sm" aria-hidden="true">→</span>
                            </Link>
                          ) : (
                            <div className="flex gap-3 items-start">
                              {dot}
                              {body}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
