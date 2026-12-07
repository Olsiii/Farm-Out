"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { EASE } from "@/lib/motion";
import { useIntroDone } from "@/lib/intro";

type Props = {
  text: string;
  className?: string;
  as?: "p" | "h2" | "h3" | "span";
  trigger?: "load" | "view";
  delay?: number;
};

/** Paragraph reveal: each word rises out of its own mask in a fast stagger, reading like line-by-line. */
export function RevealText({ text, className, as = "p", trigger = "view", delay = 0 }: Props) {
  const reduce = useReducedMotion();
  const introDone = useIntroDone();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const show = introDone && (trigger === "load" || inView);
  const Tag = as;
  const words = text.split(" ");

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <span key={i} className="-mb-[0.2em] inline-block overflow-hidden pb-[0.2em] align-top">
            <motion.span
              className="inline-block"
              initial={reduce ? false : { y: "110%" }}
              animate={reduce || show ? { y: "0%" } : { y: "110%" }}
              transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.012 }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
