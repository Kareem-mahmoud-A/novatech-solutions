"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Target, Eye, Rocket } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EASE_BEZIER } from "@/lib/utils";

// ─── Company Timeline ─────────────────────────────────────────

const timeline = [
  {
    year: "2012",
    title: "Founded in San Francisco",
    description: "NovaTech was born in a co-working space with 3 engineers and one shared belief: great software should be accessible to businesses of every size.",
    color: "from-blue-500 to-indigo-500",
  },
  {
    year: "2016",
    title: "First AI Product Launched",
    description: "We shipped our first production AI system—a predictive demand model for a retail chain—years before 'AI-first' became a marketing term.",
    color: "from-violet-500 to-purple-500",
  },
  {
    year: "2019",
    title: "100+ Clients Milestone",
    description: "After focusing on depth over breadth, we crossed 100 successful client engagements. 94% of them came from referrals.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    year: "2022",
    title: "Team of 50 Engineers",
    description: "We scaled the team intentionally—no juniors without senior oversight, no offshore cost-cutting. Quality over headcount.",
    color: "from-amber-500 to-orange-500",
  },
  {
    year: "2025",
    title: "Global Footprint",
    description: "Projects active across 30 countries, with clients ranging from Series A startups to Fortune 500 enterprises.",
    color: "from-pink-500 to-rose-500",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden:  { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE_BEZIER } },
};

// ─── Component ────────────────────────────────────────────────

export default function About() {
  const ref     = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="section-py bg-section-alt relative overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div
        className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full opacity-[0.05] pointer-events-none"
        style={{ background: "radial-gradient(circle, #2563eb, transparent)" }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl" ref={ref}>

        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">
          <div>
            <SectionHeader
              badge="About Us"
              title="Software built by people who"
              titleGradient="care about outcomes"
              centered={false}
              isInView={isInView}
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="text-gray-500 leading-relaxed"
            >
              Most agencies build what you ask for and invoice when it ships. We operate differently.
              NovaTech was founded on the belief that the best technology partner pushes back
              when the brief is wrong, brings product thinking to every engineering decision,
              and measures success by business outcomes—not lines of code or hours billed.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-4 text-gray-500 leading-relaxed"
            >
              After 12 years and 150+ projects, our team of senior engineers and designers
              continue to work in the same way: embedded with clients, driven by data,
              and holding ourselves accountable to the same metrics our clients report to their boards.
            </motion.p>
          </div>

          {/* Mission / Vision Cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            {[
              {
                icon: Target,
                label: "Mission",
                color: "from-blue-500 to-indigo-600",
                bg: "bg-blue-50",
                text: "To deliver transformative software that gives every business—regardless of size—access to enterprise-grade technology, executed with transparency, speed, and craftsmanship.",
              },
              {
                icon: Eye,
                label: "Vision",
                color: "from-violet-500 to-purple-600",
                bg: "bg-violet-50",
                text: "A world where the gap between a great idea and great software is measured in weeks, not years—and where technology serves business strategy, not the other way around.",
              },
              {
                icon: Rocket,
                label: "Values",
                color: "from-emerald-500 to-teal-600",
                bg: "bg-emerald-50",
                text: "Honesty over comfort. Quality over speed. Long-term partnerships over short-term revenue. We turn down projects we're not the right fit for, and our clients respect us for it.",
              },
            ].map(({ icon: Icon, label, color, text }) => (
              <motion.div
                key={label}
                whileHover={{ x: 4 }}
                className="flex gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shrink-0 shadow-md`} aria-hidden="true">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{label}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Timeline */}
        <div>
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center text-sm font-bold uppercase tracking-widest text-gray-400 mb-12"
          >
            Our Journey
          </motion.h3>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative"
          >
            {/* Vertical line */}
            <div
              className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-purple-200 via-emerald-200 to-rose-200 lg:left-1/2 lg:-translate-x-0.5"
              aria-hidden="true"
            />

            <div className="space-y-10">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  variants={itemVariants}
                  className={`relative flex gap-6 lg:gap-0 ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
                >
                  {/* Content card — desktop alternating, mobile always right */}
                  <div className={`flex-1 pl-14 lg:pl-0 ${index % 2 === 0 ? "lg:pr-16 lg:text-right" : "lg:pl-16"}`}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 p-5"
                    >
                      <span className={`inline-block text-xs font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r ${item.color} mb-2`}>
                        {item.year}
                      </span>
                      <h4 className="font-bold text-gray-900 mb-1.5">{item.title}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
                    </motion.div>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-5 lg:left-1/2 lg:-translate-x-1/2 top-5 z-10">
                    <div
                      className={`w-3 h-3 rounded-full bg-gradient-to-br ${item.color} shadow-lg ring-4 ring-white`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden lg:block flex-1" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
