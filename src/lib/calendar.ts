import type { Event, EventCategory } from "../data/events";
import type { CalendarEntry } from "../data/calendar";

// One shape for everything the calendar shows: full events (with their own
// page) and calendar-only entries (dates from the annual events calendar).
export interface CalendarItem {
  key: string;
  date: string; // ISO day in London
  title: string;
  category: EventCategory;
  time?: string;
  location?: string;
  href?: string; // event page, when one exists
  status: "confirmed" | "tbc";
  partner?: boolean;
  start: number | null; // minutes after midnight, for ordering and the chip label
  endsAt?: string; // exact end, when known
}

// "4–7 pm" → 16:00, "2–3:30 pm" → 14:00, "5 pm onwards" → 17:00.
export function parseStart(time?: string): number | null {
  const match = time?.match(/(\d{1,2})(?::(\d{2}))?/);
  if (!match) return null;
  let hour = Number(match[1]);
  const minute = Number(match[2] ?? 0);
  const rest = time!.slice(match.index! + match[0].length);
  const meridiem = rest.match(/\b(am|pm)\b/i)?.[1]?.toLowerCase();
  if (meridiem === "pm" && hour < 12) hour += 12;
  if (meridiem === "am" && hour === 12) hour = 0;
  return hour > 23 || minute > 59 ? null : hour * 60 + minute;
}

export function londonMinutes(iso: string) {
  const [h, m] = new Date(iso)
    .toLocaleTimeString("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit" })
    .split(":")
    .map(Number);
  return h * 60 + m;
}

export function buildCalendarItems(events: Event[], entries: CalendarEntry[]): CalendarItem[] {
  const fromEvents: CalendarItem[] = events.map((e) => ({
    key: `event-${e.id}`,
    date: e.date,
    title: e.title,
    category: e.category,
    time: e.time,
    location: e.location,
    href: `/events/${e.slug}`,
    status: "confirmed",
    partner: e.organiser === "partner",
    start: e.startsAt ? londonMinutes(e.startsAt) : null,
    endsAt: e.endsAt,
  }));
  const fromEntries: CalendarItem[] = entries.map((c, i) => ({
    key: `cal-${c.date}-${i}`,
    date: c.date,
    title: c.title,
    category: c.category,
    time: c.time,
    location: c.location,
    status: c.status,
    start: parseStart(c.time),
  }));
  return [...fromEvents, ...fromEntries].sort(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      (a.start ?? 24 * 60) - (b.start ?? 24 * 60) ||
      a.title.localeCompare(b.title),
  );
}

export function formatStart(minutes: number | null) {
  if (minutes === null) return null;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

// Unknown end times stay current for the whole day, matching the events page.
export function isPastItem(item: CalendarItem, now: number, today: string) {
  return item.endsAt ? Date.parse(item.endsAt) <= now : item.date < today;
}
