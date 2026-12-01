"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

export function Gallery() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const items = siteConfig.gallery;

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowRight")
        setSelectedIdx((prev) => (prev === null ? null : (prev + 1) % items.length));
      if (e.key === "ArrowLeft")
        setSelectedIdx((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIdx, items.length]);

  const activeItem = selectedIdx !== null ? items[selectedIdx] : null;

  return (
    <section
      id="gallery"
      className="border-t border-white/10 bg-[#151515]/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="THE SPACE"
          title="INSIDE THE TRAINING FLOOR."
          subtitle="Dedicated strength zones, heavy free weights, conditioning rigs, and focused lighting designed to elevate every session."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {items.map((item, idx) => {
            const spanClass =
              item.aspect === "wide" ? "lg:col-span-7" : "lg:col-span-5";

            return (
              <Reveal key={item.id} delay={idx * 0.06} className={spanClass}>
                <button
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-label={`View ${item.title} photograph`}
                  className="group relative block h-64 sm:h-72 lg:h-80 w-full overflow-hidden border border-white/10 bg-[#090909] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24]"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={
                      item.aspect === "wide"
                        ? "(max-width: 1024px) 100vw, 58vw"
                        : "(max-width: 1024px) 100vw, 42vw"
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#090909]/90 via-[#090909]/20 to-transparent transition-opacity duration-300"
                    aria-hidden="true"
                  />
                  <div className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center border border-white/20 bg-[#090909]/75 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF6B24]">
                        {item.zone}
                      </p>
                      <h3 className="mt-0.5 font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIdx !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl border border-white/15 bg-[#090909]"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF6B24]">
                    {activeItem.zone}
                  </span>
                  <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
                    {activeItem.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIdx(null)}
                  aria-label="Close gallery lightbox"
                  className="inline-flex h-8 w-8 items-center justify-center border border-white/15 text-white hover:border-[#FF6B24] hover:text-[#FF6B24]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="relative aspect-[16/10] w-full bg-[#151515]">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx((selectedIdx - 1 + items.length) % items.length)
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A1A1AA] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Previous
                </button>
                <span className="text-xs text-[#A1A1AA]">
                  {selectedIdx + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIdx((selectedIdx + 1) % items.length)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A1A1AA] hover:text-white"
                >
                  Next
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
