import Link from "next/link";
import { Mark, markColors } from "@/components/brand/Mark";
import { footerCopy, footerLinks } from "@/content/nav";
import { site } from "@/content/site";
import { NewsletterForm } from "./NewsletterForm";
import { AnimatedMark } from "@/components/motion/AnimatedMark";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { DrawLine } from "@/components/motion/DrawLine";

/** Full OCI-style footer with the big mark. */
export function Footer() {
  return (
    <footer className="on-green bg-green-900 text-sand-100">
      <div className="frame">
        <div className="grid lg:grid-cols-2">
          {/* Left: big mark + copyright */}
          <div className="flex flex-col justify-between gap-12 py-12 lg:py-16 lg:pr-8">
            <AnimatedMark
              top={markColors.sand100}
              bottom={markColors.sage500}
              className="h-auto"
              style={{ width: "clamp(180px, 22vw, 320px)" }}
            />
            <ScrambleText className="eyebrow" text={site.copyright} />
          </div>

          {/* Right: 2x2 grid with green-800 rules */}
          <div className="relative grid border-t border-green-800 sm:grid-cols-2 lg:border-t-0">
            <DrawLine dir="y" duration={1.8} className="absolute inset-y-0 left-0 hidden bg-green-800 lg:block" />
            <nav aria-label="Footer" className="border-b border-green-800 py-8 sm:pr-6 lg:px-6 lg:py-16">
              <ul className="flex flex-col">
                {footerLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="label link-underline inline-block py-1.5">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="border-b border-green-800 py-8 sm:border-l sm:pl-6 lg:py-16">
              <ul className="flex flex-col">
                <li>
                  <a href={site.linkedinUrl} className="label link-underline inline-block py-1.5">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href={site.instagramUrl} className="label link-underline inline-block py-1.5">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="link-underline inline-block py-1.5 text-[13px] font-semibold">
                    {site.email}
                  </a>
                </li>
              </ul>
            </div>
            <div className="border-b border-green-800 py-8 sm:pr-6 lg:border-b-0 lg:px-6 lg:py-16">
              <p className="label text-sage-300">{site.location}</p>
            </div>
            <div className="py-8 sm:border-l sm:border-green-800 sm:pl-6 lg:py-16">
              <NewsletterForm />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <DrawLine className="absolute inset-x-0 top-0 bg-green-800" duration={1.8} />
          <p className="eyebrow flex items-center gap-2">
            <Link href="/privacy" className="inline-block py-2 hover:text-sand-100">
              {footerCopy.privacy}
            </Link>
            <span aria-hidden>·</span>
            {/* [PLACEHOLDER: terms page] */}
            <Link href="/privacy" className="inline-block py-2 hover:text-sand-100">
              {footerCopy.terms}
            </Link>
          </p>
          <p className="eyebrow flex items-center gap-2">
            <span lang="en">{footerCopy.english}</span>
            <span aria-hidden>·</span>
            <span lang="de" aria-disabled="true" title="Coming soon">
              {footerCopy.deutsch}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Slim footer used on focused pages such as /contact. */
export function CompactFooter() {
  return (
    <footer className="on-green bg-green-900 text-sand-100">
      <div className="frame flex flex-col items-start gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <Link href="/" aria-label="Farm Out, home">
          <Mark top={markColors.sand100} bottom={markColors.sage500} className="h-12 w-auto" />
        </Link>
        <p className="eyebrow">{site.copyright}</p>
        <Link href="/" className="label link-underline inline-block py-2">
          {footerCopy.backToHome}
        </Link>
      </div>
    </footer>
  );
}
