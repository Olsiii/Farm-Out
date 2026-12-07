import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import { markColors } from "@/components/brand/Mark";
import { MaskedLines } from "@/components/motion/MaskedLines";
import { FadeUp } from "@/components/motion/FadeUp";
import { RevealText } from "@/components/motion/RevealText";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { DrawLine } from "@/components/motion/DrawLine";
import { ParallaxMark } from "@/components/motion/ParallaxMark";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { RollText } from "@/components/ui/RollText";
import { bannerCopy } from "@/content/home";
import { site } from "@/content/site";

export function Banner() {
  return (
    <section className="frame pt-4" aria-labelledby="banner-heading">
      <div className="on-green relative overflow-hidden rounded-xl bg-green-900 text-sand-100">
        {/* Huge tone-on-tone mark, cropped off the right edge, drifting with scroll */}
        <ParallaxMark
          top={markColors.green800}
          bottom={markColors.green800}
          className="pointer-events-none absolute -right-[12%] top-6 md:-right-[6%] md:top-10"
          style={{ width: "clamp(320px, 46vw, 680px)" }}
        />

        <div className="relative px-5 pb-12 pt-[108px] md:px-8 md:pb-16 md:pt-[136px] lg:px-14">
          {/* Label row with drawn rules */}
          <ul className="eyebrow relative grid md:grid-cols-3">
            <DrawLine className="absolute inset-x-0 top-0 bg-green-800" />
            {bannerCopy.labels.map((label, i) => (
              <li key={label} className={`relative py-3 md:py-4 ${i > 0 ? "md:pl-5" : ""}`}>
                {i > 0 && (
                  <>
                    <DrawLine className="absolute inset-x-0 top-0 bg-green-800 md:hidden" delay={0.1 * i} />
                    <DrawLine dir="y" className="absolute inset-y-0 left-0 hidden bg-green-800 md:block" delay={0.3 + 0.1 * i} />
                  </>
                )}
                <ScrambleText as="span" text={label} delay={0.2 + i * 0.15} />
              </li>
            ))}
          </ul>

          <MaskedLines
            as="h1"
            trigger="load"
            delay={0.1}
            className="display-hero mt-10 md:mt-14"
            lines={[
              { text: bannerCopy.headingLines[0], className: "text-sand-100" },
              { text: bannerCopy.headingLines[1], className: "text-sage-500" },
            ]}
            id="banner-heading"
          />

          <div className="mt-10 flex flex-wrap items-end justify-between gap-8 md:mt-14">
            <RevealText
              trigger="load"
              delay={0.7}
              text={bannerCopy.text}
              className="max-w-[520px] text-[17px] leading-[1.6] text-sage-300 md:text-[20px]"
            />
            <FadeUp trigger="load" delay={1} className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-light">
                <RollText>{bannerCopy.primaryCta}</RollText>
                <LuArrowRight size={16} strokeWidth={1.5} aria-hidden />
              </Link>
              <a href={site.bookingUrl} className="btn btn-outline-light">
                <RollText>{bannerCopy.secondaryCta}</RollText>
              </a>
            </FadeUp>
          </div>
        </div>

        <PhotoPlaceholder label={bannerCopy.photoLabel} className="relative h-[220px] md:h-[300px]" />
      </div>
    </section>
  );
}
