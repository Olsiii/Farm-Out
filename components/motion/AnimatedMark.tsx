"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { EASE } from "@/lib/motion";

const TOP =
  "M 0.97 51.79 C 0.08 28.57 9.01 3.57 32.22 0.36 L 76.87 0 C 71.51 12.5 62.58 22.32 44.72 24.11 C 25.08 25.89 10.79 31.25 0.97 51.79 Z";
const BOTTOM =
  "M 0.08 100 C -0.63 71.43 2.94 39.64 29.54 35 L 69.72 34.29 C 66.15 50 57.22 59.82 35.79 61.61 C 22.4 62.86 18.83 71.43 17.94 82.14 C 17.4 90.18 10.79 96.43 0.08 100 Z";

type Props = {
  top: string;
  bottom: string;
  className?: string;
  style?: React.CSSProperties;
  /** Start immediately instead of on scroll into view. */
  play?: boolean;
  delay?: number;
};

/** The mark with its two leaves sliding in one after the other. */
export function AnimatedMark({ top, bottom, className, style, play, delay = 0 }: Props) {
  const reduce = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const show = reduce || (play ?? inView);
  const leaf = (i: number) => ({
    initial: reduce ? false : { x: -24, y: 40, opacity: 0 },
    animate: show ? { x: 0, y: 0, opacity: 1 } : undefined,
    transition: { duration: 1.1, ease: EASE, delay: delay + i * 0.14 },
  });
  return (
    <svg ref={ref} viewBox="-0.7 0 77.6 100" className={className} style={{ overflow: "visible", ...style }} aria-hidden focusable="false">
      <motion.path fill={top} d={TOP} {...leaf(0)} />
      <motion.path fill={bottom} d={BOTTOM} {...leaf(1)} />
    </svg>
  );
}
