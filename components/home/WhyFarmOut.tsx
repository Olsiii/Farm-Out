import { LuArrowRight, LuCheck } from "react-icons/lu";
import { markColors } from "@/components/brand/Mark";
import { AnimatedMark } from "@/components/motion/AnimatedMark";
import { MaskedLines } from "@/components/motion/MaskedLines";
import { FadeUp } from "@/components/motion/FadeUp";
import { RevealText } from "@/components/motion/RevealText";
import { DrawLine } from "@/components/motion/DrawLine";
import { StepTransition } from "@/components/motion/StepTransition";
import { RollText } from "@/components/ui/RollText";
import { whyCopy } from "@/content/home";
import { site } from "@/content/site";

export function WhyFarmOut() {
  return (
    <>
      {/* Staircase from sand into the green band */}
      <StepTransition from="bg-sand-100" to="bg-green-900" />
      <section className="bg-green-900 py-12 md:py-16" aria-labelledby="why-heading">
        <div className="frame">
          <FadeUp className="flex flex-col overflow-hidden rounded-xl md:flex-row">
            {/* Main */}
            <div className="flex-1 bg-sand-100 px-6 py-12 md:px-12 md:py-16 lg:px-16">
              <MaskedLines
                id="why-heading"
                className="display-section max-w-[860px]"
                lines={whyCopy.headingLines.map((text) => ({ text }))}
              />
              <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
                <div>
                  <RevealText delay={0.3} text={whyCopy.text} className="max-w-[440px] text-[17px] leading-[1.6]" />
                  <FadeUp delay={0.5}>
                    <a href={site.bookingUrl} className="btn btn-primary on-green mt-8">
                      <RollText>{whyCopy.cta}</RollText>
                      <LuArrowRight size={16} strokeWidth={1.5} aria-hidden />
                    </a>
                  </FadeUp>
                </div>
                <ul className="relative">
                  <DrawLine className="absolute inset-x-0 top-0 bg-sage-300" />
                  {whyCopy.reasons.map((r, i) => (
                    <FadeUp as="li" key={r.lead} delay={0.15 + i * 0.08} className="relative flex gap-3 py-4 text-[15px] leading-[1.5]">
                      <DrawLine className="absolute inset-x-0 bottom-0 bg-sage-300" delay={0.2 + i * 0.08} />
                      <LuCheck size={18} strokeWidth={1.5} aria-hidden className="mt-0.5 shrink-0" />
                      <p>
                        <strong className="font-semibold">{r.lead}</strong> <span className="text-sage-700">{r.rest}</span>
                      </p>
                    </FadeUp>
                  ))}
                </ul>
              </div>
            </div>
            {/* Side strip */}
            <div className="relative h-[200px] overflow-hidden bg-sage-500 md:h-auto md:w-[180px] lg:w-[200px]">
              <AnimatedMark
                top={markColors.green900}
                bottom={markColors.sage300}
                className="absolute -bottom-12 left-6 h-auto w-[160px] md:-bottom-16 md:left-0 md:w-[220px]"
              />
            </div>
          </FadeUp>
        </div>
      </section>
      {/* Staircase from the green band back to sand */}
      <StepTransition from="bg-green-900" to="bg-sand-100" />
    </>
  );
}
