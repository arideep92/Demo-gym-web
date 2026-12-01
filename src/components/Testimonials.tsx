"use client";

import { Info, Quote } from "lucide-react";
import { testimonials, testimonialsDisclaimer } from "@/data/testimonials";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="border-t border-white/10 bg-[#090909] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="MEMBER STORIES"
          title="CONSISTENCY SPEAKS LOUDEST."
          badge="Sample / Demo Content"
          subtitle="Structured review cards designed to display authentic member feedback or verified Google reviews once your gym launches."
        />

        <Reveal delay={0.08}>
          <div className="mt-8 flex items-start gap-3 border border-white/15 bg-[#151515] px-4 py-3.5 text-xs sm:text-sm text-[#A1A1AA]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B24]"
              aria-hidden="true"
            />
            <p>{testimonialsDisclaimer}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item, idx) => (
            <Reveal key={item.id} delay={0.08 + idx * 0.06}>
              <article className="flex h-full flex-col justify-between border border-white/10 bg-[#151515] p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Quote
                      className="h-6 w-6 text-[#FF6B24]"
                      aria-hidden="true"
                    />
                    <span className="border border-white/10 bg-[#090909] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A1A1AA]">
                      Sample Demo Quote
                    </span>
                  </div>
                  <p className="mt-5 text-sm sm:text-base text-[#E4E4E7] leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-7 border-t border-white/10 pt-4">
                  <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
                    {item.name}
                  </p>
                  <p className="text-xs font-medium text-[#FF6B24]">
                    {item.programTag}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                    {item.label}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
