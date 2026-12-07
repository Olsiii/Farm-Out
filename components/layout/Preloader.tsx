"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AnimatedMark } from "@/components/motion/AnimatedMark";
import { markColors } from "@/components/brand/Mark";
import { INTRO_KEY, markIntroDone } from "@/lib/intro";
import { site } from "@/content/site";

/** The animation is complete (mark + wordmark + tagline) by ~1.6s; lift shortly after. */
const VIDEO_LIFT_MS = 2100;
/** If the video hasn't started by then (autoplay blocked, slow network), use the coded mark. */
const VIDEO_TIMEOUT_MS = 1200;
const FALLBACK_HOLD_MS = 1600;
/** Never keep anyone waiting longer than this. */
const HARD_CAP_MS = 4500;

/**
 * Brand green-900. The video's own background (#102321-ish, varies slightly by
 * browser) is darker in every channel, so with `mix-blend-mode: lighten` it
 * drops out entirely and only the logo shows — no visible video box.
 */
const INTRO_BG = "#122423";

/**
 * Crop of the 1920×1080 source that holds the leaves + "Farm Out" wordmark
 * (measured with ffmpeg cropdetect, plus a small margin). The tiny baked-in
 * tagline below it is left out and rendered as real text instead, so it stays
 * readable on phones.
 */
const CROP = { x: 264, y: 360, w: 1358, h: 288 };
const SOURCE_W = 1920;
/**
 * Horizontal extent of the "Farm Out" lettering inside CROP, as fractions of
 * CROP.w (measured from the final frame: F starts at x=619, t ends at x=1612).
 */
const WORDMARK = { left: (619 - 264) / 1358, right: (1612 - 264) / 1358 };
/** When the tagline appears in the video. */
const TAGLINE_AT_S = 1.3;

/**
 * First-visit intro (once per session): the brand logo animation plays on
 * deep green, then the panel lifts away into the hero. Click or any key skips.
 * Server-rendered so there is no flash; hidden before paint on repeat visits
 * and for reduced motion by the boot script in the layout.
 */
export function Preloader() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [fallback, setFallback] = useState(false);
  const [tagline, setTagline] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timers = useRef<number[]>([]);
  const finished = useRef(false);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    timers.current.forEach((t) => window.clearTimeout(t));
    setVisible(false);
    markIntroDone();
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  // Schedule the lift relative to how far the video has already played
  // (it can start before hydration because it autoplays from the server HTML).
  const scheduleLiftFromVideo = useCallback(() => {
    const v = videoRef.current;
    const played = v ? v.currentTime * 1000 : 0;
    timers.current.push(window.setTimeout(finish, Math.max(0, VIDEO_LIFT_MS - played)));
  }, [finish]);

  useEffect(() => {
    const seen = document.documentElement.hasAttribute("data-intro-seen");
    if (seen || reduce) {
      videoRef.current?.pause();
      markIntroDone();
      return;
    }
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}

    const v = videoRef.current;
    let started = false;
    const onPlaying = () => {
      if (started) return;
      started = true;
      scheduleLiftFromVideo();
    };

    // Paint frames onto a canvas: canvas pixels are colour-managed like the rest
    // of the page, so the video background (#102222) stays darker than the green
    // and disappears under `lighten`. (A raw <video> layer can render a shade off.)
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    let raf = 0;
    let taglineShown = false;
    const draw = () => {
      if (v && canvas && ctx && v.readyState >= 2) {
        const k = (v.videoWidth || SOURCE_W) / SOURCE_W;
        ctx.drawImage(v, CROP.x * k, CROP.y * k, CROP.w * k, CROP.h * k, 0, 0, canvas.width, canvas.height);
        if (!taglineShown && v.currentTime >= TAGLINE_AT_S) {
          taglineShown = true;
          setTagline(true);
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    if (v && !v.paused && v.currentTime > 0) onPlaying();
    else {
      v?.addEventListener("playing", onPlaying);
      v?.play().catch(() => {});
    }

    later(() => {
      if (!started) {
        setFallback(true);
        later(finish, FALLBACK_HOLD_MS);
      }
    }, VIDEO_TIMEOUT_MS);
    later(finish, HARD_CAP_MS);

    const skip = () => finish();
    window.addEventListener("keydown", skip);
    const t = timers.current;
    return () => {
      cancelAnimationFrame(raf);
      v?.removeEventListener("playing", onPlaying);
      window.removeEventListener("keydown", skip);
      t.forEach((id) => window.clearTimeout(id));
    };
  }, [reduce, finish, scheduleLiftFromVideo]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="preloader on-green fixed inset-0 z-[100] flex cursor-pointer items-center justify-center"
          style={{ backgroundColor: INTRO_BG }}
          exit={{ y: "-100%", transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
          onClick={finish}
          aria-hidden
        >
          {fallback ? (
            <AnimatedMark top={markColors.sand100} bottom={markColors.sage500} className="h-20 w-auto md:h-24" play />
          ) : (
            <>
              {/* Source video: plays, but is never shown directly */}
              <video
                ref={videoRef}
                src="/brand/farmout-logo-animation-dark.mp4"
                autoPlay
                muted
                playsInline
                preload="auto"
                disablePictureInPicture
                className="pointer-events-none absolute left-0 top-0 h-px w-px opacity-0"
              />
              <div className="relative" style={{ width: "min(84vw, 600px)" }}>
                <canvas
                  ref={canvasRef}
                  width={CROP.w}
                  height={CROP.h}
                  className="pointer-events-none block h-auto w-full"
                  style={{ mixBlendMode: "lighten" }}
                />
                {/* Tagline spans exactly the "Farm Out" wordmark: from the F to the final t */}
                <p
                  className="mt-[3%] flex justify-between text-[clamp(10px,2.1vw,15px)] font-semibold uppercase leading-none text-sage-300 transition-[opacity,transform] duration-700 ease-brand"
                  style={{
                    marginLeft: `${WORDMARK.left * 100}%`,
                    width: `${(WORDMARK.right - WORDMARK.left) * 100}%`,
                    opacity: tagline ? 1 : 0,
                    transform: tagline ? "none" : "translateY(6px)",
                  }}
                >
                  {Array.from(site.tagline.replace(/\.$/, "").toUpperCase()).map((ch, i) =>
                    ch === " " ? <span key={i} className="w-[0.6em]" /> : <span key={i}>{ch}</span>,
                  )}
                </p>
              </div>
            </>
          )}
          <span className="eyebrow absolute bottom-6 left-1/2 -translate-x-1/2 opacity-60">Skip intro</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
