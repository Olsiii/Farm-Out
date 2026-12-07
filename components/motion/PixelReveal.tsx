"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useIntroDone } from "@/lib/intro";

type Props = {
  /** Tailwind bg class matching the ground the image sits on. */
  cover: string;
  cols?: number;
  rows?: number;
};

/** Deterministic pseudo-random 0..1 (stable between server and client). */
function rand(i: number) {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/** Blocky "dither" reveal: a grid of cells over the image drops out in random order. */
export function PixelReveal({ cover, cols = 14, rows = 8 }: Props) {
  const reduce = useReducedMotion();
  const introDone = useIntroDone();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });
  if (reduce) return null;
  const show = introDone && inView;
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 grid"
      style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}
    >
      {Array.from({ length: cols * rows }, (_, i) => (
        <motion.span
          key={i}
          className={`${cover} -m-px`}
          initial={{ opacity: 1 }}
          animate={show ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.01, delay: 0.05 + rand(i) * 0.9 + ((i % cols) / cols) * 0.35 }}
        />
      ))}
    </div>
  );
}
