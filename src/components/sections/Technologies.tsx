"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { technologies } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

// ─── Categories ───────────────────────────────────────────────

const categories = [
  { id: "all",      label: "All"      },
  { id: "frontend", label: "Frontend" },
  { id: "backend",  label: "Backend"  },
  { id: "ai",       label: "AI / ML"  },
  { id: "cloud",    label: "Cloud"    },
  { id: "database", label: "Database" },
] as const;

// ─── Tech Card ────────────────────────────────────────────────

function TechCard({ tech, index }: { tech: typeof technologies[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 10 }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6, scale: 1.04 }}
      className="relative group"
      role="listitem"
    >
      <div
        className={cn(
          "relative flex flex-col items-center justify-center gap-3 p-5",
          "rounded-2xl border bg-white cursor-default",
          "transition-all duration-300",
          hovered
            ? "border-gray-200 shadow-xl shadow-gray-100/50"
            : "border-gray-100 shadow-sm"
        )}
        style={{
          boxShadow: hovered
            ? `0 8px 30px ${tech.color}18, 0 2px 8px rgba(0,0,0,0.06)`
            : undefined,
        }}
      >
        {/* Icon circle */}
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-black transition-all duration-300 group-hover:scale-110"
          style={{ background: tech.bgColor, color: tech.color }}
          aria-hidden="true"
        >
          {tech.name.slice(0, 2)}
        </div>

        {/* Name */}
        <div className="text-center">
          <p className="text-sm font-bold text-gray-900">{tech.name}</p>
          <p className="text-xs text-gray-400 mt-0.5">{tech.description}</p>
        </div>

        {/* Category pill — shows on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              className="absolute -top-2 -right-2 text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-white border shadow-sm"
              style={{ color: tech.color, borderColor: `${tech.color}40` }}
            >
              {tech.category}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────

export default function Technologies() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered = activeCategory === "all"
    ? technologies
    : technologies.filter((t) => t.category === activeCategory);

  return (
    <section
      id="technologies"
      className="section-py bg-white relative"
      aria-labelledby="technologies-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl" ref={ref}>

        <SectionHeader
          badge="Tech Stack"
          title="Built with the tools that"
          titleGradient="actually matter"
          description="We choose technology for your project based on performance, maintainability, and ecosystem maturity—not trends. Here's what we work with every day."
          isInView={isInView}
        />

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Filter technologies by category"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              role="tab"
              aria-selected={activeCategory === cat.id}
              aria-controls="tech-grid"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                activeCategory === cat.id
                  ? "bg-accent text-white shadow-[0_4px_14px_rgba(37,99,235,0.3)]"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {cat.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          id="tech-grid"
          role="list"
          aria-label={`Technologies — ${activeCategory === "all" ? "all categories" : activeCategory}`}
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((tech, i) => (
              <TechCard key={tech.name} tech={tech} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-10 text-center text-sm text-gray-400"
        >
          Don&apos;t see your stack? We adapt to your existing infrastructure.{" "}
          <button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: "smooth" });
            }}
            className="text-accent font-semibold hover:underline underline-offset-2 focus-visible:outline-none"
            aria-label="Let's talk about your technology stack"
          >
            Let&apos;s talk.
          </button>
        </motion.p>

      </div>
    </section>
  );
}
