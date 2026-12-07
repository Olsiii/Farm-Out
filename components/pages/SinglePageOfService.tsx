import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { markColors } from "@/components/brand/Mark";
import { MaskedLines } from "@/components/motion/MaskedLines";
import { FadeUp } from "@/components/motion/FadeUp";
import { ProcessCards } from "@/components/home/ProcessCards";
import { SplitCta } from "@/components/home/SplitCta";
import { processCopy } from "@/content/process";
import { services, servicesCopy, type Service } from "@/content/services";
import { site } from "@/content/site";
import { OverPinned, PinnedSection } from "@/components/motion/PinnedSection";
import { ParallaxMark } from "@/components/motion/ParallaxMark";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { DrawLine } from "@/components/motion/DrawLine";
import { RollText } from "@/components/ui/RollText";

export function SinglePageOfService({ service }: { service: Service }) {
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Banner-style green box, pinned so the page slides over it */}
      <PinnedSection>
      <section className="frame pt-4" aria-labelledby="service-heading">
        <div className="on-green relative overflow-hidden rounded-xl bg-green-900 text-sand-100">
          <ParallaxMark
            top={markColors.green800}
            bottom={markColors.green800}
            className="pointer-events-none absolute -right-[14%] top-8 md:-right-[6%]"
            style={{ width: "clamp(280px, 40vw, 560px)" }}
          />
          <div className="relative px-5 pb-14 pt-[108px] md:px-8 md:pb-20 md:pt-[136px] lg:px-14">
            <ul className="eyebrow grid border-t border-green-800 md:grid-cols-3">
              <li className="py-3 md:py-4">
                <Link href="/services" className="hover:text-sand-100">
                  {servicesCopy.pageEyebrow}
                </Link>{" "}
                / {service.number}
              </li>
              <li className="border-t border-green-800 py-3 md:border-l md:border-t-0 md:py-4 md:pl-5">
                Prishtina, Kosovo · CET
              </li>
              <li className="border-t border-green-800 py-3 md:border-l md:border-t-0 md:py-4 md:pl-5">English · German</li>
            </ul>
            <MaskedLines
              as="h1"
              id="service-heading"
              trigger="load"
              className="display-hero mt-10 !text-[clamp(44px,12vw,156px)] md:mt-14"
              lines={[{ text: service.title, className: "text-sand-100" }]}
            />
            <div className="mt-10 flex flex-wrap items-end justify-between gap-8 md:mt-14">
              <FadeUp trigger="load" delay={0.5}>
                <p className="max-w-[560px] text-[17px] leading-[1.6] text-sage-300 md:text-[20px]">{service.short}</p>
              </FadeUp>
              <FadeUp trigger="load" delay={0.6} className="flex flex-wrap gap-3">
                <Link href={`/contact?service=${service.slug}`} className="btn btn-light">
                  <RollText>{servicesCopy.getAQuote}</RollText>
                  <LuArrowRight size={16} strokeWidth={1.5} aria-hidden />
                </Link>
                <a href={site.bookingUrl} className="btn btn-outline-light">
                  <RollText>{servicesCopy.bookACall}</RollText>
                </a>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>
      </PinnedSection>

      <OverPinned>
      {/* Body + items */}
      <section className="frame section-y" aria-labelledby="cover-heading">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-4">
          <ScrambleText as="h2" id="cover-heading" className="eyebrow lg:col-span-2" text={servicesCopy.whatWeCover} />
          <FadeUp className="lg:col-span-10">
            {service.body.map((p) => (
              <p key={p} className="text-[clamp(24px,2.6vw,36px)] leading-[1.3] text-sage-700">
                {p}
              </p>
            ))}
          </FadeUp>
        </div>
        <ul className="relative mt-16 grid sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
          <DrawLine className="absolute inset-x-0 top-0 bg-green-900" duration={1.6} />
          {service.items.map((item, i) => (
            <FadeUp
              as="li"
              key={item.title}
              delay={i * 0.06}
              className={`py-6 sm:px-6 sm:py-8 ${i > 0 ? "border-t border-sand-200 sm:border-t-0" : ""} ${
                i % 2 === 1 ? "sm:border-l sm:border-sand-200" : "sm:pl-0"
              } ${i > 1 ? "sm:border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-l lg:pl-6" : ""}`}
            >
              <span className="text-[11px] font-semibold tracking-[0.08em] text-sage-700">0{i + 1}</span>
              <h3 className="display mt-3 text-[26px] leading-[1.2]">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-sage-700">{item.text}</p>
            </FadeUp>
          ))}
        </ul>
      </section>

      {/* Mini how it works */}
      <section className="bg-sand-200" aria-labelledby="mini-process-heading">
        <div className="frame grid gap-12 py-20 lg:grid-cols-[minmax(0,40%)_1fr] lg:py-28">
          <div>
            <p className="eyebrow">{servicesCopy.howItWorksEyebrow}</p>
            <MaskedLines
              id="mini-process-heading"
              className="display-section mt-6"
              lines={processCopy.headingLines.map((text) => ({ text }))}
            />
            <p className="mt-6 max-w-[380px] text-[16px] leading-[1.6] text-sage-700">{processCopy.text}</p>
          </div>
          <div className="grid gap-6">
            <ProcessCards compact />
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="frame pt-20 lg:pt-28" aria-labelledby="other-heading">
        <h2 id="other-heading" className="eyebrow">
          Other services
        </h2>
        <ul className="mt-6">
          {others.map((s) => (
            <li key={s.slug} className="border-t border-green-900 last:border-b">
              <Link href={`/services/${s.slug}`} className="group flex min-h-20 items-center gap-6 py-6">
                <span className="w-6 shrink-0 text-[11px] font-semibold tracking-[0.08em] text-sage-700">{s.number}</span>
                <span className="display flex-1 text-[clamp(28px,3vw,44px)] leading-[1.1]">{s.title}</span>
                <LuArrowRight
                  size={28}
                  strokeWidth={1.5}
                  aria-hidden
                  className="shrink-0 transition-transform duration-300 ease-brand group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="pt-16">
        <SplitCta only="companies" />
      </div>
      </OverPinned>
    </>
  );
}
