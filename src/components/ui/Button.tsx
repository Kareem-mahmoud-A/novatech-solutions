"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "danger";
  size?: "sm" | "md" | "lg" | "xl";
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  asChild?: boolean;
}

// ─── Variants ─────────────────────────────────────────────────

const variantClasses: Record<string, string> = {
  primary:
    "bg-accent text-white shadow-[0_4px_24px_rgba(37,99,235,0.35)] hover:bg-accent-dark hover:shadow-[0_8px_32px_rgba(37,99,235,0.45)] active:shadow-[0_2px_12px_rgba(37,99,235,0.3)]",
  secondary:
    "bg-secondary text-white shadow-[0_4px_24px_rgba(99,102,241,0.3)] hover:opacity-90 active:opacity-100",
  ghost:
    "bg-transparent text-gray-700 hover:bg-gray-100 active:bg-gray-200",
  outline:
    "bg-white border border-gray-200 text-gray-800 hover:border-accent hover:text-accent hover:bg-blue-50/50 shadow-sm",
  danger:
    "bg-red-600 text-white hover:bg-red-700 shadow-[0_4px_14px_rgba(220,38,38,0.3)]",
};

const sizeClasses: Record<string, string> = {
  sm:  "px-4 py-2 text-sm rounded-lg gap-1.5",
  md:  "px-5 py-2.5 text-sm rounded-xl gap-2",
  lg:  "px-7 py-3.5 text-base rounded-xl gap-2.5",
  xl:  "px-8 py-4 text-lg rounded-2xl gap-3",
};

// ─── Component ────────────────────────────────────────────────

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      icon,
      iconPosition = "right",
      className,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <motion.button
        ref={ref}
        whileHover={!isDisabled ? { scale: 1.02, y: -1 } : {}}
        whileTap={!isDisabled ? { scale: 0.97 } : {}}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={cn(
          "btn-beam inline-flex items-center justify-center font-semibold",
          "transition-all duration-200 cursor-pointer select-none",
          "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
          "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        disabled={isDisabled}
        {...(props as React.ComponentPropsWithoutRef<typeof motion.button>)}
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            <span>Loading…</span>
          </>
        ) : (
          <>
            {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
            {children && <span>{children}</span>}
            {icon && iconPosition === "right" && <span className="shrink-0">{icon}</span>}
          </>
        )}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

// ─── Link variant (renders as <a>) ───────────────────────────

interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg" | "xl";
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export function LinkButton({
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <motion.a
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn(
        "btn-beam inline-flex items-center justify-center font-semibold",
        "transition-all duration-200 cursor-pointer select-none no-underline",
        "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...(props as React.ComponentPropsWithoutRef<typeof motion.a>)}
    >
      {icon && iconPosition === "left" && <span className="shrink-0">{icon}</span>}
      {children && <span>{children}</span>}
      {icon && iconPosition === "right" && <span className="shrink-0">{icon}</span>}
    </motion.a>
  );
}
