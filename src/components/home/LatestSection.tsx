import Image from "next/image";
import Link from "next/link";
import { hub } from "@/data/hub";
import { announcementHref, recentAnnouncements } from "@/lib/announcements";
import { EmptyState } from "@/components/shared/EmptyState";
import { formatDate } from "@/lib/events";
export function LatestSection({ now }: { now: number }) {
  const latest = recentAnnouncements(hub.announcements, now);
  return (
    <section
      aria-labelledby="latest-title"
      className="bg-cream-50 border-b border-ink-200"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 md:py-20">
        <p className="section-label mb-4">From the society</p>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h2 id="latest-title" className="text-4xl md:text-5xl text-navy-900">
            Latest
          </h2>
          <Link href="/competitions" className="hub-link">
            Explore competitions →
          </Link>
        </div>
        {latest.length === 0 ? (
          <EmptyState
            title="Stay connected"
            description="Society announcements, competition updates and new resources will appear here as they are published. Explore our events programme for confirmed activities."
          />
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {latest.map((item) => {
              const href = announcementHref(item);
              return (
                <article className="hub-card" key={item.id}>
                  {item.image && (
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      width={800}
                      height={500}
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="w-full h-auto mb-5"
                    />
                  )}
                  <p className="text-ink-500 text-sm mb-4">
                    <time dateTime={item.date}>
                      {formatDate(item.date.slice(0, 10))}
                    </time>
                    {item.category && ` · ${item.category}`}
                  </p>
                  <h3 className="text-2xl text-navy-900 mb-3">{item.title}</h3>
                  <p className="text-ink-500">{item.description}</p>
                  {href && (
                    <Link href={href} className="hub-link">
                      Read more about {item.title} →
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
