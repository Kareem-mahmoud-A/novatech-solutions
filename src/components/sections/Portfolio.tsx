"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { portfolioItems, type PortfolioItem } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { EASE_BEZIER } from "@/lib/utils";

// ─── CSS Mockup Components ────────────────────────────────────

function DashboardMockup({ gradient }: { gradient: string }) {
  return (
    <div className="relative w-full h-full overflow-hidden rounded-t-xl">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
      {/* Browser-like header */}
      <div className="absolute top-0 left-0 right-0 h-7 bg-black/20 flex items-center gap-1.5 px-3">
        {["bg-red-400","bg-yellow-400","bg-green-400"].map(c=>(
          <div key={c} className={`w-2 h-2 rounded-full ${c}`} />
        ))}
      </div>
      {/* Sidebar */}
      <div className="absolute top-7 left-0 bottom-0 w-10 bg-black/20 flex flex-col items-center pt-3 gap-2">
        {[1,2,3,4].map(i=>(
          <div key={i} className="w-5 h-1 bg-white/30 rounded" />
        ))}
      </div>
      {/* Main content */}
      <div className="absolute top-7 left-10 right-0 bottom-0 p-3">
        <div className="grid grid-cols-3 gap-1.5 mb-2">
          {[1,2,3].map(i=>(
            <div key={i} className="bg-white/15 rounded-lg p-1.5">
              <div className="w-full h-1 bg-white/50 rounded mb-1" />
              <div className="w-2/3 h-2.5 bg-white/70 rounded font-bold text-[5px] text-white/80 flex items-center px-0.5">
                {i === 1 ? "98.7%" : i === 2 ? "1.2M" : "99.9%"}
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white/10 rounded-lg p-2 mb-1.5">
          <div className="h-1 w-16 bg-white/40 rounded mb-2" />
          <svg className="w-full h-8" viewBox="0 0 120 30" preserveAspectRatio="none">
            <path d="M0 25 C15 20 25 10 40 8 C55 6 65 14 80 10 C95 6 105 4 120 3" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.8"/>
            <path d="M0 25 C15 20 25 10 40 8 C55 6 65 14 80 10 C95 6 105 4 120 3 L120 30 L0 30Z" fill="white" opacity="0.1"/>
          </svg>
        </div>
        <div className="bg-white/10 rounded-lg p-1.5 space-y-1">
          {[1,2,3].map(i=>(
            <div key={i} className="flex items-center gap-1.5">
              <div className="w-12 h-1 bg-white/40 rounded" />
              <div className="flex-1 h-1 bg-white/20 rounded" />
              <div className="w-5 h-1.5 bg-white/50 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EcommerceMockup({ gradient }: { gradient: string }) {
  return (
    <div className="relative w-full h-full overflow-hidden rounded-t-xl">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
      <div className="absolute top-0 left-0 right-0 h-7 bg-black/20 flex items-center justify-between px-3">
        <div className="flex gap-1.5">
          {["bg-red-400","bg-yellow-400","bg-green-400"].map(c=>(
            <div key={c} className={`w-2 h-2 rounded-full ${c}`} />
          ))}
        </div>
        <div className="w-24 h-3 bg-white/20 rounded" />
        <div className="w-5 h-5 rounded-full bg-white/20" />
      </div>
      <div className="absolute top-7 left-0 right-0 bottom-0 p-3">
        <div className="grid grid-cols-2 gap-2 mb-2">
          {[1,2,3,4].map(i=>(
            <div key={i} className="bg-white/15 rounded-lg overflow-hidden">
              <div className="h-10 bg-white/10 flex items-center justify-center">
                <div className={`w-6 h-6 rounded-lg bg-white/30`} />
              </div>
              <div className="p-1.5">
                <div className="w-full h-1 bg-white/40 rounded mb-1" />
                <div className="w-1/2 h-1.5 bg-white/60 rounded" />
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white/15 rounded-lg p-2 flex items-center justify-between">
          <div className="w-16 h-1.5 bg-white/50 rounded" />
          <div className="w-12 h-4 rounded bg-white/70 flex items-center justify-center">
            <span className="text-[6px] font-bold text-purple-700">Add Cart</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileMockup({ gradient }: { gradient: string }) {
  return (
    <div className="relative w-full h-full overflow-hidden rounded-t-xl flex items-start justify-center">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
      <div className="relative z-10 mt-3 w-20 bg-white/15 rounded-2xl border border-white/20 overflow-hidden shadow-lg">
        <div className="h-3 bg-black/30 flex items-center justify-center">
          <div className="w-6 h-0.5 bg-white/40 rounded" />
        </div>
        <div className="p-1.5 space-y-1.5">
          {[1,2,3].map(i=>(
            <div key={i} className="bg-white/20 rounded-lg p-1.5">
              <div className="flex items-center gap-1 mb-1">
                <div className="w-4 h-4 rounded-full bg-white/40" />
                <div className="flex-1 h-1 bg-white/40 rounded" />
              </div>
              <div className="w-full h-0.5 bg-white/20 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GenericMockup({ gradient }: { gradient: string }) {
  return (
    <div className="relative w-full h-full overflow-hidden rounded-t-xl">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
      <div className="absolute inset-0 flex flex-col p-4 gap-3">
        <div className="h-5 w-32 bg-white/20 rounded" />
        <div className="grid grid-cols-2 gap-2 flex-1">
          {[1,2,3,4].map(i=>(
            <div key={i} className="bg-white/10 rounded-xl flex items-center justify-center">
              <div className="w-8 h-8 rounded-lg bg-white/20" />
            </div>
          ))}
        </div>
        <div className="h-3 w-full bg-white/10 rounded" />
        <div className="h-3 w-3/4 bg-white/10 rounded" />
      </div>
    </div>
  );
}

function ProjectMockup({ item }: { item: PortfolioItem }) {
  switch (item.mockupType) {
    case "dashboard":  return <DashboardMockup gradient={item.gradient} />;
    case "ecommerce":  return <EcommerceMockup gradient={item.gradient} />;
    case "mobile":     return <MobileMockup gradient={item.gradient} />;
    default:           return <GenericMockup gradient={item.gradient} />;
  }
}

// ─── Animation Variants ───────────────────────────────────────

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 32, scale: 0.96 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.65, ease: EASE_BEZIER } },
};

// ─── Portfolio Card ───────────────────────────────────────────

function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -8, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
      className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-gray-200/50 hover:border-gray-200 transition-all duration-400"
      aria-label={`${item.title} — ${item.category}`}
    >
      {/* Mockup preview */}
      <div className="h-48 relative overflow-hidden">
        <ProjectMockup item={item} />
        {/* Category pill */}
        <div className="absolute bottom-3 left-3">
          <Badge variant="outline" className="glass text-[10px] text-white border-white/30 font-semibold">
            {item.category}
          </Badge>
        </div>
        {/* External link on hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
            <ExternalLink className="w-4 h-4 text-gray-900" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1.5">
          {item.client}
        </p>
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-accent transition-colors duration-200">
          {item.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-4">{item.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-semibold px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

// ─── Main Component ───────────────────────────────────────────

export default function Portfolio() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="portfolio"
      className="section-py bg-section-alt relative"
      aria-labelledby="portfolio-heading"
    >
      <div className="absolute inset-0 bg-dot opacity-30 pointer-events-none" aria-hidden="true" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl" ref={ref}>

        <SectionHeader
          badge="Portfolio"
          title="Recent client"
          titleGradient="projects"
          description="A selection of products we've shipped across fintech, e-commerce, healthcare, real estate, education, and logistics."
          isInView={isInView}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Portfolio projects"
        >
          {portfolioItems.map((item) => (
            <div key={item.id} role="listitem">
              <PortfolioCard item={item} />
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
