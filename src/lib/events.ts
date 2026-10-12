import type { Event } from "../data/events";

export function londonDate(now: number): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

// Unknown end times remain visible for the whole advertised day in London.
// This is an archive policy, not an invented scheduled end time.
export function isPastEvent(event: Event, now: number): boolean {
  return event.endsAt
    ? Date.parse(event.endsAt) <= now
    : event.date < londonDate(now);
}

export function categoriseEvents(events: Event[], now: number) {
  const ordered = [...events].sort(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      Date.parse(a.startsAt ?? `${a.date}T00:00:00Z`) -
        Date.parse(b.startsAt ?? `${b.date}T00:00:00Z`) ||
      a.id - b.id,
  );
  return {
    upcoming: ordered.filter((event) => !isPastEvent(event, now)),
    past: ordered.filter((event) => isPastEvent(event, now)).reverse(),
  };
}

export function formatDate(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", {
    timeZone: "Europe/London",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
