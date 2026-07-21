"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  ShieldCheck, Gauge, Users, LineChart, Clock, Headphones,
} from "lucide-react";
import { features } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { EASE_BEZIER } from "@/lib/utils";

// ─── Icon Map ─────────────────────────────────────────────────

const iconMap: Record<string, React.ElementType> = {
  ShieldCheck, Gauge, Users, LineChart, Clock, Headphones,
};

// ─── Big Stats ────────────────────────────────────────────────

const bigStats = [
  { value: 150, suffix: "+",  label: "Projects Delivered",   description: "Across 30+ countries and 18 industries" },
  { value: 98,  suffix: "%",  label: "Client Satisfaction",  description: "Average CSAT measured post-launch" },
  { value: 94,  suffix: "%",  label: "On-Time Delivery",     description: "Milestone commitments kept" },
  { value: 12,  suffix: "yr", label: "In Business",          description: "Consistent growth since 2012" },
];

// ─── Animation Variants ───────────────────────────────────────

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 28, scale: 0.97 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.6, ease: EASE_BEZIER } },
};

// ─── Component ────────────────────────────────────────────────

export default function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="why-us"
      className="section-py bg-white relative overflow-hidden"
      aria-labelledby="why-us-heading"
    >
      {/* Decorative blobs */}
      <div
        className="absolute top-0 right-0 w-[40%] h-[60%] pointer-events-none opacity-[0.04]"
        style={{ background: "radial-gradient(ellipse at 80% 20%, #6366f1, transparent 60%)" }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl" ref={ref}>

        <SectionHeader
          badge="Why NovaTech"
          title="The difference between good software"
          titleGradient="and great software"
          description="Technical excellence is table stakes. What separates the best technology partners is how they think about your business, communicate under pressure, and hold themselves accountable."
          isInView={isInView}
        />

        {/* Big Stats Row */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          role="list"
          aria-label="Key performance metrics"
        >
          {bigStats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={cardVariants}
              role="listitem"
              className="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="text-4xl lg:text-5xl font-black text-gray-900 mb-1 group-hover:text-accent transition-colors duration-300">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm font-bold text-gray-700 mb-1">{stat.label}</div>
              <div className="text-xs text-gray-400 leading-snug">{stat.description}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Why choose NovaTech features"
        >
          {features.map(({ icon, title, description, gradient }) => {
            const Icon = iconMap[icon] ?? ShieldCheck;
            return (
              <motion.div
                key={title}
                variants={cardVariants}
                role="listitem"
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative bg-white rounded-2xl border border-gray-100 p-6 hover:border-gray-200 hover:shadow-xl shadow-sm transition-all duration-300 overflow-hidden"
              >
                {/* Background gradient on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-400 pointer-events-none rounded-2xl`}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg transition-shadow duration-300`}
                    aria-hidden="true"
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  <h3 className="text-base font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
