"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { EASE_BEZIER } from "@/lib/utils";

// Custom SVG icons for social platforms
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

// ─── Footer Data ──────────────────────────────────────────────

const footerLinks = {
  services: {
    label: "Services",
    links: [
      { label: "AI Development",   href: "#services" },
      { label: "Web Development",  href: "#services" },
      { label: "Mobile Apps",      href: "#services" },
      { label: "Cloud Solutions",  href: "#services" },
      { label: "UI/UX Design",     href: "#services" },
      { label: "Automation",       href: "#services" },
    ],
  },
  company: {
    label: "Company",
    links: [
      { label: "About Us",        href: "#about"     },
      { label: "Our Process",     href: "#process"   },
      { label: "Portfolio",       href: "#portfolio" },
      { label: "Case Studies",    href: "#case-studies" },
      { label: "Careers",         href: "#contact"   },
    ],
  },
  resources: {
    label: "Resources",
    links: [
      { label: "Blog",            href: "#" },
      { label: "Documentation",  href: "#" },
      { label: "Open Source",    href: "#" },
      { label: "Tech Stack",     href: "#technologies" },
    ],
  },
  legal: {
    label: "Legal",
    links: [
      { label: "Privacy Policy",  href: "#" },
      { label: "Terms of Service",href: "#" },
      { label: "Cookie Policy",   href: "#" },
      { label: "Security",        href: "#" },
    ],
  },
};

const socials = [
  { label: "Follow on Twitter / X",  icon: TwitterIcon,  href: "#" },
  { label: "Connect on LinkedIn",    icon: LinkedinIcon, href: "#" },
  { label: "View on GitHub",         icon: GithubIcon,   href: "#" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_BEZIER } },
};

// ─── Component ────────────────────────────────────────────────

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href: string) => {
    if (href === "#") return;
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-primary text-gray-400 relative overflow-hidden" role="contentinfo">

      {/* Decorative top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" aria-hidden="true" />

      {/* Decorative background glow */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full opacity-[0.04]"
        style={{ background: "radial-gradient(ellipse, #2563eb, transparent)" }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 pt-20 pb-16"
        >
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2 8L6 4L10 8L14 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12L6 8L10 12L14 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6"/>
                </svg>
              </div>
              <span className="text-lg font-black text-white tracking-tight">
                Nova<span className="text-gradient">Tech</span>
              </span>
            </div>

            <p className="text-sm leading-relaxed text-gray-400 max-w-xs mb-6">
              We build AI-powered software that transforms how businesses operate.
              150+ projects delivered across 30 countries.
            </p>

            {/* Contact details */}
            <ul className="space-y-3 mb-8" aria-label="Contact information">
              <li>
                <a href="mailto:hello@novatech.solutions" className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-colors group" aria-label="Email NovaTech Solutions">
                  <Mail className="w-4 h-4 text-gray-500 group-hover:text-accent transition-colors" aria-hidden="true" />
                  hello@novatech.solutions
                </a>
              </li>
              <li>
                <a href="tel:+14155552025" className="flex items-center gap-2.5 text-sm text-gray-400 hover:text-white transition-colors group" aria-label="Call NovaTech Solutions">
                  <Phone className="w-4 h-4 text-gray-500 group-hover:text-accent transition-colors" aria-hidden="true" />
                  +1 (415) 555-2025
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <MapPin className="w-4 h-4 text-gray-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span>548 Market St, San Francisco, CA 94104</span>
              </li>
            </ul>

            {/* Social links */}
            <div className="flex items-center gap-3" role="list" aria-label="Social media links">
              {socials.map(({ label, icon: Icon, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  role="listitem"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200"
                  rel="noopener noreferrer"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Link Columns */}
          {Object.values(footerLinks).map((section) => (
            <motion.div key={section.label} variants={itemVariants}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
                {section.label}
              </h3>
              <ul className="space-y-3" aria-label={`${section.label} links`}>
                {section.links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className="text-sm text-gray-400 hover:text-white transition-colors duration-150 text-left group flex items-center gap-1 focus-visible:outline-none focus-visible:underline"
                    >
                      <span className="group-hover:translate-x-0.5 transition-transform duration-150">
                        {link.label}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="border-t border-white/10 py-10"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-white font-semibold mb-1">Stay ahead of the curve</h3>
              <p className="text-sm text-gray-400">Monthly insights on AI, software architecture, and digital transformation.</p>
            </div>
            <form
              className="flex gap-2 w-full sm:w-auto"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Newsletter signup"
            >
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                placeholder="you@company.com"
                required
                className="flex-1 sm:w-64 px-4 py-2.5 bg-white/5 border border-white/15 rounded-xl text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-accent/60 focus:bg-white/8 transition-all"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-4 py-2.5 bg-accent text-white text-sm font-semibold rounded-xl hover:bg-accent-dark transition-colors duration-200 flex items-center gap-1.5 shrink-0"
              >
                Subscribe
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {year} NovaTech Solutions, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-gray-500">
            <button onClick={() => {}} className="hover:text-gray-300 transition-colors focus-visible:outline-none focus-visible:underline">
              Privacy
            </button>
            <button onClick={() => {}} className="hover:text-gray-300 transition-colors focus-visible:outline-none focus-visible:underline">
              Terms
            </button>
            <button onClick={() => {}} className="hover:text-gray-300 transition-colors focus-visible:outline-none focus-visible:underline">
              Cookies
            </button>
            <span className="flex items-center gap-1.5">
              Built with <span className="text-rose-400" aria-label="love">♥</span> in San Francisco
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
