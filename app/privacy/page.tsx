import type { Metadata } from "next";
import { privacyCopy } from "@/content/privacy";

export const metadata: Metadata = {
  title: privacyCopy.metaTitle,
  description: privacyCopy.metaDescription,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="frame pb-20 pt-[100px] md:pt-[140px] lg:pb-28">
      <div className="border-t border-green-900 pt-8">
        <p className="eyebrow">{privacyCopy.eyebrow}</p>
        <h1 className="display-section mt-8">{privacyCopy.heading}</h1>
        <p className="mt-4 text-[14px] text-sage-700">{privacyCopy.updated}</p>
        <div className="mt-12 max-w-[720px]">
          {privacyCopy.sections.map((s) => (
            <section key={s.title} className="border-t border-sand-200 py-8">
              <h2 className="text-[18px] font-semibold">{s.title}</h2>
              <p className="mt-3 text-[16px] leading-[1.65] text-sage-700">{s.text}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
