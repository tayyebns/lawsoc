import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { EmptyState } from "@/components/shared/EmptyState";
import { ResourceLibrary } from "@/components/publications/ResourceLibrary";
import { CTASection } from "@/components/shared/CTASection";
import { hub } from "@/data/hub";
import { publications } from "@/data/publications";
import { formatDate } from "@/lib/events";
export const metadata: Metadata = {
  title: "Publications",
  description:
    "The society journal, member resources and podcast.",
};
export default function PublicationsPage() {
  const podcast = hub.podcast;
  return (
    <>
      <PageHero
        label="Publications"
        title={
          <>
            Ideas. Learning.{" "}
            <em className="not-italic text-gold-400">Community.</em>
          </>
        }
        description="Explore our writing, learning materials and society life. Competition handbooks and mark sheets are available in Competitions."
      >
        <nav
          aria-label="Publication categories"
          className="flex flex-wrap gap-6"
        >
          {["Journal", "Resources"].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="text-gold-400 underline underline-offset-8"
            >
              {label} ↓
            </a>
          ))}
        </nav>
      </PageHero>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <section id="journal" className="hub-section">
          <p className="section-label mb-3">Society writing</p>
          <h2 className="text-4xl text-navy-900 mb-8">Journal</h2>
          {publications.length === 0 ? (
            <EmptyState
              title="Work in Progress"
              description="Our journal is taking shape as a home for the society’s academic and legal writing, research commentary and student publications. Articles will be published here when ready."
            />
          ) : (
            <div className="space-y-8">
              {[...publications]
                .sort((a, b) => b.date.localeCompare(a.date))
                .map((p) => (
                  <article
                    key={p.id}
                    className="hub-card grid md:grid-cols-12 gap-8 items-start"
                  >
                    {p.image && (
                      <a
                        href={p.pages ? `/publications/${p.slug}` : p.link}
                        className="md:col-span-4 block group"
                        tabIndex={-1}
                        aria-hidden="true"
                      >
                        <Image
                          src={p.image}
                          alt={p.imageAlt ?? ""}
                          width={900}
                          height={1125}
                          className="w-full h-auto border border-ink-200 shadow-sm transition-transform duration-300 group-hover:-translate-y-1"
                          sizes="(min-width: 768px) 30vw, 100vw"
                        />
                      </a>
                    )}
                    <div className={p.image ? "md:col-span-8" : "md:col-span-12"}>
                      <p className="text-ink-500 text-sm mb-3">
                        {p.category} · {formatDate(p.date)}
                      </p>
                      <h3 className="text-3xl md:text-4xl text-navy-900">
                        {p.title}
                      </h3>
                      <p className="text-ink-500 mt-4">{p.description}</p>
                      {p.contents && p.contents.length > 0 && (
                        <div className="mt-6">
                          <p className="section-label mb-3">In this edition</p>
                          <ul className="border-t border-ink-200">
                            {p.contents.map((item) => (
                              <li
                                key={item.title}
                                className="py-3 border-b border-ink-200"
                              >
                                <p className="text-[0.65rem] font-semibold tracking-widest uppercase text-gold-700">
                                  {item.section}
                                </p>
                                <p className="text-navy-900 mt-1">
                                  {item.title}
                                </p>
                                {item.author && (
                                  <p className="text-ink-500 text-sm mt-1">
                                    By {item.author}
                                  </p>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {p.author && (
                        <p className="text-ink-700 mt-5 text-sm">
                          By {p.author}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-3 mt-6">
                        {p.pages && (
                          <Link
                            href={`/publications/${p.slug}`}
                            className="inline-flex items-center gap-2 h-11 px-5 bg-gold-500 text-navy-950 text-xs font-semibold tracking-widest uppercase hover:bg-gold-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
                          >
                            Read online →
                          </Link>
                        )}
                        <a
                          href={p.link}
                          download
                          className="inline-flex items-center gap-2 h-11 px-5 border border-gold-600 text-gold-700 text-xs font-semibold tracking-widest uppercase hover:bg-gold-500 hover:border-gold-500 hover:text-navy-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
                        >
                          Download PDF{p.fileSize ? ` · ${p.fileSize.replace(/^PDF,\s*/, "")}` : ""}
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
            </div>
          )}
        </section>
        <section id="resources" className="hub-section border-t border-ink-200">
          <p className="section-label mb-3">For our members</p>
          <h2 className="text-4xl text-navy-900 mb-8">Resources</h2>
          <ResourceLibrary resources={hub.resources} />
          <div className="hub-card mt-8">
            <div className="grid md:grid-cols-3 gap-8">
              {podcast.poster && (
                <Image
                  src={podcast.poster.src}
                  alt={podcast.poster.alt}
                  width={800}
                  height={1000}
                  className="w-full h-auto"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              )}
              <div className="md:col-span-2">
                <p className="section-label mb-3">Listen & learn</p>
                <h3 className="text-3xl text-navy-900 mb-4">Society Podcast</h3>
              </div>
            </div>
            {podcast.episodes.length === 0 ? (
              <p className="text-ink-500 mt-8 border-t border-ink-200 pt-5">
                Episodes will be listed here once available.
              </p>
            ) : (
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                {podcast.episodes.map((episode) => (
                  <article
                    key={episode.id}
                    className="border-t border-ink-200 pt-5"
                  >
                    <h4 className="text-xl text-navy-900">{episode.title}</h4>
                    {episode.date && (
                      <p className="text-ink-500 text-sm mt-2">
                        {formatDate(episode.date)}
                      </p>
                    )}
                    <p className="text-ink-500 mt-3">{episode.description}</p>
                    {episode.spotifyUrl || podcast.spotifyUrl ? (
                      <a
                        className="hub-link"
                        href={episode.spotifyUrl ?? podcast.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {episode.spotifyUrl
                          ? `Listen to ${episode.title} on Spotify ↗`
                          : "Browse episodes on Spotify ↗"}
                      </a>
                    ) : !episode.applePodcastsUrl ? (
                      <p className="text-ink-500 text-sm mt-3">
                        Episode link pending.
                      </p>
                    ) : null}
                    {episode.applePodcastsUrl && (
                      <a
                        className="hub-link block"
                        href={episode.applePodcastsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Listen to {episode.title} on Apple Podcasts ↗
                      </a>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
      <CTASection
        heading="Want to contribute?"
        subheading="Join the society to contribute writing, share learning materials and take part in our activities."
      />
    </>
  );
}
