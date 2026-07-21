"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqItems } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";

// ─── FAQ Item Component ───────────────────────────────────────

function FAQAccordionItem({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: typeof faqItems[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const answerId  = `faq-answer-${index}`;
  const triggerId = `faq-trigger-${index}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
        isOpen ? "border-accent/30 shadow-[0_4px_24px_rgba(37,99,235,0.1)] bg-white" : "border-gray-100 bg-white hover:border-gray-200"
      }`}
    >
      {/* Trigger */}
      <button
        id={triggerId}
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset rounded-2xl"
      >
        <h3 className={`font-semibold text-base leading-snug transition-colors duration-200 ${isOpen ? "text-accent" : "text-gray-900"}`}>
          {item.question}
        </h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-200 ${isOpen ? "bg-accent text-white" : "bg-gray-100 text-gray-500"}`}
          aria-hidden="true"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>

      {/* Answer */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={answerId}
            role="region"
            aria-labelledby={triggerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-0">
              <div className="w-full h-px bg-gray-100 mb-4" aria-hidden="true" />
              <p className="text-gray-500 text-sm leading-relaxed">{item.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────

export default function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Split into two columns on desktop
  const half = Math.ceil(faqItems.length / 2);
  const leftItems  = faqItems.slice(0, half);
  const rightItems = faqItems.slice(half);

  return (
    <section
      id="faq"
      className="section-py bg-white relative"
      aria-labelledby="faq-heading"
    >
      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl" ref={ref}>

        <SectionHeader
          badge="FAQ"
          title="Questions we hear"
          titleGradient="all the time"
          description="If the answer to your question isn't here, send it to hello@novatech.solutions and we'll get back to you the same business day."
          isInView={isInView}
        />

        {/* Two-column FAQ on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left column */}
          <div className="space-y-4" role="list" aria-label="Frequently asked questions — column 1">
            {leftItems.map((item, i) => (
              <div key={i} role="listitem">
                <FAQAccordionItem
                  item={item}
                  index={i}
                  isOpen={openIndex === i}
                  onToggle={() => toggle(i)}
                />
              </div>
            ))}
          </div>

          {/* Right column */}
          <div className="space-y-4" role="list" aria-label="Frequently asked questions — column 2">
            {rightItems.map((item, i) => {
              const realIndex = half + i;
              return (
                <div key={realIndex} role="listitem">
                  <FAQAccordionItem
                    item={item}
                    index={realIndex}
                    isOpen={openIndex === realIndex}
                    onToggle={() => toggle(realIndex)}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 text-center"
        >
          <div className="inline-block glass rounded-2xl px-8 py-5 shadow-sm">
            <p className="text-gray-700 font-medium mb-1">Still have questions?</p>
            <p className="text-sm text-gray-500 mb-4">
              Our team responds to every message within one business day.
            </p>
            <a
              href="mailto:hello@novatech.solutions"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors focus-visible:outline-none focus-visible:underline"
              aria-label="Email NovaTech Solutions with your question"
            >
              hello@novatech.solutions
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
