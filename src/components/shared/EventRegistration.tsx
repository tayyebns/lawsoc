"use client";
import type { Event } from "@/data/events";
import { isPastEvent } from "@/lib/events";
import { useNow } from "@/hooks/useNow";
export function EventRegistration({
  event,
  initialNow,
}: {
  event: Event;
  initialNow: number;
}) {
  const past = isPastEvent(event, useNow(initialNow));
  if (past || event.registrationPending || !event.registrationLink)
    return (
      <p className="text-white/70 text-sm text-center">
        {past
          ? "Registration closed"
          : "Registration link pending. Please check back for sign-up details."}
      </p>
    );
  return (
    <a
      href={event.registrationLink}
      target="_blank"
      rel="noopener noreferrer"
      className="flex justify-center w-full bg-gold-500 text-navy-900 font-semibold text-sm py-4"
    >
      Register for {event.title} ↗
    </a>
  );
}
