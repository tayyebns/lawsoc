"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function TestimonialsSection() {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const featured   = testimonials[featuredIdx];
  const supporting = testimonials.filter((_, i) => i !== featuredIdx).slice(0, 3);

  return (
    <section className="bg-white py-16 md:py-24 overflow-hidden" aria-label="Member testimonials">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Label + pagination */}
        <div className="flex items-center justify-between mb-14">
          <AnimatedSection>
            <p className="section-label text-gold-500 flex items-center gap-3">
              <span className="w-5 h-px bg-gold-500/60" aria-hidden="true" />
              Testimonials
            </p>
          </AnimatedSection>
          <div className="flex items-center gap-2" role="group" aria-label="Select testimonial">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setFeaturedIdx(i)}
                aria-label={`View testimonial ${i + 1}`}
                className={`transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-full ${
                  featuredIdx === i
                    ? "w-5 h-1.5 bg-navy-900 rounded-full"
                    : "w-1.5 h-1.5 rounded-full bg-ink-200 hover:bg-ink-400"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

          {/* ── Featured pull quote ─────────────────────────── */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={featuredIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 0.03, 0.26, 1] }}
              >
                <div
                  className="font-serif text-gold-400/20 leading-none select-none pointer-events-none"
                  style={{ fontSize: "clamp(5rem, 9vw, 8rem)" }}
                  aria-hidden="true"
                >
                  &ldquo;
                </div>
                <blockquote
                  className="font-serif font-light text-navy-900 leading-snug text-balance"
                  style={{ fontSize: "clamp(1.3rem, 2vw, 1.75rem)", marginTop: "-1.25rem" }}
                >
                  {featured.quote}
                </blockquote>
                <footer className="mt-8 pt-6 border-t border-ink-100 flex items-center gap-5">
                  <div className="w-6 h-px bg-gold-500 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-sans text-sm font-semibold text-navy-900">{featured.name}</p>
                    <p className="font-sans text-xs text-ink-400 mt-0.5">{featured.year}</p>
                  </div>
                </footer>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Supporting quotes ───────────────────────────── */}
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col border-t border-ink-100 lg:border-t-0 lg:border-l lg:border-ink-100 lg:pl-10 pt-8 lg:pt-0">
            {supporting.map((t) => (
              <button
                key={t.id}
                onClick={() => setFeaturedIdx(testimonials.findIndex((x) => x.id === t.id))}
                className="text-left py-6 border-b border-ink-100 last:border-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded -mx-2 px-2 hover:bg-cream-50 transition-colors duration-150"
              >
                <p className="text-ink-500 text-sm leading-relaxed font-light line-clamp-3 group-hover:text-ink-700 transition-colors">
                  &ldquo;{t.quote.slice(0, 115)}&hellip;&rdquo;
                </p>
                <p className="font-sans text-xs font-semibold text-navy-900 mt-3">{t.name}</p>
                <p className="font-sans text-[0.65rem] text-ink-400">{t.year}</p>
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
