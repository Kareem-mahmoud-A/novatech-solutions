"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, X, ArrowRight, Zap } from "lucide-react";
import { pricingPlans, type PricingPlan } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

// ─── Plan Card ────────────────────────────────────────────────

function PlanCard({ plan, index }: { plan: PricingPlan; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
      className={cn(
        "relative flex flex-col rounded-3xl overflow-hidden",
        "transition-shadow duration-400",
        plan.highlighted
          ? "bg-gradient-to-b from-accent to-[#1d4ed8] text-white shadow-[0_24px_80px_rgba(37,99,235,0.35)] scale-105 z-10"
          : "bg-white border border-gray-200 shadow-sm hover:shadow-xl hover:border-gray-300 text-gray-900"
      )}
      aria-label={`${plan.name} pricing plan — ${plan.price} ${plan.period}`}
    >
      {/* Popular badge */}
      {plan.badge && (
        <div className="absolute top-5 right-5">
          <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-white text-accent shadow-sm">
            <Zap className="w-3 h-3" aria-hidden="true" />
            {plan.badge}
          </span>
        </div>
      )}

      <div className="p-7 flex flex-col h-full">
        {/* Plan name */}
        <div className="mb-5">
          <h3 className={cn(
            "text-lg font-black mb-1",
            plan.highlighted ? "text-white" : "text-gray-900"
          )}>
            {plan.name}
          </h3>
          <p className={cn(
            "text-sm leading-snug",
            plan.highlighted ? "text-blue-200" : "text-gray-500"
          )}>
            {plan.description}
          </p>
        </div>

        {/* Price */}
        <div className={cn(
          "mb-6 pb-6 border-b",
          plan.highlighted ? "border-blue-500/40" : "border-gray-100"
        )}>
          <div className="flex items-end gap-1.5">
            <span className={cn(
              "text-4xl font-black tracking-tight",
              plan.highlighted ? "text-white" : "text-gray-900"
            )}>
              {plan.price}
            </span>
            <span className={cn(
              "text-sm font-medium mb-1.5",
              plan.highlighted ? "text-blue-200" : "text-gray-400"
            )}>
              {plan.period}
            </span>
          </div>
          {plan.savings && (
            <p className="text-xs text-emerald-300 font-semibold mt-1">{plan.savings}</p>
          )}
        </div>

        {/* Features */}
        <ul className="space-y-2.5 flex-1 mb-7" aria-label={`${plan.name} features`}>
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm">
              <div className={cn(
                "w-4 h-4 rounded-full flex items-center justify-center mt-0.5 shrink-0",
                plan.highlighted ? "bg-white/20" : "bg-emerald-100"
              )}>
                <Check className={cn(
                  "w-2.5 h-2.5",
                  plan.highlighted ? "text-white" : "text-emerald-600"
                )} aria-hidden="true" />
              </div>
              <span className={plan.highlighted ? "text-blue-100" : "text-gray-600"}>{feature}</span>
            </li>
          ))}
          {plan.notIncluded.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm opacity-40">
              <div className="w-4 h-4 rounded-full flex items-center justify-center mt-0.5 shrink-0 bg-gray-100">
                <X className="w-2.5 h-2.5 text-gray-400" aria-hidden="true" />
              </div>
              <span className="text-gray-500 line-through">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <motion.button
          onClick={() => {
            const el = document.getElementById("contact");
            if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: "smooth" });
          }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={cn(
            "w-full py-3.5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2",
            "transition-all duration-200",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
            plan.highlighted
              ? "bg-white text-accent hover:bg-blue-50 shadow-lg focus-visible:ring-white"
              : "bg-gray-900 text-white hover:bg-gray-800 focus-visible:ring-gray-900"
          )}
          aria-label={`${plan.cta} — ${plan.name} plan`}
        >
          {plan.cta}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </motion.button>
      </div>
    </motion.article>
  );
}

// ─── Main Component ───────────────────────────────────────────

export default function Pricing() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="pricing"
      className="section-py bg-section-alt relative overflow-hidden"
      aria-labelledby="pricing-heading"
    >
      <div className="absolute inset-0 bg-dot opacity-30 pointer-events-none" aria-hidden="true" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl" ref={ref}>

        <SectionHeader
          badge="Pricing"
          title="Transparent pricing."
          titleGradient="No surprises."
          description="Every project is different, but our pricing philosophy isn't. Fixed-scope pricing, clear milestones, and no hourly billing traps."
          isInView={isInView}
        />

        {/* Plans grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start"
          role="list"
          aria-label="Pricing plans"
        >
          {pricingPlans.map((plan, i) => (
            <div key={plan.id} role="listitem">
              <PlanCard plan={plan} index={i} />
            </div>
          ))}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 text-center"
        >
          <p className="text-sm text-gray-500 mb-2">
            All prices in USD. Project-based pricing—no monthly lock-in.
          </p>
          <p className="text-sm text-gray-500">
            Need a custom scope?{" "}
            <button
              onClick={() => {
                const el = document.getElementById("contact");
                if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: "smooth" });
              }}
              className="text-accent font-semibold hover:underline underline-offset-2 focus-visible:outline-none"
            >
              Let&apos;s talk.
            </button>{" "}
            We&apos;ll scope it properly before quoting.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
