"use client";

import Image from "next/image";
import { trainers } from "@/data/trainers";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

export function Trainers() {
  return (
    <section
      id="trainers"
      className="border-t border-white/10 bg-[#151515]/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="COACHING TEAM"
          title="GUIDANCE WITHOUT GUESSWORK."
          badge="Fictional Demo Profiles"
          subtitle="Sample coaching profiles illustrating how your gym's trainers, specialties, and coaching styles are showcased. Replace with your team's real names and backgrounds."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {trainers.map((trainer, index) => (
            <Reveal key={trainer.id} delay={index * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden border border-white/10 bg-[#090909] transition-colors hover:border-[#FF6B24]/50">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#151515]">
                  <Image
                    src={trainer.image}
                    alt={trainer.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/20 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-4 top-4 border border-white/15 bg-[#090909]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A1A1AA] backdrop-blur-sm">
                    {trainer.focusTag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                    {trainer.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#FF6B24]">
                    {trainer.specialty}
                  </p>
                  <p className="mt-4 flex-1 text-sm text-[#A1A1AA] leading-relaxed">
                    {trainer.bio}
                  </p>
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                      Coaching Approach
                    </p>
                    <p className="mt-1 text-xs text-[#A1A1AA]">
                      {trainer.coachingStyle}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
