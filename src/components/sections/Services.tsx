"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Brain, Code2, Smartphone, Cloud, Palette, Zap,
  ArrowRight, CheckCircle,
} from "lucide-react";
import { services } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EASE_BEZIER } from "@/lib/utils";

// ─── Icon Map ─────────────────────────────────────────────────

const iconMap: Record<string, React.ElementType> = {
  Brain, Code2, Smartphone, Cloud, Palette, Zap,
};

// ─── Animation Variants ───────────────────────────────────────

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden:  { opacity: 0, y: 32, scale: 0.97 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.6, ease: EASE_BEZIER } },
};

// ─── Service Card ─────────────────────────────────────────────

function ServiceCard({ service }: { service: typeof services[0] }) {
  const Icon = iconMap[service.icon] ?? Brain;

  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ y: -8, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
      className="card-gradient-border group relative cursor-pointer h-full"
      aria-label={`${service.title} — ${service.tagline}`}
    >
      <div className="relative z-10 p-7 h-full flex flex-col">

        {/* Icon */}
        <div className="mb-5">
          <div
            className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300`}
            aria-hidden="true"
          >
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Text */}
        <div className="flex-1">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1.5">
            {service.tagline}
          </p>
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-accent transition-colors duration-200">
            {service.title}
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed mb-5">
            {service.description}
          </p>

          {/* Feature list */}
          <ul className="space-y-2" aria-label={`${service.title} features`}>
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-gray-600">
                <CheckCircle
                  className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Learn more */}
        <div className="mt-6 pt-5 border-t border-gray-100">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent group-hover:gap-2.5 transition-all duration-200">
            Learn more
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>

        {/* Hover gradient background */}
        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.bgLight} opacity-0 group-hover:opacity-40 transition-opacity duration-400 pointer-events-none`}
          aria-hidden="true"
        />
      </div>
    </motion.article>
  );
}

// ─── Main Component ───────────────────────────────────────────

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="services"
      className="section-py bg-white relative"
      aria-labelledby="services-heading"
    >
      {/* Subtle top divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent via-gray-200 to-transparent" aria-hidden="true" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl" ref={ref}>

        <SectionHeader
          badge="Services"
          title="Everything you need to"
          titleGradient="build at scale"
          description="Six practice areas. One senior team. We work across the full technology stack so your product vision doesn't have to be constrained by what any single vendor can deliver."
          isInView={isInView}
        />

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Our services"
        >
          {services.map((service) => (
            <div key={service.id} role="listitem" className="flex">
              <ServiceCard service={service} />
            </div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 text-center"
        >
          <p className="text-gray-500 mb-4">
            Not sure which service fits your needs?
          </p>
          <motion.button
            onClick={() => {
              const el = document.getElementById("contact");
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: "smooth" });
            }}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors duration-200 text-sm focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-offset-2 focus-visible:outline-none"
            aria-label="Book a free strategy call"
          >
            Book a free strategy call
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}
