import { MaskedLines } from "@/components/motion/MaskedLines";
import { RevealText } from "@/components/motion/RevealText";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { DrawLine } from "@/components/motion/DrawLine";
import { processCopy } from "@/content/process";
import { ProcessCards } from "./ProcessCards";

export function ProcessOnHomePage() {
  return (
    <section id="process" className="frame relative scroll-mt-24 overflow-x-clip bg-sand-100" aria-labelledby="process-heading">
      <div className="relative grid lg:grid-cols-[minmax(0,44%)_1fr]">
        <DrawLine className="absolute inset-x-0 top-0 bg-green-900" duration={1.8} />
        {/* Left column with sticky heading */}
        <div className="relative pb-12 pt-6 lg:pb-28 lg:pr-8">
          <DrawLine dir="y" duration={2} className="absolute inset-y-0 right-0 hidden bg-sand-200 lg:block" />
          <ScrambleText className="eyebrow" text={processCopy.eyebrow} />
          <div className="mt-12 lg:sticky lg:top-[120px] lg:mt-24">
            <MaskedLines
              id="process-heading"
              className="display-giant !text-[clamp(64px,7vw,112px)]"
              lines={processCopy.headingLines.map((text) => ({ text }))}
            />
            <RevealText
              delay={0.4}
              text={processCopy.text}
              className="mt-8 max-w-[380px] text-[16px] leading-[1.6] text-sage-700"
            />
          </div>
        </div>

        {/* Right column: cards over the centre line */}
        <div className="pb-20 lg:py-24 lg:pl-8">
          <ProcessCards />
        </div>
      </div>
    </section>
  );
}
