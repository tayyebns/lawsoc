import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/shared/CTASection";
import { CalendarClient } from "./CalendarClient";
import { events } from "@/data/events";
import { calendarEntries } from "@/data/calendar";
import { buildCalendarItems } from "@/lib/calendar";
import { requestTime } from "@/lib/requestTime";

export const metadata: Metadata = {
  title: "Events Calendar",
  description:
    "A month-by-month calendar of BCU Law & Debating Society events, competitions, workshops and socials.",
};

export default async function CalendarPage() {
  const now = await requestTime();
  return (
    <>
      <PageHero
        label="Events Calendar"
        title={
          <>
            Plan your <em className="not-italic text-gold-400">term.</em>
          </>
        }
        description="Every society event, competition round and partner opportunity from September to June. Dates marked TBC are still being confirmed; select an event for full details and registration."
      />
      <CalendarClient items={buildCalendarItems(events, calendarEntries)} initialNow={now} />
      <CTASection
        heading="Never miss a date."
        subheading="Join the society to receive event announcements as soon as new dates are confirmed."
      />
    </>
  );
}
