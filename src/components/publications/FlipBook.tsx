"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const FLIP_SECONDS = 0.7;
const FLIP_EASE = [0.645, 0.045, 0.355, 1] as const;
// Same `sizes` everywhere so every copy of a page hits the same cached file.
const SIZES = "(min-width: 768px) 50vw, 100vw";
const SPREAD_MIN_WIDTH = 768;

function Face({
    book,
    index,
    side,
    decorative = false,
  }: {
    book: { title: string; pages: string[]; pageWidth: number; pageHeight: number };
    index: number | null;
    side: "left" | "right";
    decorative?: boolean;
  }) {
    const { title, pages, pageWidth, pageHeight } = book;
    if (index === null) return null;
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#ebe8e1] shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
        <Image
          src={pages[index]}
          alt={decorative ? "" : `${title}, page ${index + 1}`}
          width={pageWidth}
          height={pageHeight}
          sizes={SIZES}
          loading="eager"
          draggable={false}
          className="w-full h-full object-cover select-none pointer-events-none"
        />
        {/* Spine shading */}
        <div
          aria-hidden="true"
          className={`absolute inset-y-0 w-10 pointer-events-none from-black/25 to-transparent ${
            side === "left" ? "right-0 bg-gradient-to-l" : "left-0 bg-gradient-to-r"
          }`}
        />
      </div>
    );
  }

type Flip = { dir: 1 | -1; from: number; to: number };

interface FlipBookProps {
  title: string;
  pages: string[];
  pageWidth: number;
  pageHeight: number;
  pdf: string;
  pdfName: string;
  fileSize?: string;
}

