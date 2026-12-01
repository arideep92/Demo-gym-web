"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.65,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#090909] pt-20 pb-16"
    >
      {/* Background Gym Photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src={siteConfig.hero.image}
          alt={siteConfig.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[65%_center] sm:object-center"
        />
        {/* Layered directional overlays for crisp text contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/80 to-[#090909]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/70"
          aria-hidden="true"
        />
      </div>

      {/* Subtle architectural accent line */}
      <div
        className="pointer-events-none absolute left-0 top-1/2 hidden h-40 w-1 -translate-y-1/2 bg-[#FF6B24] lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div {...fadeUp(0.05)} className="mb-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border border-[#FF6B24]/40 bg-[#151515]/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF6B24]">
              <span className="h-1.5 w-1.5 bg-[#FF6B24]" aria-hidden="true" />
              {siteConfig.hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.14)}
            className="font-display text-[3.25rem] sm:text-7xl lg:text-[5.75rem] font-extrabold uppercase tracking-tight text-white leading-[0.9]"
          >
            <span className="block">{siteConfig.hero.headlineLine1}</span>
            <span className="block text-[#FF6B24]">{siteConfig.hero.headlineLine2}</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.24)}
            className="mt-6 max-w-xl text-base sm:text-xl text-[#D4D4D8] leading-relaxed"
          >
            {siteConfig.hero.supportingText}
          </motion.p>

          <motion.div
            {...fadeUp(0.34)}
            className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4"
          >
            <a
              href="#programs"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#FF6B24] px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#090909] transition-colors hover:bg-[#ff7e42] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {siteConfig.hero.primaryCta}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#membership"
              className="inline-flex w-full sm:w-auto items-center justify-center border border-white/25 bg-[#151515]/75 px-7 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-colors hover:border-[#FF6B24] hover:text-[#FF6B24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24]"
            >
              {siteConfig.hero.secondaryCta}
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.44)}
            className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/15 pt-6 max-w-2xl"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A1A1AA]">
                Training Floor
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                Strength · Functional · Conditioning
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A1A1AA]">
                Floor Timings (Demo)
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                {siteConfig.contact.openingHours[0].hours}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A1A1AA]">
                Location (Placeholder)
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                {siteConfig.brand.cityPlaceholder}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A1A1AA] transition-colors hover:text-white sm:inline-flex"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 text-[#FF6B24]" aria-hidden="true" />
      </a>
    </section>
  );
}
