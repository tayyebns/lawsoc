"use client";

import { motion, type Variants } from "framer-motion";

// Gentle ease — smooth deceleration, never mechanical
const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const variants: Record<string, Variants> = {
  fadeUp: {
    hidden:  { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 },
  },
  fadeIn: {
    hidden:  { opacity: 0 },
    visible: { opacity: 1 },
  },
  fadeLeft: {
    hidden:  { opacity: 0, x: -16 },
    visible: { opacity: 1, x: 0 },
  },
  fadeRight: {
    hidden:  { opacity: 0, x: 16 },
    visible: { opacity: 1, x: 0 },
  },
};

interface AnimatedSectionProps {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  as?: keyof React.JSX.IntrinsicElements;
}

export function AnimatedSection({
  children,
  variant = "fadeUp",
  delay = 0,
  duration = 0.65,
  className = "",
  once = true,
  as: Tag = "div",
}: AnimatedSectionProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const MotionTag = motion[Tag as keyof typeof motion] as any;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-40px" }}
      variants={variants[variant]}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}

interface StaggerContainerProps {
  children: React.ReactNode;
  stagger?: number;
  delay?: number;
  className?: string;
}

export function StaggerContainer({
  children,
  stagger = 0.08,
  delay = 0,
  className = "",
}: StaggerContainerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-30px" }}
      variants={{
        hidden:  {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden:  { opacity: 0, y: 14 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}
