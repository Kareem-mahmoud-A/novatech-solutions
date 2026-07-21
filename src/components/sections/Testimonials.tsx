"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EASE_BEZIER } from "@/lib/utils";

// ─── Star Rating ──────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200"}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

// ─── Testimonial Card ─────────────────────────────────────────

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
  return (
    <div
      className="h-full flex flex-col"
      role="article"
      aria-label={`Testimonial from ${testimonial.name}, ${testimonial.title} at ${testimonial.company}`}
    >
      {/* Quote icon */}
      <div className="mb-5">
        <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center">
          <Quote className="w-5 h-5 text-accent" aria-hidden="true" />
        </div>
      </div>

      {/* Star rating */}
      <div className="mb-4">
        <StarRating rating={testimonial.rating} />
      </div>

      {/* Quote text */}
      <blockquote className="flex-1 text-gray-700 text-base leading-relaxed mb-6 italic">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
        {/* Avatar */}
        <div
          className={`w-11 h-11 rounded-full bg-gradient-to-br ${testimonial.avatarGradient} flex items-center justify-center shadow-md shrink-0`}
          aria-hidden="true"
        >
          <span className="text-sm font-black text-white">{testimonial.initials}</span>
        </div>
        <div>
          <div className="font-bold text-gray-900 text-sm">{testimonial.name}</div>
          <div className="text-xs text-gray-500">{testimonial.title}</div>
          <div className="text-xs text-accent font-semibold">{testimonial.company}</div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  // For display, show 3 at a time on desktop
  const pageSize = 3;
  const pageCount = Math.ceil(testimonials.length / pageSize);
  const startIdx = currentIndex * pageSize;
  const visible  = testimonials.slice(startIdx, startIdx + pageSize);

  const prev = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const next = () => setCurrentIndex((i) => Math.min(pageCount - 1, i + 1));

  const containerVariants = {
    hidden:  {},
    visible: { transition: { staggerChildren: 0.1 } },
  };
  const cardVariants = {
    hidden:  { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_BEZIER } },
  };

  return (
    <section
      id="testimonials"
      className="section-py bg-section-alt relative overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="absolute inset-0 bg-dot opacity-30 pointer-events-none" aria-hidden="true" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl" ref={ref}>

        <SectionHeader
          badge="Testimonials"
          title="Don't take our word"
          titleGradient="for it"
          description="We let our clients speak for the quality of our work. These are real quotes from real decision-makers—not marketing copy we wrote for them."
          isInView={isInView}
        />

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -16, transition: { duration: 0.3 } }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            role="list"
            aria-label="Client testimonials"
          >
            {visible.map((t) => (
              <motion.div
                key={t.id}
                variants={cardVariants}
                role="listitem"
                className="bg-white rounded-2xl border border-gray-100 p-7 shadow-sm hover:shadow-lg hover:border-gray-200 transition-all duration-300"
              >
                <TestimonialCard testimonial={t} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          <motion.button
            onClick={prev}
            disabled={currentIndex === 0}
            whileHover={currentIndex > 0 ? { scale: 1.08 } : {}}
            whileTap={currentIndex > 0 ? { scale: 0.95 } : {}}
            className="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:border-accent hover:text-accent transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </motion.button>

          {/* Dots */}
          <div className="flex gap-2" role="tablist" aria-label="Testimonial pages">
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === currentIndex}
                aria-label={`Page ${i + 1} of testimonials`}
                onClick={() => setCurrentIndex(i)}
                className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full"
              >
                <motion.div
                  animate={{
                    width: i === currentIndex ? 24 : 8,
                    background: i === currentIndex ? "#2563eb" : "#d1d5db",
                  }}
                  className="h-2 rounded-full"
                  transition={{ duration: 0.3 }}
                />
              </button>
            ))}
          </div>

          <motion.button
            onClick={next}
            disabled={currentIndex === pageCount - 1}
            whileHover={currentIndex < pageCount - 1 ? { scale: 1.08 } : {}}
            whileTap={currentIndex < pageCount - 1 ? { scale: 0.95 } : {}}
            className="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:border-accent hover:text-accent transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Next testimonials"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}
