import type { Metadata } from "next";
import { LuArrowRight } from "react-icons/lu";
import { markColors } from "@/components/brand/Mark";
import { MaskedLines } from "@/components/motion/MaskedLines";
import { FadeUp } from "@/components/motion/FadeUp";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { careersCopy, roles } from "@/content/careers";
import { OverPinned, PinnedSection } from "@/components/motion/PinnedSection";
import { ParallaxMark } from "@/components/motion/ParallaxMark";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { RollText } from "@/components/ui/RollText";

export const metadata: Metadata = {
  title: careersCopy.metaTitle,
  description: careersCopy.metaDescription,
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PinnedSection>
      <section className="frame pt-4" aria-labelledby="careers-heading">
        <div className="on-sage relative overflow-hidden rounded-xl bg-sage-500 text-green-900">
          <ParallaxMark
            top={markColors.green900}
            bottom={markColors.sage300}
            className="pointer-events-none absolute -right-[16%] top-10 md:-right-[6%]"
            style={{ width: "clamp(260px, 34vw, 480px)" }}
          />
          <div className="relative px-5 pb-14 pt-[108px] md:px-8 md:pb-20 md:pt-[136px] lg:px-14">
            <ScrambleText className="eyebrow border-t border-green-900 py-3 md:py-4" text={careersCopy.eyebrow} />
            <MaskedLines
              as="h1"
              id="careers-heading"
              trigger="load"
              className="display-hero mt-10 max-w-[1100px] !text-[clamp(34px,11.2vw,156px)] md:mt-14"
              lines={careersCopy.headingLines.map((text) => ({ text }))}
            />
            <div className="mt-10 flex flex-wrap items-end justify-between gap-8 md:mt-14">
              <FadeUp trigger="load" delay={0.5}>
                <p className="max-w-[520px] text-[17px] leading-[1.6] md:text-[20px]">{careersCopy.text}</p>
              </FadeUp>
              <FadeUp trigger="load" delay={0.6}>
                <a href="#open-roles" className="btn btn-primary on-green">
                  <RollText>{careersCopy.seeRoles}</RollText>
                  <LuArrowRight size={16} strokeWidth={1.5} aria-hidden />
                </a>
              </FadeUp>
            </div>
          </div>
          <PhotoPlaceholder label="[Photo: the team in the Prishtina office]" className="h-[220px] md:h-[300px]" />
        </div>
      </section>
      </PinnedSection>

      <OverPinned>
      <section className="frame section-y" aria-labelledby="why-work-heading">
        <ScrambleText as="h2" id="why-work-heading" className="eyebrow" text={careersCopy.whyEyebrow} />
        <ul className="mt-8 grid border-t border-green-900 md:grid-cols-3">
          {careersCopy.why.map((item, i) => (
            <FadeUp
              as="li"
              key={item.title}
              delay={i * 0.08}
              className={`py-6 md:px-6 md:py-8 ${i > 0 ? "border-t border-sand-200 md:border-l md:border-t-0" : "md:pl-0"}`}
            >
              <h3 className="display text-[26px] leading-[1.2]">{item.title}</h3>
              <p className="mt-3 max-w-[380px] text-[15px] leading-[1.6] text-sage-700">{item.text}</p>
            </FadeUp>
          ))}
        </ul>
      </section>

      <section id="open-roles" className="frame scroll-mt-24 pb-20 lg:pb-28" aria-labelledby="roles-heading">
        <ScrambleText className="eyebrow" text={careersCopy.rolesEyebrow} />
        <MaskedLines id="roles-heading" className="display-section mt-4" lines={[{ text: careersCopy.rolesHeading }]} />
        <ul className="mt-10">
          {roles.map((role, i) => (
            <li
              key={i}
              className="grid items-center gap-3 border-t border-green-900 py-6 last:border-b md:grid-cols-[minmax(0,6fr)_minmax(0,3fr)_minmax(0,2fr)_auto] md:gap-6"
            >
              <h3 className="display text-[clamp(24px,2.4vw,34px)] leading-[1.15]">{role.title}</h3>
              <p className="eyebrow">{role.type}</p>
              <p className="eyebrow">{role.location}</p>
              <a
                href={`mailto:${role.email}?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                className="btn btn-outline justify-self-start md:justify-self-end"
              >
                {careersCopy.apply}
                <LuArrowRight size={16} strokeWidth={1.5} aria-hidden />
                <span className="sr-only">: {role.title}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[16px] text-sage-700">
          {careersCopy.noRoleText}{" "}
          <a href={`mailto:${roles[0]?.email}`} className="link-underline text-green-900">
            {roles[0]?.email}
          </a>
        </p>
      </section>
      </OverPinned>
    </>
  );
}
