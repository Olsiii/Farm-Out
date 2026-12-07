"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

type Props = {
  /** bg class of the section above */
  from: string;
  /** bg class of the section below (the steps) */
  to: string;
  steps?: number;
  className?: string;
};

function Step({ progress, i, steps, to }: { progress: MotionValue<number>; i: number; steps: number; to: string }) {
  const start = (i / steps) * 0.45;
  const height = useTransform(progress, [start, start + 0.55], ["0%", "100%"]);
  return <motion.span className={`block self-end ${to} -mr-px`} style={{ height }} />;
}

/** OCI staircase: blocks of the next section's colour rise in steps as you scroll. */
export function StepTransition({ from, to, steps = 5, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 0.35"] });

  if (reduce) return <div aria-hidden className={`${to} h-0`} />;

  return (
    <div
      ref={ref}
      aria-hidden
      className={`grid h-[clamp(120px,18vw,280px)] overflow-hidden ${from} ${className}`}
      style={{ gridTemplateColumns: `repeat(${steps}, 1fr)` }}
    >
      {Array.from({ length: steps }, (_, i) => (
        <Step key={i} progress={scrollYProgress} i={i} steps={steps} to={to} />
      ))}
    </div>
  );
}
