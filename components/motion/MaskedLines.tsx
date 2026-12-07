"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { EASE } from "@/lib/motion";
import { useIntroDone } from "@/lib/intro";

type Line = { text: string; className?: string };

type MaskedLinesProps = {
  lines: Line[];
  as?: "h1" | "h2" | "p";
  className?: string;
  /** "load" animates once the intro has finished, "view" when scrolled into view. */
  trigger?: "load" | "view";
  delay?: number;
  id?: string;
};

const CHAR_STAGGER = 0.028;

/**
 * OCI-style giant headline: every word sits in its own mask and each letter
 * rises out of it in a quick left-to-right ripple, fading from pale to full.
 */
export function MaskedLines({ lines, as = "h2", className, trigger = "view", delay = 0, id }: MaskedLinesProps) {
  const reduce = useReducedMotion();
  const introDone = useIntroDone();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });
  const Tag = as;
  const show = introDone && (trigger === "load" || inView);

  let charIndex = 0;

  return (
    <Tag ref={ref} className={className} id={id} aria-label={lines.map((l) => l.text).join(" ")}>
      {lines.map((line, li) => (
        <span key={li} aria-hidden className={`block ${line.className ?? ""}`}>
          {line.text.split(" ").map((word, wi, words) => (
            <Fragment key={wi}>
            <span className="inline-block whitespace-nowrap">
              <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-top">
                {Array.from(word).map((ch, ci) => {
                  const i = charIndex++;
                  return (
                    <motion.span
                      key={ci}
                      className="inline-block will-change-transform"
                      initial={reduce ? false : { y: "115%", opacity: 0.15 }}
                      animate={reduce || show ? { y: "0%", opacity: 1 } : { y: "115%", opacity: 0.15 }}
                      transition={{
                        y: { duration: 1, ease: EASE, delay: delay + li * 0.1 + i * CHAR_STAGGER },
                        opacity: { duration: 1.4, ease: "linear", delay: delay + li * 0.1 + i * CHAR_STAGGER },
                      }}
                    >
                      {ch}
                    </motion.span>
                  );
                })}
              </span>
            </span>
            {wi < words.length - 1 && " "}
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}
