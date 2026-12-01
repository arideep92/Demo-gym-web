"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * Scroll-triggered section/card reveal that respects prefers-reduced-motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  yOffset = 22,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  badge?: string;
}

/**
 * Shared architectural section header used consistently across sections.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  badge,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <Reveal className={`max-w-3xl ${alignment}`}>
      <div
        className={`flex flex-wrap items-center gap-3 mb-3 ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#FF6B24]">
          <span className="h-[2px] w-6 bg-[#FF6B24]" aria-hidden="true" />
          {eyebrow}
        </span>
        {badge ? (
          <span className="border border-white/15 bg-[#151515] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#A1A1AA]">
            {badge}
          </span>
        ) : null}
      </div>
      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[0.95]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
