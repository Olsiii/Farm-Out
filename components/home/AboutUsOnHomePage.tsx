"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { FadeUp } from "@/components/motion/FadeUp";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { DrawLine } from "@/components/motion/DrawLine";
import { aboutCopy } from "@/content/home";

const SAGE_300 = "#A3AFA2";
const GREEN_900 = "#122423";
const SAGE_700 = "#5E6C5D";

type WordToken = { word: string; final: string };

const tokens: WordToken[] = [
  ...aboutCopy.lead.split(" ").map((word) => ({ word, final: GREEN_900 })),
  ...aboutCopy.rest.split(" ").map((word) => ({ word, final: SAGE_700 })),
];

function Word({ token, progress, range }: { token: WordToken; progress: MotionValue<number>; range: [number, number] }) {
  const color = useTransform(progress, range, [SAGE_300, token.final]);
  return <motion.span style={{ color }}>{token.word} </motion.span>;
}

export function AboutUsOnHomePage() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const n = tokens.length;

  return (
    <section className="frame section-y bg-sand-100" aria-labelledby="about-heading">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-4">
        <ScrambleText as="h2" id="about-heading" className="eyebrow lg:col-span-2" text={aboutCopy.eyebrow} />
        <p
          ref={ref}
          className="text-[clamp(28px,3.4vw,48px)] font-normal leading-[1.22] tracking-[-0.01em] lg:col-span-10"
        >
          {reduce ? (
            <>
              <span className="text-green-900">{aboutCopy.lead}</span>{" "}
              <span className="text-sage-700">{aboutCopy.rest}</span>
            </>
          ) : (
            tokens.map((t, i) => (
              <Word key={i} token={t} progress={scrollYProgress} range={[i / n, Math.min(1, (i + 1.5) / n)]} />
            ))
          )}
        </p>
      </div>

      <ul className="relative mt-16 grid md:mt-24 md:grid-cols-3">
        <DrawLine className="absolute inset-x-0 top-0 bg-green-900" />
        {aboutCopy.columns.map((col, i) => (
          <FadeUp
            as="li"
            key={col.title}
            delay={i * 0.08}
            className={`relative py-6 md:px-6 md:py-8 ${i > 0 ? "" : "md:pl-0"}`}
          >
            {i > 0 && (
              <>
                <DrawLine className="absolute inset-x-0 top-0 bg-sand-200 md:hidden" />
                <DrawLine dir="y" delay={0.4 + i * 0.15} className="absolute inset-y-0 left-0 hidden bg-sand-200 md:block" />
              </>
            )}
            <h3 className="display text-[26px] leading-[1.2]">{col.title}</h3>
            <p className="mt-3 max-w-[380px] text-[15px] leading-[1.6] text-sage-700">{col.text}</p>
          </FadeUp>
        ))}
      </ul>
    </section>
  );
}
