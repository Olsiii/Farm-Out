"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Mark } from "@/components/brand/Mark";
import { useIntroDone } from "@/lib/intro";
import { EASE } from "@/lib/motion";

type Props = { top: string; bottom: string; className?: string; style?: React.CSSProperties };

/** Big background mark that eases in after the intro and drifts with scroll. */
export function ParallaxMark({ top, bottom, className, style }: Props) {
  const reduce = useReducedMotion();
  const introDone = useIntroDone();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 220]);
  const rotate = useTransform(scrollY, [0, 1000], [0, 6]);

  return (
    <motion.div
      aria-hidden
      className={className}
      style={reduce ? style : { ...style, y, rotate }}
      initial={reduce ? false : { opacity: 0, x: 80 }}
      animate={reduce || introDone ? { opacity: 1, x: 0 } : { opacity: 0, x: 80 }}
      transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
    >
      <Mark top={top} bottom={bottom} className="h-auto w-full" />
    </motion.div>
  );
}
