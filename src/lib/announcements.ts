import type { Announcement } from "../data/hub";
import { hub } from "../data/hub";
import { events } from "../data/events";
import { competitionData } from "../data/competitions";
export function announcementHref(item: Announcement) {
  const ref = item.reference;
  if (!ref) return item.href;
  if (ref.type === "event") {
    const event = events.find((e) => e.slug === ref.id);
    return event ? `/events/${event.slug}` : undefined;
  }
  if (ref.type === "resource")
    return hub.resources.some((r) => r.id === ref.id)
      ? `/publications#resource-${ref.id}`
      : undefined;
  if (ref.type === "round" && ref.discipline)
    return competitionData[ref.discipline].rounds.some((r) => r.id === ref.id)
      ? `/competitions#${ref.id}`
      : undefined;
}
export function recentAnnouncements(items: Announcement[], now: number) {
  return items
    .filter((item) => Date.parse(item.date) <= now)
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .slice(0, 3);
}
