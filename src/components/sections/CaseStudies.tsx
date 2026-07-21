"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { TrendingUp, ArrowRight } from "lucide-react";
import { caseStudies, type CaseStudy } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";

// ─── Case Study Mockup ────────────────────────────────────────

function CaseStudyMockup({ study }: { study: CaseStudy }) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden rounded-xl bg-gradient-to-br ${study.gradient}`}
      aria-hidden="true"
    >
      {/* Decorative grid */}
      <div className="absolute inset-0" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }} />

      {/* Browser chrome */}
      <div className="absolute top-0 left-0 right-0 h-6 bg-black/20 flex items-center gap-1.5 px-2.5">
        {["bg-red-400","bg-yellow-400","bg-green-400"].map(c=>(
          <div key={c} className={`w-1.5 h-1.5 rounded-full ${c}`} />
        ))}
        <div className="flex-1 mx-2 h-3 bg-white/10 rounded" />
      </div>

      {/* Floating KPI card */}
      <div className="absolute top-10 left-4 right-4">
        <div className="bg-white/15 rounded-xl border border-white/20 p-3 backdrop-blur-sm">
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="text-white/50 text-[9px] font-bold uppercase tracking-widest mb-1">{study.client}</div>
              <div className="text-white font-black text-sm leading-tight">{study.industry}</div>
            </div>
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {study.kpis.slice(0,2).map((kpi) => (
              <div key={kpi.label} className="bg-white/10 rounded-lg p-1.5">
                <div className="text-white text-[11px] font-black">{kpi.value}</div>
                <div className="text-white/60 text-[8px] font-medium leading-tight">{kpi.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chart SVG */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-white/10 rounded-xl border border-white/15 p-2.5">
          <svg className="w-full h-10" viewBox="0 0 200 40" preserveAspectRatio="none">
            <defs>
              <linearGradient id={`g-${study.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="white" stopOpacity="0.2"/>
                <stop offset="100%" stopColor="white" stopOpacity="0"/>
              </linearGradient>
            </defs>
            <path d="M0 35 C30 28 50 20 80 12 C110 4 130 8 160 5 C175 3 185 6 200 4" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.8"/>
            <path d="M0 35 C30 28 50 20 80 12 C110 4 130 8 160 5 C175 3 185 6 200 4 L200 40 L0 40Z" fill={`url(#g-${study.id})`}/>
          </svg>
        </div>
      </div>
    </div>
  );
}

// ─── KPI Badge ────────────────────────────────────────────────

function KPIBadge({ kpi }: { kpi: CaseStudy["kpis"][0] }) {
  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
      <div className="text-xl font-black text-gray-900 mb-0.5">{kpi.value}</div>
      <div className="text-xs font-semibold text-gray-700 mb-1">{kpi.label}</div>
      <div className="text-xs text-emerald-600 font-medium">{kpi.delta}</div>
    </div>
  );
}

// ─── Case Study Card (expanded) ───────────────────────────────

function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl hover:border-gray-200 transition-all duration-400"
      aria-label={`Case study: ${study.title}`}
    >
      <div className={`grid lg:grid-cols-5 ${!isEven ? "lg:[direction:rtl]" : ""}`}>

        {/* Mockup panel */}
        <div className={`lg:col-span-2 h-64 lg:h-auto ${!isEven ? "lg:[direction:ltr]" : ""}`}>
          <CaseStudyMockup study={study} />
        </div>

        {/* Content panel */}
        <div className={`lg:col-span-3 p-8 lg:p-10 flex flex-col ${!isEven ? "lg:[direction:ltr]" : ""}`}>
          {/* Industry + tags */}
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <Badge variant="blue">{study.industry}</Badge>
            {study.tags.slice(0, 3).map(tag => (
              <Badge key={tag} variant="default">{tag}</Badge>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-xl lg:text-2xl font-black text-gray-900 leading-tight mb-6">
            {study.title}
          </h3>

          {/* Challenge / Solution / Result */}
          <div className="space-y-5 flex-1">
            {[
              { label: "Challenge", text: study.challenge, color: "text-red-500 bg-red-50" },
              { label: "Solution",  text: study.solution,  color: "text-blue-600 bg-blue-50" },
              ...(expanded ? [{ label: "Result", text: study.result, color: "text-emerald-600 bg-emerald-50" }] : []),
            ].map(({ label, text, color }) => (
              <div key={label}>
                <span className={`inline-block text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full mb-2 ${color}`}>
                  {label}
                </span>
                <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          {/* KPI Grid */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-6 grid grid-cols-2 gap-3" aria-label={`KPIs for ${study.title}`}>
                  {study.kpis.map(kpi => (
                    <KPIBadge key={kpi.label} kpi={kpi} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Toggle */}
          <div className="mt-6 pt-5 border-t border-gray-100">
            <motion.button
              onClick={() => setExpanded(!expanded)}
              whileHover={{ x: 3 }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors focus-visible:outline-none focus-visible:underline"
              aria-expanded={expanded}
              aria-label={expanded ? `Collapse ${study.title} details` : `Read the full ${study.title} case study`}
            >
              {expanded ? "Show less" : "Read the full case study"}
              <motion.div
                animate={{ rotate: expanded ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.div>
            </motion.button>
          </div>

        </div>
      </div>
    </motion.article>
  );
}

// ─── Main Component ───────────────────────────────────────────

export default function CaseStudies() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="case-studies"
      className="section-py bg-white relative overflow-hidden"
      aria-labelledby="case-studies-heading"
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full opacity-[0.03] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #2563eb, transparent)" }}
        aria-hidden="true"
      />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl" ref={ref}>

        <SectionHeader
          badge="Case Studies"
          title="Real projects. Real"
          titleGradient="measurable results."
          description="We don't measure success by lines of code. Here's what happened when we went to work for three clients with complex problems and ambitious goals."
          isInView={isInView}
        />

        <div className="space-y-8">
          {caseStudies.map((study, i) => (
            <CaseStudyCard key={study.id} study={study} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}
