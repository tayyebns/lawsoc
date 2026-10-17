import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/shared/PageHero";
import { EmptyState } from "@/components/shared/EmptyState";
import { ResourceLibrary } from "@/components/publications/ResourceLibrary";
import { PhotographyGallery } from "@/components/publications/PhotographyGallery";
import { CTASection } from "@/components/shared/CTASection";
import { hub } from "@/data/hub";
import { publications } from "@/data/publications";
import { formatDate } from "@/lib/events";
export const metadata: Metadata = {
  title: "Publications",
  description:
    "The society journal, member resources, podcast and photography.",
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
          {["Journal", "Resources", "Photography"].map((label) => (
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
          <EmptyState
            title="Work in Progress"
            description="Our journal is taking shape as a home for the society’s academic and legal writing, research commentary and student publications. Articles will be published here when ready."
          />
          {publications.length > 0 && (
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              {publications.map((p) => (
                <article key={p.id} className="hub-card">
                  <p className="text-ink-500 text-sm mb-3">
                    {p.category} · {formatDate(p.date)}
                  </p>
                  <h3 className="text-2xl text-navy-900">{p.title}</h3>
                  <p className="text-ink-500 mt-4">{p.description}</p>
                  {p.author && (
                    <p className="text-ink-700 mt-3">By {p.author}</p>
                  )}
                  <a
                    href={p.link}
                    className="hub-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read {p.title} ↗
                  </a>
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
                <p className="text-ink-500">{podcast.description}</p>
                {podcast.spotifyUrl ? (
                  <a
                    className="hub-link"
                    href={podcast.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Listen to the society podcast on Spotify ↗
                  </a>
                ) : (
                  <p className="text-ink-500 text-sm mt-5">
                    Spotify link coming soon.
                  </p>
                )}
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
                    ) : (
                      <p className="text-ink-500 text-sm mt-3">
                        Episode link pending.
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
        <section
          id="photography"
          className="hub-section border-t border-ink-200"
        >
          <p className="section-label mb-3">Society life</p>
          <h2 className="text-4xl text-navy-900 mb-8">Photography</h2>
          <PhotographyGallery albums={hub.albums} />
        </section>
      </div>
      <CTASection
        heading="Want to contribute?"
        subheading="Join the society to contribute writing, share learning materials and take part in our activities."
      />
    </>
  );
}
