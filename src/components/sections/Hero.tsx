"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Play, CheckCircle, Sparkles } from "lucide-react";
import { stats, trustedBrands } from "@/lib/data";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

// ─── Dashboard Illustration ────────────────────────────────────

function DashboardIllustration() {
  return (
    <div className="relative w-full" aria-hidden="true">

      {/* Orbit ring decorations */}
      <div className="absolute -inset-8 rounded-full border border-blue-100/60 animate-spin-slow pointer-events-none" />
      <div className="absolute -inset-16 rounded-full border border-indigo-50/40 animate-spin-reverse pointer-events-none" />

      {/* Main browser window */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-2xl bg-white shadow-2xl shadow-blue-100/50 border border-gray-100/80 overflow-hidden"
        style={{ transformOrigin: "center top" }}
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-100">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 mx-3">
            <div className="bg-white rounded-md border border-gray-200 h-5 flex items-center px-2.5 gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
              <span className="text-[9px] text-gray-400">app.novatech.io/dashboard</span>
            </div>
          </div>
          <div className="w-14 h-4 bg-gray-200/70 rounded" />
        </div>

        {/* Dashboard body */}
        <div className="flex h-64 lg:h-72">

          {/* Sidebar */}
          <div className="w-12 bg-gray-900 flex flex-col items-center pt-4 pb-4 gap-3 shrink-0">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <div className="w-3 h-0.5 bg-white/80 rounded" />
            </div>
            {[1,2,3,4,5].map((i) => (
              <div key={i} className={`w-7 h-7 rounded-lg flex items-center justify-center ${i === 2 ? 'bg-white/15' : ''}`}>
                <div className="w-3 h-0.5 bg-white/25 rounded" />
              </div>
            ))}
          </div>

          {/* Main content */}
          <div className="flex-1 bg-gray-50 p-3 overflow-hidden">

            {/* Metric cards */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              {[
                { label: "AI Accuracy", value: "98.7%", delta: "+2.4%", color: "text-blue-600", bg: "bg-blue-50" },
                { label: "API Calls",   value: "1.2M",  delta: "+18%",  color: "text-indigo-600", bg: "bg-indigo-50" },
                { label: "Uptime",      value: "99.9%", delta: "+0.1%", color: "text-emerald-600", bg: "bg-emerald-50" },
              ].map((m) => (
                <div key={m.label} className="bg-white rounded-lg p-2 border border-gray-100 shadow-sm">
                  <div className="text-[8px] text-gray-400 mb-0.5">{m.label}</div>
                  <div className="text-xs font-bold text-gray-900">{m.value}</div>
                  <div className={`text-[8px] font-medium ${m.color}`}>{m.delta}</div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-2.5 mb-2.5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[9px] text-gray-400 font-medium">Performance Overview</span>
                <span className="text-[8px] text-blue-500 font-medium">Last 30 days</span>
              </div>
              <div className="relative h-14">
                <svg className="w-full h-full" viewBox="0 0 220 55" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="line2Grad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4"/>
                      <stop offset="100%" stopColor="#6366f1" stopOpacity="0.8"/>
                    </linearGradient>
                  </defs>
                  {/* Area fill */}
                  <path
                    d="M0 42 C18 38 28 22 50 17 C72 12 88 28 108 20 C128 12 148 8 168 6 C182 4 196 10 220 8 L220 55 L0 55Z"
                    fill="url(#chartGrad)"
                  />
                  {/* Line */}
                  <path
                    d="M0 42 C18 38 28 22 50 17 C72 12 88 28 108 20 C128 12 148 8 168 6 C182 4 196 10 220 8"
                    stroke="#2563eb"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                  {/* Secondary line */}
                  <path
                    d="M0 50 C18 47 28 38 50 34 C72 30 88 40 108 35 C128 30 148 26 168 22 C182 19 196 25 220 20"
                    stroke="url(#line2Grad)"
                    strokeWidth="1"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="3 2"
                  />
                  {/* Data points */}
                  {[[50,17],[108,20],[168,6]].map(([cx,cy],i)=>(
                    <circle key={i} cx={cx} cy={cy} r="2" fill="#2563eb" />
                  ))}
                </svg>
              </div>
            </div>

            {/* Recent activity */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-2.5">
              <div className="text-[9px] text-gray-400 font-medium mb-1.5">Recent Tasks</div>
              {[
                { label: "AI Model Training",  status: "Complete", cls: "bg-emerald-100 text-emerald-700" },
                { label: "Data Pipeline",      status: "Running",  cls: "bg-blue-100 text-blue-700"     },
                { label: "API Deployment",     status: "Queued",   cls: "bg-amber-100 text-amber-700"   },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between py-1 border-b border-gray-50 last:border-0">
                  <span className="text-[9px] text-gray-600">{row.label}</span>
                  <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-semibold ${row.cls}`}>{row.status}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </motion.div>

      {/* Floating badge — AI Engine */}
      <motion.div
        className="absolute -top-5 -right-5 glass rounded-2xl px-3.5 py-2.5 shadow-xl shadow-blue-100/30"
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-gray-900 leading-tight">AI Engine v3.2</div>
            <div className="text-[9px] text-gray-400 leading-tight">98.7% accuracy</div>
          </div>
        </div>
      </motion.div>

      {/* Floating badge — Uptime */}
      <motion.div
        className="absolute -bottom-4 -left-4 glass rounded-xl px-3 py-2 shadow-lg"
        animate={{ y: [4, -4, 4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <div>
            <div className="text-[10px] font-bold text-gray-900">99.9% Uptime</div>
            <div className="text-[8px] text-gray-400">Last 12 months</div>
          </div>
        </div>
      </motion.div>

      {/* Floating badge — Users */}
      <motion.div
        className="absolute top-1/3 -left-8 glass rounded-xl px-3 py-2 shadow-lg hidden xl:block"
        animate={{ x: [-3, 3, -3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        <div className="text-[10px] font-bold text-gray-900 whitespace-nowrap">+2,400 users this week</div>
        <div className="flex -space-x-1 mt-1">
          {["from-blue-400 to-indigo-500","from-pink-400 to-rose-500","from-amber-400 to-orange-500"].map((g,i) => (
            <div key={i} className={`w-5 h-5 rounded-full bg-gradient-to-br ${g} border-2 border-white`} />
          ))}
          <div className="w-5 h-5 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center">
            <span className="text-[6px] font-bold text-gray-500">+</span>
          </div>
        </div>
      </motion.div>

    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden bg-hero pt-20 pb-16"
      aria-label="NovaTech Solutions — Premium Software Development Agency"
    >
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid pointer-events-none" aria-hidden="true" />

      {/* Radial glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.06) 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center min-h-[80vh]">

          {/* ── Left: Text ─────────────────────────────────── */}
          <div>

            {/* Live badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-7"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              <span className="text-xs font-semibold text-gray-600">
                Now accepting Q3 2025 projects
              </span>
              <span className="text-xs font-semibold text-accent flex items-center gap-1">
                3 slots left <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-[76px] font-black tracking-tight text-gray-900 leading-[1.04]"
            >
              Build the Software
              <br />
              <span className="text-gradient">Your Business</span>
              <br />
              Deserves.
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-lg"
            >
              From AI-powered automation to cloud-native applications—we engineer
              technology that drives real outcomes, not just impressive demos.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <motion.button
                onClick={() => scrollTo("contact")}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="btn-beam inline-flex items-center gap-2.5 px-7 py-4 bg-accent text-white font-semibold text-base rounded-2xl shadow-[0_8px_30px_rgba(37,99,235,0.38)] hover:bg-accent-dark hover:shadow-[0_12px_40px_rgba(37,99,235,0.5)] transition-all duration-200 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:outline-none"
                aria-label="Start your project — scroll to contact"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </motion.button>

              <motion.button
                onClick={() => scrollTo("portfolio")}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-white text-gray-800 font-semibold text-base rounded-2xl border border-gray-200 shadow-sm hover:border-gray-300 hover:shadow-md transition-all duration-200 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:outline-none"
                aria-label="View our work — scroll to portfolio"
              >
                <Play className="w-5 h-5 text-accent" aria-hidden="true" />
                View Our Work
              </motion.button>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="mt-8 flex flex-wrap items-center gap-4 text-sm text-gray-400"
            >
              {["No lock-in contracts", "14-day satisfaction guarantee", "NDA on request"].map((t, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                  {t}
                </span>
              ))}
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 pt-8 border-t border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-6"
              role="list"
              aria-label="Key statistics"
            >
              {stats.map((stat) => (
                <div key={stat.label} role="listitem">
                  <div
                    className="text-2xl sm:text-3xl font-black text-gray-900"
                    aria-label={`${stat.value}${stat.suffix} ${stat.label}`}
                  >
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      prefix={stat.prefix}
                    />
                  </div>
                  <div className="text-xs font-semibold text-gray-600 mt-0.5">{stat.label}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{stat.description}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: Illustration ─────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <DashboardIllustration />
          </motion.div>

        </div>

        {/* ── Trusted By ────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-7">
            Trusted by teams at leading companies
          </p>
          <div
            className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4"
            role="list"
            aria-label="Trusted companies"
          >
            {trustedBrands.map((brand, i) => (
              <motion.span
                key={brand}
                role="listitem"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.65 + i * 0.05 }}
                className="text-lg font-black text-gray-200 hover:text-gray-400 transition-colors duration-200 cursor-default tracking-tight select-none"
                aria-label={brand}
              >
                {brand}
              </motion.span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
