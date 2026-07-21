"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { SectionBadge } from "./Badge";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  titleGradient?: string; // the portion to render in gradient
  description?: string;
  centered?: boolean;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  isInView?: boolean;
}

export function SectionHeader({
  badge,
  title,
  titleGradient,
  description,
  centered = true,
  className,
  titleClassName,
  descriptionClassName,
  isInView = true,
}: SectionHeaderProps) {
  // Split title if gradient portion specified
  const renderTitle = () => {
    if (!titleGradient) {
      return (
        <h2 className={cn(
          "text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 leading-[1.08]",
          titleClassName
        )}>
          {title}
        </h2>
      );
    }

    const idx = title.indexOf(titleGradient);
    if (idx === -1) {
      return (
        <h2 className={cn(
          "text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 leading-[1.08]",
          titleClassName
        )}>
          {title}
        </h2>
      );
    }

    const before = title.slice(0, idx);
    const after  = title.slice(idx + titleGradient.length);

    return (
      <h2 className={cn(
        "text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 leading-[1.08]",
        titleClassName
      )}>
        {before}
        <span className="text-gradient">{titleGradient}</span>
        {after}
      </h2>
    );
  };

  return (
    <div className={cn(
      "mb-16",
      centered && "text-center flex flex-col items-center",
      className
    )}>
      {badge && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5"
        >
          <SectionBadge>{badge}</SectionBadge>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        {renderTitle()}
      </motion.div>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "mt-5 text-lg text-gray-500 leading-relaxed",
            centered ? "max-w-2xl" : "max-w-2xl",
            descriptionClassName
          )}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
