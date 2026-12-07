"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LuArrowRight, LuMinus, LuPlus } from "react-icons/lu";
import { MaskedLines } from "@/components/motion/MaskedLines";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { DrawLine } from "@/components/motion/DrawLine";
import { RollText } from "@/components/ui/RollText";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { services, servicesCopy } from "@/content/services";
import { EASE } from "@/lib/motion";

export function ServicesOnHomePage() {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section id="services" className="scroll-mt-24 bg-sand-200" aria-labelledby="services-heading">
      <div className="frame grid pb-4 pt-20 lg:grid-cols-2 lg:pt-28">
        {/* Left */}
        <div className="relative flex flex-col pb-10 lg:pb-0 lg:pr-8">
          <DrawLine dir="y" duration={1.8} className="absolute inset-y-0 right-0 hidden bg-green-900 lg:block" />
          <ScrambleText className="eyebrow" text={servicesCopy.eyebrow} />
          <MaskedLines
            id="services-heading"
            className="display-giant mt-6"
            lines={[
              { text: servicesCopy.headingLines[0] },
              { text: servicesCopy.headingLines[1], className: "text-sage-700" },
            ]}
          />
          <PhotoPlaceholder
            tone="sand"
            label={servicesCopy.photoLabel}
            className="mt-12 h-[260px] w-full max-w-[420px] lg:mt-auto lg:h-[340px]"
          />
        </div>

        {/* Right: accordion pushed to the bottom */}
        <div className="flex flex-col justify-end lg:pl-6">
          <ul>
            {services.map((s, i) => {
              const isOpen = open === i;
              const panelId = `service-panel-${s.slug}`;
              const buttonId = `service-button-${s.slug}`;
              return (
                <li key={s.slug} className="relative">
                  <DrawLine className="absolute inset-x-0 top-0 bg-green-900" delay={0.15 * i} />
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="group flex min-h-[72px] w-full items-center gap-4 py-5 text-left"
                    >
                      <span className="w-6 shrink-0 text-[11px] font-semibold tracking-[0.08em] text-sage-700">{s.number}</span>
                      <span className="display flex-1 text-[clamp(30px,3vw,44px)] leading-[1.1]">{s.title}</span>
                      <span
                        aria-hidden
                        className="flex h-10 w-10 shrink-0 items-center justify-center transition-transform duration-300 ease-brand group-hover:rotate-90"
                      >
                        {isOpen ? <LuMinus size={22} strokeWidth={1.5} /> : <LuPlus size={22} strokeWidth={1.5} />}
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0, height: 0, transition: { duration: 0 } } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 pb-8 pl-10 md:grid-cols-2">
                          <div>
                            <p className="max-w-[340px] text-[17px] leading-[1.55]">{s.short}</p>
                            <Link
                              href={`/services/${s.slug}`}
                              className="mt-5 inline-flex min-h-11 items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.16em]"
                            >
                              <span aria-hidden>[</span>
                              <span className="link-underline">{servicesCopy.learnMore}</span>
                              <LuArrowRight size={14} strokeWidth={1.5} aria-hidden />
                              <span aria-hidden>]</span>
                              <span className="sr-only"> about {s.title}</span>
                            </Link>
                          </div>
                          <ul className="self-start">
                            {s.items.map((item) => (
                              <li key={item.title} className="flex items-center gap-3 border-b border-sage-300 py-2.5 text-[14px]">
                                <LuArrowRight size={14} strokeWidth={1.5} aria-hidden className="shrink-0 text-sage-700" />
                                {item.title}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
          <Link
            href="/services"
            className="on-green roll-host group relative mt-2 flex min-h-[60px] items-center justify-center gap-3 overflow-hidden rounded bg-green-900 p-[22px] text-[12px] font-semibold uppercase tracking-[0.16em] text-sand-100"
          >
            <span
              aria-hidden
              className="absolute inset-0 origin-bottom scale-y-0 bg-green-800 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100"
            />
            <span className="relative flex items-center gap-3">
              <RollText>{servicesCopy.viewAll}</RollText>
              <LuArrowRight size={16} strokeWidth={1.5} aria-hidden className="transition-transform duration-500 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
