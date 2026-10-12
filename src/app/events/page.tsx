import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/shared/CTASection";
import { EventsClient } from "./EventsClient";
import { events } from "@/data/events";
import { requestTime } from "@/lib/requestTime";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Browse upcoming and past BCU Law Society events, careers evenings, mooting competitions, skills workshops, and more.",
};

export default async function EventsPage() {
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
        description="From insight evenings with Magic Circle firms to mooting competitions and skills workshops, every event is designed to accelerate your legal career."
      />
      <EventsClient allEvents={events} initialNow={now} />
      <CTASection
        heading="Can't make an event?"
        subheading="Join the society to receive event announcements directly and never miss an opportunity to develop your legal career."
      />
    </>
  );
}
