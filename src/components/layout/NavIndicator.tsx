"use client";

import { motion } from "framer-motion";

// Gold underline that slides between nav links as the page changes.
export function NavIndicator() {
  return (
    <motion.span
      layoutId="nav-active-indicator"
      className="absolute left-1.5 right-1.5 xl:left-2 xl:right-2 bottom-0.5 h-[2px] rounded-full bg-gold-500"
      transition={{ type: "spring", stiffness: 420, damping: 36 }}
      aria-hidden="true"
    />
  );
}
