import Link from "next/link";
import { CircleArrow } from "@/components/ui/CircleArrow";
import { RollText } from "@/components/ui/RollText";
import { FadeUp } from "@/components/motion/FadeUp";
import { MaskedLines } from "@/components/motion/MaskedLines";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { splitCtaCopy } from "@/content/home";

type Card = (typeof splitCtaCopy)["companies"];

function CtaCard({ card, tone }: { card: Card; tone: "green" | "sage" }) {
  const green = tone === "green";
  return (
    <Link
      href={card.href}
      className={`roll-host group relative flex min-h-[340px] flex-col justify-between gap-10 overflow-hidden rounded-xl p-8 md:min-h-[420px] md:p-12 ${
        green ? "on-green bg-green-800 text-sand-100" : "on-sage bg-sage-500 text-green-900"
      }`}
    >
      <span
        aria-hidden
        className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100 ${
          green ? "bg-green-900" : "bg-sage-300"
        }`}
      />
      <div className="relative">
        <ScrambleText className="eyebrow" text={card.eyebrow} />
        <MaskedLines
          className="display mt-6 max-w-[560px] text-[clamp(34px,3.4vw,48px)] leading-[1.08]"
          lines={[{ text: card.heading }]}
        />
      </div>
      <span className="relative flex items-center gap-4 text-[15px] font-semibold">
        <RollText>{card.cta}</RollText>
        <CircleArrow />
      </span>
    </Link>
  );
}

export function SplitCta({ only }: { only?: "companies" }) {
  return (
    <section id="careers" className="frame scroll-mt-24 bg-sand-100 pb-20 pt-4 lg:pb-28" aria-label="Get started">
      <div className={`grid gap-4 ${only ? "" : "md:grid-cols-2"}`}>
        <FadeUp>
          <CtaCard card={splitCtaCopy.companies} tone="green" />
        </FadeUp>
        {!only && (
          <FadeUp delay={0.1}>
            <CtaCard card={splitCtaCopy.talent} tone="sage" />
          </FadeUp>
        )}
      </div>
    </section>
  );
}
