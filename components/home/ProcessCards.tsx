"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { DrawLine } from "@/components/motion/DrawLine";
import { processSteps, type ProcessStep } from "@/content/process";
import { useMediaQuery } from "@/lib/useMediaQuery";

function Card({ step, tilt, full }: { step: ProcessStep; tilt: number; full: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  // Scroll-linked: the card flies up from below, over-rotated, and settles into its tilt.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.55"] });
  const y = useTransform(scrollYProgress, [0, 1], [full ? 220 : 120, 0]);
  const x = useTransform(scrollYProgress, [0, 1], [full ? Math.sign(tilt) * 90 : 0, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [tilt * 4, tilt]);
  const opacity = useTransform(scrollYProgress, [0, 0.35], [0, 1]);

  return (
    <motion.li
      ref={ref}
      className={`group w-full ${full ? "max-w-[480px]" : ""}`}
      style={reduce ? { rotate: tilt } : { y, x, rotate, opacity }}
    >
      {/* Inner card straightens and lifts on hover (counter-rotates the outer tilt) */}
      <div
        className="bg-white p-6 transition-transform duration-500 ease-brand md:p-7 motion-reduce:transition-none group-hover:[transform:rotate(var(--untilt))_translateY(-4px)]"
        style={{ ["--untilt" as string]: `${-tilt}deg` }}
      >
        <div className="flex items-baseline justify-between gap-4 border-b border-green-900 pb-3">
          <h3 className="display text-[28px] leading-[1.1] md:text-[34px]">{step.title}</h3>
          <span className="display text-[28px] leading-none text-sage-700 md:text-[34px]">{step.number}</span>
        </div>
        <p className="mt-4 text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.08em]">{step.text}</p>
      </div>
    </motion.li>
  );
}

/** Tilted white step cards over a centre line (OCI "Here at every step"). */
export function ProcessCards({ compact = false }: { compact?: boolean }) {
  const wide = useMediaQuery("(min-width: 1024px)");
  const full = wide && !compact;

  return (
    <div className="relative">
      {full && <DrawLine dir="y" duration={2.4} className="absolute inset-y-0 left-1/2 -translate-x-1/2 bg-green-900" />}
      <ol className={`relative flex flex-col ${full ? "items-center gap-14 py-10" : "gap-6"}`}>
        {processSteps.map((step) => (
          <Card key={step.number} step={step} full={full} tilt={full ? step.tilt : Math.sign(step.tilt) * 1.5} />
        ))}
      </ol>
    </div>
  );
}
