"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

export function SplashScreen() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show once per session only
    if (!sessionStorage.getItem("splash")) {
      sessionStorage.setItem("splash", "1");
      const frame = requestAnimationFrame(() => setVisible(true));
      const t = setTimeout(() => setVisible(false), 2400);
      return () => {
        cancelAnimationFrame(frame);
        clearTimeout(t);
      };
    }
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[300] bg-navy-900 flex items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.15 }}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-5">
            {/* Logo */}
            <motion.div
              className="relative w-20 h-20"
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease, delay: 0.15 }}
            >
              <Image
                src="/images/branding/Logo.png"
                alt=""
                fill
                className="object-contain"
                sizes="80px"
                priority
              />
            </motion.div>

            {/* Name */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.45 }}
            >
              <p className="font-sans text-[0.55rem] font-semibold tracking-[0.25em] uppercase text-gold-500 mb-1.5">
                Birmingham City University
              </p>
              <p className="font-serif text-white text-xl font-light tracking-wide">
                Law &amp; Debating Society
              </p>
            </motion.div>

            {/* Gold rule — draws left to right */}
            <motion.div
              className="h-px bg-gold-500 origin-left"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease, delay: 0.75 }}
              style={{ width: "2.5rem" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
