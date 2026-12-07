import type { Metadata } from "next";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { MaskedLines } from "@/components/motion/MaskedLines";
import { FadeUp } from "@/components/motion/FadeUp";
import { SplitCta } from "@/components/home/SplitCta";
import { services, servicesCopy } from "@/content/services";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { DrawLine } from "@/components/motion/DrawLine";
import { RevealText } from "@/components/motion/RevealText";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Customer support, technical helpdesk and sales support teams in Prishtina, working in English and German inside your own tools.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="frame pb-20 pt-[100px] md:pt-[140px] lg:pb-28" aria-labelledby="services-page-heading">
        <div className="relative pt-8">
          <DrawLine className="absolute inset-x-0 top-0 bg-green-900" duration={1.6} />
          <ScrambleText className="eyebrow" text={servicesCopy.pageEyebrow} />
          <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-end">
            <MaskedLines
              as="h1"
              id="services-page-heading"
              trigger="load"
              className="display-giant lg:col-span-7"
              lines={[
                { text: servicesCopy.headingLines[0] },
                { text: servicesCopy.headingLines[1], className: "text-sage-700" },
              ]}
            />
            <RevealText
              trigger="load"
              delay={0.6}
              text={servicesCopy.pageIntro}
              className="max-w-[460px] text-[18px] leading-[1.6] text-sage-700 lg:col-span-5"
            />
          </div>
        </div>

        <ul className="mt-16 lg:mt-24">
          {services.map((s, i) => (
            <FadeUp as="li" key={s.slug} delay={i * 0.06} className="relative last:border-b last:border-green-900">
              <DrawLine className="absolute inset-x-0 top-0 bg-green-900" delay={i * 0.12} />
              <Link
                href={`/services/${s.slug}`}
                className="group grid min-h-24 items-center gap-4 py-8 md:grid-cols-[48px_minmax(0,5fr)_minmax(0,6fr)_48px] md:gap-8 lg:py-10"
              >
                <span className="text-[11px] font-semibold tracking-[0.08em] text-sage-700">{s.number}</span>
                <span className="display text-[clamp(36px,4.4vw,64px)] leading-[1.05]">{s.title}</span>
                <span className="max-w-[520px] text-[16px] leading-[1.6] text-sage-700">{s.short}</span>
                <span
                  aria-hidden
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-green-900 transition-transform duration-300 ease-brand group-hover:translate-x-1"
                >
                  <LuArrowRight size={20} strokeWidth={1.5} />
                </span>
              </Link>
            </FadeUp>
          ))}
        </ul>
      </section>
      <SplitCta only="companies" />
    </>
  );
}
