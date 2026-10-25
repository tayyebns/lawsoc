"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

// Exponential ease-out: feels natural, not mechanical
const ease = [0.25, 0.46, 0.45, 0.94] as const;

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  return (
    <section
      className="relative min-h-screen bg-navy-900 flex flex-col overflow-hidden"
      aria-label="Hero"
    >
      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(201,165,90,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,165,90,1) 1px, transparent 1px)`,
          backgroundSize: "100px 100px",
        }}
        aria-hidden="true"
      />

      {/* Top meta */}
      <motion.div
        className="relative z-10 flex items-center justify-between px-6 lg:px-10 pt-24 pb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease, delay: 0.05 }}
      >
        <p className="section-label text-gold-500 flex items-center gap-3">
          <span className="w-5 h-px bg-gold-500/50" aria-hidden="true" />
          {siteConfig.university}
        </p>
        <p className="section-label text-white/60 hidden md:block">
          Est. {siteConfig.foundedYear}
        </p>
      </motion.div>

      {/* Headline */}
      <div className="relative z-10 flex-1 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(240px,30%)] px-6 lg:px-10 py-8">
        <motion.h1
          className="font-serif text-white leading-[0.92] tracking-tight text-[clamp(3.25rem,9vw,8.5rem)] lg:text-[clamp(3.25rem,7vw,8.5rem)]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease, delay: 0.15 }}
        >
          From Mock Trials
          <br />
          <span className="flex items-baseline flex-wrap gap-x-[0.22em]">
            <span>to</span>
            <em className="not-italic text-gold-400">Networking</em>
          </span>
          <em className="not-italic text-gold-400">Dinners.</em>
        </motion.h1>
        <motion.div
          className="relative aspect-square w-44 sm:w-56 lg:w-full max-w-[380px] justify-self-center overflow-hidden rounded-full bg-white shadow-2xl ring-1 ring-gold-500/30"
          initial={reduceMotion ? false : { x: 100 }}
          animate={{ x: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.9, ease, delay: 0.2 }}
        >
          <Image
            src="/images/branding/Logo.png"
            alt="BCU Law Society crest, since 2017"
            fill
            priority
            className="object-contain scale-[1.18]"
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 224px, 176px"
          />
        </motion.div>
      </div>

      {/* Bottom bar */}
      <motion.div
        className="relative z-10 border-t border-white/10 px-6 lg:px-10 pt-7 pb-12 md:pb-16"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease, delay: 0.5 }}
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-7">
          <p className="text-white/60 text-base md:text-lg font-light leading-relaxed max-w-md">
            Shape your legal career with BCU&rsquo;s premier student-led
            society, dedicated to professional excellence since{" "}
            {siteConfig.foundedYear}.
          </p>
          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            {/* Primary CTA — dominant */}
            <a
              href={siteConfig.joinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 bg-gold-500 text-navy-900 font-sans text-[0.65rem] font-semibold tracking-[0.18em] uppercase px-8 py-4 hover:bg-gold-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
            >
              Join Our Society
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
            </a>
            {/* Secondary */}
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-white/60 font-sans text-[0.65rem] font-semibold tracking-[0.16em] uppercase hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              Explore Events
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
