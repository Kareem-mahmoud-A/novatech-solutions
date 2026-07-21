"use client";

import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "blue" | "indigo" | "green" | "amber" | "red" | "outline";
  size?: "sm" | "md";
  dot?: boolean;
  className?: string;
}

const variantClasses: Record<string, string> = {
  default: "bg-gray-100 text-gray-700",
  blue:    "bg-blue-100 text-blue-700",
  indigo:  "bg-indigo-100 text-indigo-700",
  green:   "bg-emerald-100 text-emerald-700",
  amber:   "bg-amber-100 text-amber-700",
  red:     "bg-red-100 text-red-700",
  outline: "bg-white border border-gray-200 text-gray-600",
};

const dotColors: Record<string, string> = {
  default: "bg-gray-500",
  blue:    "bg-blue-500",
  indigo:  "bg-indigo-500",
  green:   "bg-emerald-500",
  amber:   "bg-amber-500",
  red:     "bg-red-500",
  outline: "bg-gray-400",
};

const sizeClasses: Record<string, string> = {
  sm: "px-2.5 py-0.5 text-xs",
  md: "px-3 py-1 text-xs",
};

export function Badge({
  children,
  variant = "default",
  size = "md",
  dot = false,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-semibold tracking-wide",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {dot && (
        <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", dotColors[variant])} />
      )}
      {children}
    </span>
  );
}

// ─── Section Badge (used above section titles) ────────────────

interface SectionBadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionBadge({ children, className }: SectionBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 glass rounded-full px-4 py-1.5",
        "text-xs font-semibold uppercase tracking-widest text-accent",
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}
