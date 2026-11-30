import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/shared/CTASection";
import { EventsClient } from "./EventsClient";
import { CalendarClient } from "./CalendarClient";
import { ViewSwitch } from "./ViewSwitch";
import { events } from "@/data/events";
import { calendarEntries } from "@/data/calendar";
import { buildCalendarItems } from "@/lib/calendar";
import { requestTime } from "@/lib/requestTime";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming and past BCU Law Society events, plus a month-by-month calendar of debates, moots, workshops and socials.",
};

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string | string[] }>;
}) {
  const { view } = await searchParams;
  const calendar = view === "calendar";
  const now = await requestTime();
  return (
    <>
      <PageHero
        label="Events"
        title={
          <>
            Our Events <em className="not-italic text-gold-400">Programme</em>
          </>
        }
        description="From insight evenings and mooting competitions to skills workshops and socials. Browse what’s coming up, or switch to the calendar to plan the whole term."
      />
      {calendar ? (
        <CalendarClient
          items={buildCalendarItems(events, calendarEntries)}
          initialNow={now}
          viewSwitch={<ViewSwitch current="calendar" />}
        />
      ) : (
        <EventsClient
          allEvents={events}
          entries={buildCalendarItems([], calendarEntries)}
          initialNow={now}
          viewSwitch={<ViewSwitch current="list" />}
        />
      )}
      <CTASection
        heading="Can't make an event?"
        subheading="Join the society to receive event announcements directly and never miss an opportunity to develop your legal career."
      />
    </>
  );
}
