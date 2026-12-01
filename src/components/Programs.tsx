"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Clock, Target, X } from "lucide-react";
import { programs, type TrainingProgram } from "@/data/programs";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

interface ProgramsProps {
  onSelectInterest: (interest: string) => void;
}

export function Programs({ onSelectInterest }: ProgramsProps) {
  const [activeProgram, setActiveProgram] = useState<TrainingProgram | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!activeProgram) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProgram(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProgram]);

  const handleEnquire = (programTitle: string) => {
    setActiveProgram(null);
    onSelectInterest(programTitle);
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  return (
    <section
      id="programs"
      className="border-t border-white/10 bg-[#090909] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="TRAINING TRACKS"
            title="PROGRAMS BUILT FOR RESULTS."
            subtitle="Six structured training disciplines designed to accommodate beginners, dedicated strength lifters, and conditioning athletes under one roof."
          />
          <Reveal delay={0.1}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FF6B24] transition-colors hover:text-white"
            >
              Not sure where to start? Ask a coach
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => (
            <Reveal key={program.id} delay={index * 0.05}>
              <motion.article
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.22 }}
                className="group flex h-full flex-col overflow-hidden border border-white/10 bg-[#151515] transition-colors hover:border-[#FF6B24]/60"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#090909]">
                  <Image
                    src={program.image}
                    alt={program.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#090909]/30 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-4 top-4 border border-white/15 bg-[#090909]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF6B24] backdrop-blur-sm">
                    {program.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold uppercase tracking-wide text-white">
                    {program.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm text-[#A1A1AA] leading-relaxed">
                    {program.shortDescription}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProgram(program)}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:text-[#FF6B24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24]"
                    >
                      Learn More
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#FF6B24] transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEnquire(program.title)}
                      className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A1A1AA] transition-colors hover:text-white"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Interactive Program Details Modal */}
      <AnimatePresence>
        {activeProgram ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-modal-title"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveProgram(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden border border-white/15 bg-[#151515] shadow-2xl max-h-[90svh] overflow-y-auto"
            >
              <div className="relative h-52 sm:h-64 w-full bg-[#090909]">
                <Image
                  src={activeProgram.image}
                  alt={activeProgram.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#090909]/40 to-transparent"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setActiveProgram(null)}
                  aria-label="Close program details"
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center border border-white/20 bg-[#090909]/85 text-white transition-colors hover:border-[#FF6B24] hover:text-[#FF6B24]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="inline-block bg-[#FF6B24] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#090909]">
                    {activeProgram.tag}
                  </span>
                  <h3
                    id="program-modal-title"
                    className="mt-2 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white"
                  >
                    {activeProgram.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                  {activeProgram.fullDescription}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="border border-white/10 bg-[#090909] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#FF6B24]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      Session Format
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      {activeProgram.sessionFormat}
                    </p>
                  </div>
                  <div className="border border-white/10 bg-[#090909] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#FF6B24]">
                      <Target className="h-4 w-4" aria-hidden="true" />
                      Best Suited For
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      {activeProgram.idealFor}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
                    Core Focus Areas
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeProgram.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2.5 text-sm text-[#D4D4D8]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B24]"
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-3 border-t border-white/10 pt-6">
                  <button
                    type="button"
                    onClick={() => handleEnquire(activeProgram.title)}
                    className="inline-flex flex-1 items-center justify-center gap-2 bg-[#FF6B24] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#090909] transition-colors hover:bg-[#ff7e42]"
                  >
                    Enquire About {activeProgram.title}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveProgram(null)}
                    className="inline-flex items-center justify-center border border-white/20 bg-[#090909] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-white/40"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
