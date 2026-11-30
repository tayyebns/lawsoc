"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// The splash is part of the server HTML so it covers the very first paint
// (no flash of the page before it appears). Returning visitors in the same
// session are hidden before paint by the `data-splash="seen"` flag set in the
// layout's head script. Intro animations are CSS so they don't wait for
// hydration; see `.splash*` in globals.css.
export function SplashScreen() {
  const [phase, setPhase] = useState<"show" | "hide" | "gone">("show");

  useEffect(() => {
    if (document.documentElement.dataset.splash === "seen") return; // already hidden by CSS
    try {
      sessionStorage.setItem("splash", "1");
    } catch {}
    const hide = setTimeout(() => setPhase("hide"), 2400);
    const remove = setTimeout(() => setPhase("gone"), 3300);
    return () => {
      clearTimeout(hide);
      clearTimeout(remove);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      className={`splash fixed inset-0 z-[300] bg-navy-900 flex items-center justify-center ${
        phase === "hide" ? "splash-hide" : ""
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="splash-logo relative w-20 h-20">
          <Image
            src="/images/branding/Logo.png"
            alt=""
            fill
            className="object-contain"
            sizes="80px"
            preload
          />
        </div>
        <div className="splash-name text-center">
          <p className="font-sans text-[0.55rem] font-semibold tracking-[0.25em] uppercase text-gold-500 mb-1.5">
            Birmingham City University
          </p>
          <p className="font-serif text-white text-xl font-light tracking-wide">
            Law &amp; Debating Society
          </p>
        </div>
        <div className="splash-rule h-px w-10 bg-gold-500" />
      </div>
    </div>
  );
}
