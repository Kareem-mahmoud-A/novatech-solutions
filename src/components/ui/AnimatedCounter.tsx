"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";
import { easeOutCubic } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  decimals?: number;
}

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  duration = 2.2,
  className,
  decimals = 0,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!isInView || hasStarted.current) return;
    hasStarted.current = true;

    const totalFrames = Math.round(duration * 60);
    let frame = 0;

    const ticker = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const eased = easeOutCubic(progress);
      const current = eased * value;
      setCount(parseFloat(current.toFixed(decimals)));
      if (frame >= totalFrames) {
        setCount(value);
        clearInterval(ticker);
      }
    }, 1000 / 60);

    return () => clearInterval(ticker);
  }, [isInView, value, duration, decimals]);

  const formatted =
    decimals > 0
      ? count.toFixed(decimals)
      : Math.round(count).toLocaleString();

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
