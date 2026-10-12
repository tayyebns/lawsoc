import type { Metadata } from "next";
import { PageHero }      from "@/components/shared/PageHero";
import { CTASection }    from "@/components/shared/CTASection";
import { publications }  from "@/data/publications";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Browse BCU Law Society's newsletters, magazines, articles, student publications, and workshop materials.",
};

const categoryColours: Record<string, string> = {
  Newsletter:            "bg-navy-800 text-gold-400",
  Magazine:              "bg-gold-500/20 text-gold-400",
  Article:               "bg-navy-800 text-cream-200",
  "Workshop Material":   "bg-navy-800 text-cream-200",
  "Student Publication": "bg-gold-500/20 text-gold-400",
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return {
    day:   d.toLocaleDateString("en-GB", { day: "numeric" }),
    month: d.toLocaleDateString("en-GB", { month: "short" }).toUpperCase(),
    year:  d.toLocaleDateString("en-GB", { year: "numeric" }),
  };
}

export default function PublicationsPage() {
  return (
    <>
      <PageHero
        label="Publications"
        title={<>Our <em className="not-italic text-gold-400">Publications</em></>}
        description="Explore our collection of newsletters, magazines, articles, student publications, and exclusive workshop materials."
      />

      <section className="py-20 md:py-32 bg-cream-50" aria-label="Publications list">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          
          {publications.length === 0 ? (
            <div className="text-center py-24 bg-white border border-ink-100 rounded-sm">
              <h3 className="font-serif text-2xl text-navy-900 mb-3">Coming Soon</h3>
              <p className="text-ink-500 font-light max-w-md mx-auto">
                We are currently gathering our latest publications. Check back soon for newsletters, magazines, and workshop materials.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {publications.map((pub) => {
                const date = formatDate(pub.date);
                
                return (
                  <a
                    key={pub.id}
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col bg-white border border-ink-100 hover:border-gold-300 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 h-full"
                  >
                    <div className="p-8 md:p-10 flex flex-col flex-1">
                      <div className="flex items-start justify-between mb-6">
                        <span className={`inline-block text-[0.6rem] font-semibold tracking-widest uppercase px-2 py-0.5 rounded-sm ${categoryColours[pub.category] ?? "bg-navy-800 text-gold-400"}`}>
                          {pub.category}
                        </span>
                        <div className="text-right">
                          <p className="font-sans text-lg font-semibold text-navy-900 leading-none">{date.day}</p>
                          <p className="font-sans text-[0.6rem] font-semibold tracking-widest uppercase text-gold-500 mt-0.5">{date.month} {date.year}</p>
                        </div>
                      </div>
                      
                      <h3 className="font-serif text-2xl text-navy-900 font-light mb-4 group-hover:text-gold-600 transition-colors">
                        {pub.title}
                      </h3>
                      
                      <p className="text-ink-500 text-sm font-light leading-relaxed mb-6 flex-1">
                        {pub.description}
                      </p>
                      
                      <div className="mt-auto pt-6 border-t border-ink-100 flex items-center justify-between">
                        {pub.author && (
                          <span className="text-[0.7rem] font-semibold tracking-wider text-ink-400 uppercase">
                            By {pub.author}
                          </span>
                        )}
                        <span className="text-[0.7rem] font-semibold tracking-widest uppercase text-gold-500 group-hover:text-gold-600 transition-colors flex items-center gap-1.5 ml-auto">
                          Read Now
                          <svg className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                            <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          )}

        </div>
      </section>

      <CTASection
        heading="Want to contribute?"
        subheading="Join the society to submit your own articles and student publications to our upcoming editions."
      />
    </>
  );
}
