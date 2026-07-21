"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, MessageSquare } from "lucide-react";

export default function CTA() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="cta"
      className="relative overflow-hidden py-28 sm:py-36"
      aria-label="Call to action — start your project with NovaTech Solutions"
    >
      {/* Full background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#111827] via-[#1e2a4a] to-[#111827]" aria-hidden="true" />

      {/* Decorative orbs */}
      <div
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.25), transparent)" }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.2), transparent)" }}
        aria-hidden="true"
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      {/* Animated rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true">
        <div className="absolute -inset-20 rounded-full border border-white/5 animate-spin-slow" />
        <div className="absolute -inset-40 rounded-full border border-white/[0.03] animate-spin-reverse" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-7 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
            Ready to start?
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white tracking-tight leading-[1.06] mb-6"
        >
          Ready to build something
          <br />
          <span className="text-gradient">truly remarkable?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Join 150+ companies that trusted NovaTech Solutions to deliver software
          that actually moves the needle. Let&apos;s talk about what you&apos;re building.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            onClick={() => scrollTo("contact")}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-beam inline-flex items-center gap-2.5 px-8 py-4 bg-accent text-white font-semibold text-base rounded-2xl shadow-[0_8px_40px_rgba(37,99,235,0.5)] hover:bg-accent-dark hover:shadow-[0_12px_50px_rgba(37,99,235,0.6)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
            aria-label="Start your project — go to contact form"
          >
            <MessageSquare className="w-5 h-5" aria-hidden="true" />
            Start Your Project
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </motion.button>

          <motion.button
            onClick={() => scrollTo("contact")}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-white/10 text-white font-semibold text-base rounded-2xl border border-white/20 hover:bg-white/15 hover:border-white/30 backdrop-blur-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
            aria-label="Schedule a free discovery call"
          >
            <Calendar className="w-5 h-5" aria-hidden="true" />
            Schedule a Free Call
          </motion.button>
        </motion.div>

        {/* Trust row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-gray-500"
          role="list"
          aria-label="Trust indicators"
        >
          {[
            "No commitment required",
            "Proposal in 48 hours",
            "NDA on request",
            "98% satisfaction rate",
          ].map((item) => (
            <span key={item} role="listitem" className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-gray-600" aria-hidden="true" />
              {item}
            </span>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
