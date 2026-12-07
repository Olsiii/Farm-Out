"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LuArrowRight } from "react-icons/lu";
import { Logo } from "@/components/brand/Logo";
import { headerCopy, menuLinks } from "@/content/nav";
import { site } from "@/content/site";
import { EASE } from "@/lib/motion";
import { useLenis } from "lenis/react";
import { RollText } from "@/components/ui/RollText";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Header() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  // Pause smooth scroll while the menu is open.
  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  const close = useCallback(() => {
    setOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  // Esc to close, focus trap, scroll lock.
  useEffect(() => {
    if (!open) return;
    const root = rootRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus({ preventScroll: true });
    }, 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !root) return;
      const items = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, close]);

  const duration = reduce ? 0 : 0.4;

  return (
    <div ref={rootRef}>
      {/* Menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration, ease: EASE }}
          >
            <div className="absolute inset-0 bg-green-900/72" onClick={close} aria-hidden />
            <div className="frame pointer-events-none relative h-full">
            <motion.div
              ref={panelRef}
              id="site-menu"
              data-lenis-prevent
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="pointer-events-auto absolute right-4 top-[88px] flex max-h-[calc(100dvh-104px)] w-[calc(100%-32px)] max-w-[560px] flex-col overflow-y-auto rounded bg-sand-100 md:top-[96px]"
              initial={reduce ? false : { clipPath: "inset(0% 0% 100% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
              transition={{ duration: reduce ? 0 : 0.7, ease: [0.76, 0, 0.24, 1] }}
            >
              <nav aria-label="Main" className="px-6 pb-8 pt-6 md:px-10 md:pt-8">
                <ul>
                  {menuLinks.map((link, i) => (
                    <li key={link.href} className="overflow-hidden border-b border-sand-200 last:border-b-0">
                      <motion.div
                        initial={reduce ? false : { y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: reduce ? 0 : 0.8, ease: EASE, delay: reduce ? 0 : 0.25 + i * 0.06 }}
                      >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="roll-host group flex items-center justify-between py-2 font-serif text-[40px] leading-[1.15] tracking-[-0.02em] md:text-[52px]"
                      >
                        <RollText>{link.label}</RollText>
                        <LuArrowRight
                          size={28}
                          strokeWidth={1.5}
                          aria-hidden
                          className="text-sage-700 opacity-0 transition-all duration-300 ease-brand group-hover:translate-x-1 group-hover:opacity-100"
                        />
                      </Link>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto border-t border-green-900 px-6 py-6 md:px-10">
                <p className="eyebrow mb-3">{headerCopy.companyEyebrow}</p>
                <ul className="flex flex-col gap-1 text-[15px] md:flex-row md:flex-wrap md:gap-x-6">
                  <li>
                    <a href={`mailto:${site.email}`} className="link-underline inline-block py-1.5">
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <a href={site.linkedinUrl} className="link-underline inline-block py-1.5">
                      LinkedIn
                    </a>
                  </li>
                  <li className="py-1.5 text-sage-700">{site.location}</li>
                </ul>
              </div>
            </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating header bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="frame flex items-start justify-between pt-4">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="on-green pointer-events-auto rounded bg-green-900 px-4 py-3.5 md:px-6 md:py-4"
            aria-label="Farm Out, home"
          >
            <Logo height={28} className="h-6 w-auto md:h-7" />
          </Link>

          <div className="pointer-events-auto flex overflow-hidden rounded">
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
              className="roll-host min-h-[52px] min-w-[88px] border border-sand-200 bg-sand-100 px-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-green-900 transition-colors hover:bg-sand-200 md:min-h-14 md:min-w-[110px] md:px-7"
            >
              <RollText key={open ? "close" : "menu"}>{open ? headerCopy.close : headerCopy.menu}</RollText>
            </button>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              aria-label={headerCopy.getAQuote}
              className="on-green roll-host group flex min-h-[52px] min-w-[52px] items-center justify-center gap-3 bg-green-900 px-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-sand-100 transition-colors hover:bg-green-800 md:min-h-14 md:px-7"
            >
              <span className="hidden md:inline-flex">
                <RollText>{headerCopy.getAQuote}</RollText>
              </span>
              <LuArrowRight size={16} strokeWidth={1.5} aria-hidden className="transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </header>
    </div>
  );
}
