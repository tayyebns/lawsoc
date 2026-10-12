import Link from "next/link";
import type { Event } from "@/data/events";

const categoryColours: Record<string, string> = {
  Careers: "bg-navy-800 text-gold-400",
  Skills: "bg-navy-800 text-cream-200",
  Mooting: "bg-gold-500/20 text-gold-700",
  Networking: "bg-navy-800 text-cream-200",
  Debating: "bg-gold-500/20 text-gold-700",
  Social: "bg-navy-800 text-cream-200",
  Inclusion: "bg-gold-500/20 text-gold-700",
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return {
    day: d.toLocaleDateString("en-GB", {
      timeZone: "Europe/London",
      day: "numeric",
    }),
    month: d
      .toLocaleDateString("en-GB", {
        timeZone: "Europe/London",
        month: "short",
      })
      .toUpperCase(),
  };
}

interface EventCardProps {
  event: Event;
  variant?: "default" | "compact";
}

export function EventCard({ event, variant = "default" }: EventCardProps) {
  const date = formatDate(event.date);
  const href = event.slug ? `/events/${event.slug}` : null;

  /* ── Compact list variant ──────────────────────────────── */
  if (variant === "compact") {
    const content = (
      <>
        <div className="flex-shrink-0 w-12 text-center">
          <p className="font-sans text-xl font-semibold text-navy-900 leading-none">
            {date.day}
          </p>
          <p className="font-sans text-[0.6rem] font-semibold tracking-widest uppercase text-gold-700 mt-0.5">
            {date.month}
          </p>
        </div>
        <div className="flex-1 min-w-0">
          <span
            className={`inline-block text-[0.6rem] font-semibold tracking-widest uppercase px-2 py-0.5 rounded-sm mb-2 ${categoryColours[event.category] ?? "bg-navy-800 text-gold-400"}`}
          >
            {event.category}
          </span>
          <h3 className="font-serif text-xl text-navy-900 font-light group-hover:text-navy-700 transition-colors leading-tight">
            {event.title}
          </h3>
          <div className="flex items-center gap-3 mt-2 text-ink-400 text-xs font-sans">
            <span>{event.time}</span>
            <span className="w-px h-3 bg-ink-200" aria-hidden="true" />
            <span className="truncate">{event.location}</span>
          </div>
        </div>
      </>
    );

    if (href) {
      return (
        <Link
          href={href}
          className="flex items-start gap-5 py-5 border-b border-ink-100 last:border-0 group"
        >
          {content}
        </Link>
      );
    }
    return (
      <article className="flex items-start gap-5 py-5 border-b border-ink-100 last:border-0">
        {content}
      </article>
    );
  }

  /* ── Default card variant ──────────────────────────────── */
  const card = (
    <article className="group bg-white border border-ink-100 transition-all duration-300 hover:border-gold-500/40 hover:shadow-[0_4px_24px_rgba(13,27,54,0.08)]">
      {/* Gradient header */}
      <div className="relative h-44 bg-gradient-to-br from-navy-800 to-navy-900 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(201,165,90,0.3) 20px, rgba(201,165,90,0.3) 21px)`,
          }}
        />
        <div className="absolute top-4 left-4 bg-navy-950/80 backdrop-blur-sm px-3 py-2">
          <p className="font-sans text-2xl font-semibold text-white leading-none">
            {date.day}
          </p>
          <p className="font-sans text-[0.6rem] font-semibold tracking-widest uppercase text-gold-400 mt-0.5">
            {date.month}
          </p>
        </div>
        <div className="absolute top-4 right-4">
          <span
            className={`text-[0.6rem] font-semibold tracking-widest uppercase px-2.5 py-1 ${categoryColours[event.category] ?? "bg-navy-800 text-gold-400"}`}
          >
            {event.category}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        <h3 className="font-serif text-2xl text-navy-900 font-light leading-tight group-hover:text-navy-700 transition-colors">
          {event.title}
        </h3>
        <p className="text-ink-500 text-sm leading-relaxed mt-3 line-clamp-2 font-light">
          {event.description}
        </p>

        <div className="mt-4 space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-ink-400 font-sans">
            <svg
              className="w-3.5 h-3.5 text-gold-700 flex-shrink-0"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="8"
                cy="8"
                r="6.5"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M8 4.5V8l2.5 2"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
            {event.time}
          </div>
          <div className="flex items-center gap-2 text-xs text-ink-400 font-sans">
            <svg
              className="w-3.5 h-3.5 text-gold-700 flex-shrink-0"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 1.5C5.515 1.5 3.5 3.515 3.5 6c0 3.5 4.5 9 4.5 9s4.5-5.5 4.5-9c0-2.485-2.015-4.5-4.5-4.5z"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <circle
                cx="8"
                cy="6"
                r="1.5"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
            <span className="truncate">{event.location}</span>
          </div>
        </div>

        {event.tags && event.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {event.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[0.6rem] font-sans font-semibold tracking-wide uppercase text-ink-400 border border-ink-200 px-2 py-0.5"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 inline-flex items-center gap-1.5 text-[0.65rem] font-sans font-semibold tracking-widest uppercase text-navy-900 group-hover:text-gold-600 transition-colors">
          View Details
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
        </div>
      </div>
    </article>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {card}
      </Link>
    );
  }
  return card;
}
