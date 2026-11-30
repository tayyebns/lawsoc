import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { publications } from "@/data/publications";
import { FlipBook } from "@/components/publications/FlipBook";
import { CTASection } from "@/components/shared/CTASection";
import { formatDate } from "@/lib/events";

export const dynamicParams = false;

export function generateStaticParams() {
  return publications
    .filter((p) => p.pages && p.pages.length > 0)
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const publication = publications.find((p) => p.slug === slug);
  if (!publication) return { title: "Publication Not Found" };
  return {
    title: publication.title,
    description: publication.description,
    openGraph: publication.image ? { images: [publication.image] } : undefined,
  };
}

export default async function PublicationReaderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = publications.find((item) => item.slug === slug);
  if (!p || !p.pages || !p.pageWidth || !p.pageHeight) notFound();

  return (
    <>
      <section className="bg-navy-900 pt-24 pb-8 md:pt-28 md:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <nav
            className="flex items-center gap-2 text-white/40 text-xs font-sans mb-6"
            aria-label="Breadcrumb"
          >
            <Link href="/publications" className="hover:text-white transition-colors">
              Publications
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white/60">{p.title}</span>
          </nav>
          <p className="section-label text-gold-400 mb-4">
            {p.category} · {formatDate(p.date)}
          </p>
          <h1 className="font-serif text-3xl md:text-5xl text-white font-light leading-[1.05] text-balance">
            {p.title}
          </h1>
          <p className="mt-4 text-white/60 text-sm md:text-base font-light leading-relaxed max-w-3xl">
            {p.description}
          </p>
          <p className="mt-4 text-white/40 text-xs font-sans">
            Swipe, tap the page edges or use the arrow keys to turn pages.
          </p>
        </div>
      </section>

      <section className="bg-navy-950">
        <div className="max-w-7xl mx-auto sm:px-6 lg:px-10 py-4 md:py-6">
          <FlipBook
            title={p.title}
            pages={p.pages}
            pageWidth={p.pageWidth}
            pageHeight={p.pageHeight}
            pdf={p.link}
            pdfName={`${p.title.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "")}.pdf`}
            fileSize={p.fileSize}
          />
        </div>
      </section>

      {(p.contents?.length || p.author) && (
        <section className="bg-cream-50 py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid lg:grid-cols-12 gap-10">
            {p.contents && p.contents.length > 0 && (
              <div className="lg:col-span-8">
                <p className="section-label mb-3">In this edition</p>
                <ul className="border-t border-ink-200">
                  {p.contents.map((item) => (
                    <li key={item.title} className="py-4 border-b border-ink-200">
                      <p className="text-[0.65rem] font-semibold tracking-widest uppercase text-gold-700">
                        {item.section}
                      </p>
                      <p className="font-serif text-xl text-navy-900 mt-1">{item.title}</p>
                      {item.author && (
                        <p className="text-ink-500 text-sm mt-1">By {item.author}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <aside className="lg:col-span-4">
              {p.author && (
                <>
                  <p className="section-label mb-3">Credits</p>
                  <p className="text-ink-700">{p.author}</p>
                </>
              )}
              <a
                href={p.link}
                download
                className="hub-link"
              >
                Download the PDF{p.fileSize ? ` (${p.fileSize})` : ""} ↓
              </a>
            </aside>
          </div>
        </section>
      )}

      <CTASection
        heading="Want to contribute?"
        subheading="Join the society to contribute writing, perspectives and debate to future editions."
      />
    </>
  );
}
