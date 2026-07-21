"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle, Clock, Package } from "lucide-react";
import { processSteps } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EASE_BEZIER } from "@/lib/utils";

// ─── Animation Variants ───────────────────────────────────────

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE_BEZIER } },
};

// ─── Component ────────────────────────────────────────────────

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="process"
      className="section-py bg-section-alt relative overflow-hidden"
      aria-labelledby="process-heading"
    >
      {/* Top pattern */}
      <div className="absolute inset-0 bg-dot opacity-40 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-32 -right-32 w-80 h-80 rounded-full opacity-[0.06] pointer-events-none"
        style={{ background: "radial-gradient(circle, #6366f1, transparent)" }}
        aria-hidden="true"
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl" ref={ref}>

        <SectionHeader
          badge="Our Process"
          title="How we turn ideas into"
          titleGradient="shipped products"
          description="A structured four-phase process refined across 150+ projects. No surprises, no ambiguity—just clear progress from week one to launch day."
          isInView={isInView}
        />

        {/* Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          {/* Connecting line (desktop) */}
          <div
            className="hidden lg:block absolute top-[44px] left-[calc(12.5%-1px)] right-[calc(12.5%-1px)] h-0.5 bg-gradient-to-r from-blue-200 via-purple-200 via-emerald-200 to-amber-200"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {processSteps.map((step, index) => (
              <motion.article
                key={step.step}
                variants={itemVariants}
                className="relative flex flex-col"
                aria-label={`Step ${step.step}: ${step.title}`}
              >
                {/* Mobile connector */}
                {index < processSteps.length - 1 && (
                  <div
                    className="md:hidden absolute left-[22px] top-[44px] bottom-[-20px] w-0.5 bg-gradient-to-b from-gray-200 to-transparent"
                    aria-hidden="true"
                  />
                )}

                {/* Step number badge */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative shrink-0">
                    <div
                      className={`w-11 h-11 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                      aria-hidden="true"
                    >
                      <span className="text-white font-black text-sm">{String(step.step).padStart(2, "0")}</span>
                    </div>
                    {/* Glow ring */}
                    <div
                      className={`absolute inset-0 rounded-full bg-gradient-to-br ${step.color} opacity-30 blur-md`}
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{step.phase}</span>
                  </div>
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ y: -5, transition: { duration: 0.25 } }}
                  className="flex-1 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200 transition-all duration-300"
                >
                  {/* Duration */}
                  <div className="flex items-center gap-1.5 mb-3">
                    <Clock className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
                    <span className="text-xs font-semibold text-gray-400">{step.duration}</span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5">{step.description}</p>

                  {/* Deliverables */}
                  <div>
                    <div className="flex items-center gap-1.5 mb-3">
                      <Package className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
                      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Deliverables</span>
                    </div>
                    <ul className="space-y-1.5" aria-label={`Deliverables for ${step.title}`}>
                      {step.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2 text-xs text-gray-600">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" aria-hidden="true" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-14 text-center"
        >
          <div className="inline-flex items-center gap-3 glass rounded-2xl px-6 py-4 shadow-sm">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shrink-0" aria-hidden="true">
              <CheckCircle className="w-4 h-4 text-white" />
            </div>
            <p className="text-sm text-gray-600">
              <strong className="text-gray-900">94% on-time delivery rate</strong> across 150+ projects over 12 years.
              Every milestone is a commitment, not an estimate.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
