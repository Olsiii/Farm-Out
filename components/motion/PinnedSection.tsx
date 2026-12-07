"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Pins its content once its bottom reaches the viewport bottom, so the next
 * section slides up over it (OCI hero). The pinned content eases back and
 * fades slightly as it gets covered.
 */
export function PinnedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [top, setTop] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["end end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setTop(Math.min(0, window.innerHeight - el.offsetHeight));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <div ref={ref} className={`sticky z-0 ${className}`} style={{ top }}>
      <motion.div style={{ scale, opacity, transformOrigin: "50% 100%" }}>{children}</motion.div>
    </div>
  );
}

/** Wraps everything after a PinnedSection so it scrolls over it. */
export function OverPinned({ children, className = "bg-sand-100" }: { children: React.ReactNode; className?: string }) {
  return <div className={`relative z-10 ${className}`}>{children}</div>;
}
