"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useIntroDone } from "@/lib/intro";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789—·/[]";

type Props = {
  text: string;
  className?: string;
  as?: "p" | "span" | "h2" | "li" | "div";
  id?: string;
  delay?: number;
};

/** OCI-style label decode: random glyphs resolve left to right into the real text. */
export function ScrambleText({ text, className, as = "p", id, delay = 0 }: Props) {
  const reduce = useReducedMotion();
  const introDone = useIntroDone();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const [display, setDisplay] = useState(text);
  const [started, setStarted] = useState(false);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (reduce || !introDone || !inView) return;
    const chars = Array.from(text);
    let start = 0;
    const kick = window.setTimeout(() => {
      setStarted(true);
      start = performance.now();
      const tick = (now: number) => {
        const t = now - start;
        let finished = true;
        const out = chars.map((ch, i) => {
          if (ch === " ") return " ";
          const resolveAt = 120 + i * 28;
          if (t >= resolveAt) return ch;
          finished = false;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        });
        setDisplay(out.join(""));
        if (!finished) raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    }, delay * 1000);
    return () => {
      window.clearTimeout(kick);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [reduce, introDone, inView, text, delay]);

  const Tag = as;
  return (
    <Tag ref={ref} id={id} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden style={{ opacity: reduce || started ? 1 : 0, transition: "opacity 150ms" }}>
        {display}
      </span>
    </Tag>
  );
}
