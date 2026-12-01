"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Info, Minus } from "lucide-react";
import { planComparison, plans, pricingNote } from "@/data/plans";
import { Reveal, SectionHeading } from "@/components/MotionPrimitives";

interface MembershipProps {
  onSelectPlan: (interest: string) => void;
}

export function Membership({ onSelectPlan }: MembershipProps) {
  const shouldReduceMotion = useReducedMotion();

  const handlePlanClick = (planName: string, price: string) => {
    onSelectPlan(`${planName} Plan (${price}/mo Demo)`);
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  return (
    <section
      id="membership"
      className="border-t border-white/10 bg-[#090909] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="MEMBERSHIP PLANS"
          title="TRANSPARENT TIERS. BUILT FOR CONSISTENCY."
          badge="Editable Demo Pricing"
          subtitle="Simple monthly membership options tailored for modern Indian fitness studios — structured so prospective members can compare value at a glance."
        />

        {/* Sample pricing transparency callout */}
        <Reveal delay={0.08}>
          <div className="mt-8 flex items-start gap-3 border border-[#FF6B24]/30 bg-[#151515] px-4 py-3.5 text-xs sm:text-sm text-[#D4D4D8]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B24]"
              aria-hidden="true"
            />
            <p>{pricingNote}</p>
          </div>
        </Reveal>

        {/* Pricing cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.id} delay={0.08 + index * 0.06}>
              <motion.article
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.22 }}
                className={`relative flex h-full flex-col border p-7 sm:p-8 transition-colors ${
                  plan.highlighted
                    ? "border-[#FF6B24] bg-[#151515]"
                    : "border-white/10 bg-[#151515]/70 hover:border-white/25"
                }`}
              >
                {plan.highlighted ? (
                  <div
                    className="absolute inset-x-0 top-0 h-1 bg-[#FF6B24]"
                    aria-hidden="true"
                  />
                ) : null}

                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                    {plan.name}
                  </h3>
                  {plan.badge ? (
                    <span
                      className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${
                        plan.highlighted
                          ? "bg-[#FF6B24] text-[#090909]"
                          : "border border-white/15 bg-[#090909] text-[#A1A1AA]"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  ) : null}
                </div>

                <div className="mt-6 flex items-baseline gap-1.5 border-b border-white/10 pb-6">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                    {plan.priceMonthly}
                  </span>
                  <span className="text-sm font-medium text-[#A1A1AA]">
                    {plan.billingUnit}
                  </span>
                  <span className="ml-auto text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A1A1AA]">
                    Sample Rate
                  </span>
                </div>

                <p className="mt-5 text-sm text-[#A1A1AA] leading-relaxed">
                  {plan.summary}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#E4E4E7]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B24]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handlePlanClick(plan.name, plan.priceMonthly)}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 px-6 py-4 text-xs font-bold uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24] ${
                    plan.highlighted
                      ? "bg-[#FF6B24] text-[#090909] hover:bg-[#ff7e42]"
                      : "border border-white/20 bg-[#090909] text-white hover:border-[#FF6B24] hover:text-[#FF6B24]"
                  }`}
                >
                  {plan.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.article>
            </Reveal>
          ))}
        </div>

        {/* Feature comparison table */}
        <Reveal delay={0.18}>
          <div className="mt-14 border border-white/10 bg-[#151515]/60">
            <div className="border-b border-white/10 px-6 py-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                Plan Feature Comparison
              </h3>
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A1A1AA]">
                Customizable per gym
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs font-semibold uppercase tracking-[0.16em] text-[#A1A1AA]">
                    <th className="px-6 py-4">Included Access</th>
                    <th className="px-4 py-4">Basic (₹999)</th>
                    <th className="px-4 py-4 text-[#FF6B24]">Pro (₹1,499)</th>
                    <th className="px-4 py-4">Elite (₹2,499)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {planComparison.map((row) => (
                    <tr key={row.feature} className="hover:bg-white/[0.02]">
                      <td className="px-6 py-4 font-medium text-white">
                        {row.feature}
                      </td>
                      <td className="px-4 py-4 text-[#A1A1AA]">
                        <ComparisonCell value={row.basic} />
                      </td>
                      <td className="px-4 py-4 text-white">
                        <ComparisonCell value={row.pro} accent />
                      </td>
                      <td className="px-4 py-4 text-[#D4D4D8]">
                        <ComparisonCell value={row.elite} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ComparisonCell({
  value,
  accent = false,
}: {
  value: string | boolean;
  accent?: boolean;
}) {
  if (typeof value === "boolean") {
    return value ? (
      <Check
        className={`h-4 w-4 ${accent ? "text-[#FF6B24]" : "text-white"}`}
        aria-label="Included"
      />
    ) : (
      <Minus className="h-4 w-4 text-white/25" aria-label="Not included" />
    );
  }
  return (
    <span className={`text-xs font-semibold ${accent ? "text-[#FF6B24]" : ""}`}>
      {value}
    </span>
  );
}
