import type { Metadata } from "next";
import { Suspense } from "react";
import { MaskedLines } from "@/components/motion/MaskedLines";
import { FadeUp } from "@/components/motion/FadeUp";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactFormWithParams } from "@/components/contact/ContactFormWithParams";
import { Map } from "@/components/contact/Map";
import { contactCopy } from "@/content/contact";
import { site } from "@/content/site";
import { RevealText } from "@/components/motion/RevealText";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { DrawLine } from "@/components/motion/DrawLine";

export const metadata: Metadata = {
  title: contactCopy.metaTitle,
  description: contactCopy.metaDescription,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="frame pb-20 pt-[100px] md:pt-[140px] lg:pb-28">
      <div className="relative grid lg:grid-cols-2">
        <DrawLine className="absolute inset-x-0 top-0 bg-green-900" duration={1.6} />
        {/* Left */}
        <div className="relative pb-12 pt-8 lg:pb-16 lg:pr-12">
          <DrawLine dir="y" duration={2} className="absolute inset-y-0 right-0 hidden bg-sand-200 lg:block" />
          <ScrambleText className="eyebrow" text={contactCopy.eyebrow} />
          <MaskedLines
            as="h1"
            trigger="load"
            className="display-giant mt-10 !text-[clamp(64px,9.6vw,140px)] lg:mt-16"
            lines={[
              { text: contactCopy.headingLines[0] },
              { text: contactCopy.headingLines[1], className: "text-sage-700" },
            ]}
          />
          <RevealText
            trigger="load"
            delay={0.6}
            text={contactCopy.text}
            className="mt-10 max-w-[560px] text-[18px] leading-[1.6] md:text-[20px] lg:mt-16"
          />

          <FadeUp className="mt-14 border-t border-sand-200 pt-6">
            <ScrambleText as="h2" className="eyebrow" text={contactCopy.nextEyebrow} />
            <ol className="mt-3">
              {contactCopy.nextSteps.map((step, i) => (
                <li key={step} className="flex items-baseline gap-6 border-b border-sand-200 py-4 text-[16px]">
                  <span className="display w-8 shrink-0 text-[26px] leading-none text-sage-700">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </FadeUp>

          <FadeUp className="mt-12 grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="eyebrow">{contactCopy.emailLabel}</h2>
              <a href={`mailto:${site.email}`} className="link-underline mt-1 inline-block py-1 text-[16px]">
                {site.email}
              </a>
            </div>
            <div>
              <h2 className="eyebrow">{contactCopy.talkLabel}</h2>
              <a href={site.bookingUrl} className="link-underline mt-1 inline-block py-1 text-[16px]">
                {contactCopy.talkLink} →
              </a>
            </div>
          </FadeUp>

          <Map className="mt-12 h-[280px]" />
        </div>

        {/* Right: form */}
        <FadeUp trigger="load" delay={0.4} className="relative border-t border-sand-200 pt-8 lg:border-t-0 lg:pl-12">
          <Suspense fallback={<ContactForm />}>
            <ContactFormWithParams />
          </Suspense>
        </FadeUp>
      </div>
    </div>
  );
}
