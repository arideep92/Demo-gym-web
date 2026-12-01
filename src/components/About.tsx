"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-[#090909] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-center">
          {/* Left editorial image frame */}
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div
                className="absolute -left-2.5 -top-2.5 h-12 w-12 border-l-2 border-t-2 border-[#FF6B24]"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-2.5 -right-2.5 h-12 w-12 border-b-2 border-r-2 border-white/25"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-[#151515]">
                <Image
                  src={siteConfig.about.image}
                  alt={siteConfig.about.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between border border-white/15 bg-[#090909]/85 px-4 py-2.5 backdrop-blur-sm">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
                    {siteConfig.brand.name}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF6B24]">
                    {siteConfig.brand.tagline}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right training philosophy content */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={siteConfig.about.eyebrow}
              title={siteConfig.about.heading}
            />

            <Reveal delay={0.1}>
              <p className="mt-6 text-lg sm:text-xl font-medium text-white leading-relaxed">
                {siteConfig.about.lead}
              </p>
              <div className="mt-4 space-y-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                {siteConfig.about.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {siteConfig.about.pillars.map((pillar, index) => (
                <Reveal key={pillar.title} delay={0.14 + index * 0.06}>
                  <div className="h-full border border-white/10 bg-[#151515] p-5 transition-colors hover:border-[#FF6B24]/50">
                    <span className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#FF6B24]">
                      0{index + 1}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-wide text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
