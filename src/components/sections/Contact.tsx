"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EASE_BEZIER } from "@/lib/utils";

// Custom SVG social icons
const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);
const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);

// ─── Form Types ───────────────────────────────────────────────

interface FormData {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

const SERVICE_OPTIONS = [
  "AI Development",
  "Web Development",
  "Mobile Apps",
  "Cloud Solutions",
  "UI/UX Design",
  "Automation",
  "Not sure yet",
];

const BUDGET_OPTIONS = [
  "$5K – $15K",
  "$15K – $50K",
  "$50K – $150K",
  "$150K+",
  "Ongoing retainer",
];

// ─── Map Placeholder ──────────────────────────────────────────

function MapPlaceholder() {
  return (
    <div
      className="relative w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 min-h-[280px]"
      aria-label="NovaTech Solutions office location — 548 Market St, San Francisco, CA"
      role="img"
    >
      {/* Decorative map grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(37,99,235,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      {/* "Roads" */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {[1,2,3].map(i => (
          <div key={`h${i}`}
            className="absolute left-0 right-0 h-px bg-blue-200/50"
            style={{ top: `${25 * i}%` }}
          />
        ))}
        {[1,2,3,4].map(i => (
          <div key={`v${i}`}
            className="absolute top-0 bottom-0 w-px bg-blue-200/50"
            style={{ left: `${20 * i}%` }}
          />
        ))}
        <div className="absolute top-[40%] left-[15%] right-[10%] h-2 bg-blue-200/40 rounded-full" />
        <div className="absolute top-[60%] left-[20%] right-[25%] h-1.5 bg-blue-200/30 rounded-full" />
      </div>

      {/* Pin */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <div className="w-10 h-10 rounded-full bg-accent shadow-[0_8px_24px_rgba(37,99,235,0.4)] flex items-center justify-center border-2 border-white">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <div className="w-2 h-2 rounded-full bg-accent/30 mt-1 blur-sm" />
        </motion.div>
      </div>

      {/* Info card overlay */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="glass rounded-xl p-3 shadow-sm">
          <div className="text-sm font-bold text-gray-900 mb-0.5">NovaTech Solutions HQ</div>
          <div className="text-xs text-gray-500">548 Market St, San Francisco, CA 94104</div>
          <div className="flex items-center gap-1.5 mt-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-600 font-semibold">Open · Mon–Fri 9am–6pm PST</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [form, setForm] = useState<FormData>({
    name: "", email: "", company: "", service: "", budget: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulated delay
    await new Promise((res) => setTimeout(res, 1400));
    setSubmitting(false);
    setSubmitted(true);
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
  };
  const itemVariants = {
    hidden:  { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_BEZIER } },
  };

  return (
    <section
      id="contact"
      className="section-py bg-section-alt relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <div className="absolute inset-0 bg-dot opacity-30 pointer-events-none" aria-hidden="true" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl" ref={ref}>

        <SectionHeader
          badge="Contact"
          title="Let's build something"
          titleGradient="remarkable"
          description="Tell us about your project and we'll come back to you with a proposal within 48 hours. No commitments, no sales pressure."
          isInView={isInView}
        />

        <div className="grid lg:grid-cols-5 gap-10">

          {/* ── Form ─────────────────────────────────────────── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl border border-gray-100 p-10 shadow-sm text-center h-full flex flex-col items-center justify-center min-h-[400px]"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-5">
                  <CheckCircle className="w-8 h-8 text-emerald-500" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Message Received!</h3>
                <p className="text-gray-500 max-w-sm">
                  Thanks for reaching out. We review every submission personally and will get
                  back to you within 1–2 business days.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name:"",email:"",company:"",service:"",budget:"",message:""}); }}
                  className="mt-7 text-sm font-semibold text-accent hover:underline focus-visible:outline-none"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm space-y-5"
                aria-label="Contact form"
                noValidate
              >
                {/* Name + Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <motion.div variants={itemVariants}>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Full Name <span aria-hidden="true" className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Alex Johnson"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent focus:bg-white transition-all"
                      aria-required="true"
                    />
                  </motion.div>
                  <motion.div variants={itemVariants}>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Work Email <span aria-hidden="true" className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent focus:bg-white transition-all"
                      aria-required="true"
                    />
                  </motion.div>
                </div>

                {/* Company */}
                <motion.div variants={itemVariants}>
                  <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Acme Corp"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent focus:bg-white transition-all"
                  />
                </motion.div>

                {/* Service + Budget */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <motion.div variants={itemVariants}>
                    <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Service Needed
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent focus:bg-white transition-all appearance-none cursor-pointer"
                    >
                      <option value="">Select a service</option>
                      {SERVICE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </motion.div>
                  <motion.div variants={itemVariants}>
                    <label htmlFor="budget" className="block text-sm font-semibold text-gray-700 mb-1.5">
                      Approximate Budget
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent focus:bg-white transition-all appearance-none cursor-pointer"
                    >
                      <option value="">Select a range</option>
                      {BUDGET_OPTIONS.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </motion.div>
                </div>

                {/* Message */}
                <motion.div variants={itemVariants}>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Project Brief <span aria-hidden="true" className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your project, goals, timeline, and any technical constraints or must-haves..."
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent focus:bg-white transition-all resize-none"
                    aria-required="true"
                  />
                </motion.div>

                {/* Submit */}
                <motion.div variants={itemVariants}>
                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={!submitting ? { scale: 1.02, y: -1 } : {}}
                    whileTap={!submitting ? { scale: 0.98 } : {}}
                    className="btn-beam w-full py-4 bg-accent text-white font-semibold rounded-2xl shadow-[0_8px_30px_rgba(37,99,235,0.35)] hover:bg-accent-dark hover:shadow-[0_12px_40px_rgba(37,99,235,0.45)] transition-all duration-200 flex items-center justify-center gap-2.5 disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    aria-label="Submit your project inquiry"
                  >
                    {submitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        Send Project Brief
                      </>
                    )}
                  </motion.button>
                  <p className="text-xs text-gray-400 text-center mt-3">
                    We respond to every inquiry personally within 48 hours.
                  </p>
                </motion.div>
              </form>
            )}
          </motion.div>

          {/* ── Sidebar ──────────────────────────────────────── */}
          <div className="lg:col-span-2 space-y-5">

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="h-56"
            >
              <MapPlaceholder />
            </motion.div>

            {/* Contact details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-4"
            >
              {[
                { icon: Mail,  label: "Email us",    value: "hello@novatech.solutions",  href: "mailto:hello@novatech.solutions" },
                { icon: Phone, label: "Call us",     value: "+1 (415) 555-2025",          href: "tel:+14155552025" },
                { icon: MapPin,label: "Visit us",    value: "548 Market St, SF CA 94104", href: "#" },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-start gap-3 group focus-visible:outline-none"
                  aria-label={`${label}: ${value}`}
                >
                  <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:shadow-md transition-all duration-200" aria-hidden="true">
                    <Icon className="w-4 h-4 text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{label}</div>
                    <div className="text-sm font-semibold text-gray-900 group-hover:text-accent transition-colors">{value}</div>
                  </div>
                </a>
              ))}
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
            >
              <p className="text-sm font-semibold text-gray-500 mb-3">Follow our work</p>
              <div className="flex gap-3">
                {[
                  { icon: TwitterIcon,  label: "Twitter", href: "#" },
                  { icon: LinkedinIcon, label: "LinkedIn", href: "#" },
                  { icon: GithubIcon,   label: "GitHub",   href: "#" },
                ].map(({ icon: Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    aria-label={`NovaTech Solutions on ${label}`}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center text-gray-500 hover:text-accent hover:border-accent/30 hover:bg-blue-50 transition-all duration-200"
                    rel="noopener noreferrer"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
