"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { EASE } from "@/lib/motion";
import { useIntroDone } from "@/lib/intro";

type FadeUpProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** "load" animates on mount, "view" when scrolled into view. */
  trigger?: "load" | "view";
  as?: "div" | "li" | "section" | "p";
};

export function FadeUp({ children, className, delay = 0, trigger = "view", as = "div" }: FadeUpProps) {
  const reduce = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const introDone = useIntroDone();
  const show = introDone && (trigger === "load" || inView);
  const Tag = motion[as];

  return (
    <Tag
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={reduce || show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}
