"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useIntroDone } from "@/lib/intro";

type Props = {
  dir?: "x" | "y";
  /** Positioning + colour classes, e.g. "absolute inset-x-0 top-0 bg-green-900". */
  className: string;
  delay?: number;
  duration?: number;
};

/** A 1px grid rule that draws itself in (OCI grid lines). */
export function DrawLine({ dir = "x", className, delay = 0, duration = 1.4 }: Props) {
  const reduce = useReducedMotion();
  const introDone = useIntroDone();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0 });
  const show = introDone && inView;
  const prop = dir === "x" ? "scaleX" : "scaleY";
  return (
    <motion.span
      ref={ref}
      aria-hidden
      className={`pointer-events-none block ${dir === "x" ? "h-px origin-left" : "w-px origin-top"} ${className}`}
      initial={reduce ? false : { [prop]: 0 }}
      animate={reduce || show ? { [prop]: 1 } : { [prop]: 0 }}
      transition={{ duration, ease: [0.65, 0, 0.35, 1], delay }}
    />
  );
}