export function FlipBook({
  title,
  pages,
  pageWidth,
  pageHeight,
  pdf,
  pdfName,
  fileSize,
}: FlipBookProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [full, setFull] = useState(false);
  const [page, setPage] = useState(0); // first visible page, kept across layout changes
  const [flip, setFlip] = useState<Flip | null>(null);
  const reduceMotion = useReducedMotion();

  const book = { title, pages, pageWidth, pageHeight };
  const n = pages.length;
  const aspect = pageHeight / pageWidth;
  const spreadMode = (size?.w ?? 0) >= SPREAD_MIN_WIDTH;

  // Spreads: [cover alone on the right], [1,2], [3,4] … Single mode: one page each.
  const spreadCount = spreadMode ? Math.floor(n / 2) + 1 : n;
  const spreadOf = (p: number) =>
    spreadMode ? (p === 0 ? 0 : Math.floor((p + 1) / 2)) : p;
  const firstPageOf = (k: number) => (spreadMode ? (k === 0 ? 0 : 2 * k - 1) : k);
  const pagesOf = (k: number): [number | null, number | null] =>
    spreadMode
      ? k === 0
        ? [null, 0]
        : [2 * k - 1, 2 * k < n ? 2 * k : null]
      : [null, k];
  const current = Math.min(spreadOf(page), spreadCount - 1);

  function jump(to: number, animate = true) {
    if (flip) return;
    const target = Math.max(0, Math.min(spreadCount - 1, to));
    if (target === current) return;
    if (!animate || reduceMotion || Math.abs(target - current) > 1) {
      setPage(firstPageOf(target));
      return;
    }
    setFlip({ dir: target > current ? 1 : -1, from: current, to: target });
  }
  const navigate = (delta: 1 | -1) => jump(current + delta);

  function finishFlip() {
    if (!flip) return;
    setPage(firstPageOf(flip.to));
    setFlip(null);
  }

  function toggleFull() {
    if (full) {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      setFull(false);
    } else {
      setFull(true);
      // iPhone Safari has no element fullscreen; the fixed overlay covers it.
      rootRef.current?.requestFullscreen?.()?.catch(() => {});
    }
  }

  // Measure the stage to size pages and pick spread or single layout.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: width, h: height });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Leaving native fullscreen (Esc, system gesture) also closes the overlay.
  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement) setFull(false);
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    if (!full) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [full]);

  // Keyboard: arrows turn pages, Home/End jump, Escape closes the overlay.
  const keyHandler = useRef<(e: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    keyHandler.current = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select")) return;
      if (e.key === "ArrowRight") navigate(1);
      else if (e.key === "ArrowLeft") navigate(-1);
      else if (e.key === "Home") jump(0, false);
      else if (e.key === "End") jump(spreadCount - 1, false);
      else if (e.key === "Escape" && full && !document.fullscreenElement) setFull(false);
      else return;
      e.preventDefault();
    };
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyHandler.current(e);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Page geometry
  const slotW = size ? (spreadMode ? size.w / 2 : size.w) : 0;
  const pad = full ? 0.94 : 1;
  const pageW = size ? Math.floor(Math.min(slotW, size.h / aspect) * pad) : 0;
  const pageH = Math.floor(pageW * aspect);

  const visible = spreadMode
    ? pagesOf(current).filter((p): p is number => p !== null)
    : [current];
  const label =
    visible.length === 2
      ? `Pages ${visible[0] + 1}–${visible[1] + 1} of ${n}`
      : `Page ${visible[0] + 1} of ${n}`;

  // Which pages sit still, and which page is mid-turn.
  let staticLeft: number | null;
  let staticRight: number | null;
  let leaf: { front: number | null; back: number | null; from: number; to: number } | null =
    null;
  if (!flip) {
    [staticLeft, staticRight] = pagesOf(current);
  } else if (flip.dir === 1) {
    staticLeft = pagesOf(flip.from)[0];
    staticRight = pagesOf(flip.to)[1];
    leaf = { front: pagesOf(flip.from)[1], back: pagesOf(flip.to)[0], from: 0, to: -180 };
  } else {
    staticLeft = pagesOf(flip.to)[0];
    staticRight = pagesOf(flip.from)[1];
    leaf = { front: pagesOf(flip.to)[1], back: pagesOf(flip.from)[0], from: -180, to: 0 };
  }

  // In spread mode, centre the closed book (cover alone, or a lone last page).
  const [shiftLeft, shiftRight] = pagesOf(flip ? flip.to : current);
  const shift = !spreadMode
    ? 0
    : shiftLeft === null
      ? -pageW / 2
      : shiftRight === null
        ? pageW / 2
        : 0;

  const button =
    "inline-flex items-center justify-center gap-2 h-10 min-w-10 px-3 text-white bg-white/10 hover:bg-white/20 transition-colors disabled:opacity-30 disabled:hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400";

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="flip book"
      aria-label={title}
      className={
        full
          ? "fixed inset-0 z-[70] flex flex-col bg-navy-950"
          : "relative flex flex-col bg-navy-950"
      }
    >
      {/* Stage */}
      <div
        ref={stageRef}
        className={`relative overflow-hidden flex items-center justify-center select-none ${
          full ? "flex-1 min-h-0" : size ? "" : "h-[70vh]"
        }`}
        style={{
          touchAction: "pan-y pinch-zoom",
          ...(!full && size
            ? { height: `min(calc(100svh - 10rem), 900px, ${Math.round(slotW * aspect)}px)` }
            : {}),
        }}
        onPointerDown={(e) => {
          pointer.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          const start = pointer.current;
          pointer.current = null;
          if (!start) return;
          const dx = e.clientX - start.x;
          const dy = e.clientY - start.y;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            navigate(dx < 0 ? 1 : -1);
          } else if (Math.abs(dx) < 8 && Math.abs(dy) < 8 && stageRef.current) {
            const rect = stageRef.current.getBoundingClientRect();
            const at = (e.clientX - rect.left) / rect.width;
            if (at < 0.35) navigate(-1);
            else if (at > 0.65) navigate(1);
          }
        }}
      >
        {!size || pageW === 0 ? (
          <div className="w-full max-w-sm aspect-[4/5] bg-white/5" aria-hidden="true" />
        ) : (
          <motion.div
            className="relative"
            style={{
              width: spreadMode ? pageW * 2 : pageW,
              height: pageH,
              perspective: spreadMode ? 2600 : 1800,
            }}
            animate={{ x: shift }}
            initial={false}
            transition={{ duration: reduceMotion ? 0 : FLIP_SECONDS, ease: FLIP_EASE }}
          >
            {spreadMode && (
              <div className="absolute top-0 left-0" style={{ width: pageW, height: pageH }}>
                <Face book={book} index={staticLeft} side="left" />
              </div>
            )}
            <div
              className="absolute top-0"
              style={{ left: spreadMode ? pageW : 0, width: pageW, height: pageH }}
            >
              <Face book={book} index={staticRight} side="right" />
            </div>
            {leaf && flip && (
              <motion.div
                key={`${flip.from}-${flip.to}`}
                className="absolute top-0 z-10"
                style={{
                  left: spreadMode ? pageW : 0,
                  width: pageW,
                  height: pageH,
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                }}
                initial={{ rotateY: leaf.from }}
                animate={{ rotateY: leaf.to }}
                transition={{ duration: FLIP_SECONDS, ease: FLIP_EASE }}
                onAnimationComplete={finishFlip}
              >
                <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
                  <Face book={book} index={leaf.front} side="right" decorative />
                </div>
                <div
                  className="absolute inset-0"
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                  {leaf.back === null ? (
                    <div className="absolute inset-0 bg-[#ebe8e1]" />
                  ) : (
                    <Face book={book} index={leaf.back} side="left" decorative />
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 border-t border-white/10">
        <div className="flex items-center gap-2 flex-1 min-w-[16rem]">
          <button
            type="button"
            className={button}
            onClick={() => navigate(-1)}
            disabled={current === 0}
            aria-label="Previous page"
          >
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
              <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <input
            type="range"
            min={0}
            max={spreadCount - 1}
            value={current}
            onChange={(e) => jump(Number(e.target.value), false)}
            aria-label="Go to page"
            aria-valuetext={label}
            className="flex-1 accent-gold-500 min-w-0"
          />
          <button
            type="button"
            className={button}
            onClick={() => navigate(1)}
            disabled={current === spreadCount - 1}
            aria-label="Next page"
          >
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
              <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className="text-white/70 text-xs font-sans tabular-nums whitespace-nowrap ml-1" aria-live="polite">
            {label}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className={button} onClick={toggleFull} aria-pressed={full}>
            {full ? (
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                <path d="M6 2v4H2M10 2v4h4M6 14v-4H2M10 14v-4h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                <path d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            <span className="text-xs font-semibold tracking-widest uppercase">
              {full ? "Exit" : "Full screen"}
            </span>
          </button>
          <a
            href={pdf}
            download={pdfName}
            className="inline-flex items-center gap-2 h-10 px-4 bg-gold-500 text-navy-900 hover:bg-gold-400 transition-colors text-xs font-semibold tracking-widest uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
          >
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
              <path d="M8 2v8m0 0 3-3m-3 3L5 7M2.5 13.5h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Download PDF
            {fileSize && <span className="sr-only"> ({fileSize})</span>}
          </a>
        </div>
      </div>

      {/* Warm the cache so turning to any page shows it straight away. */}
      <div className="hidden" aria-hidden="true">
        {pages.map((src) => (
          <Image key={src} src={src} alt="" width={pageWidth} height={pageHeight} sizes={SIZES} loading="eager" />
        ))}
      </div>
    </div>
  );
}
