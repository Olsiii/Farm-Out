"use client";

import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import "lenis/dist/lenis.css";

/** Lenis inertia scrolling (OCI style). Off for reduced motion. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.09, anchors: { offset: -96 }, allowNestedScroll: true, stopInertiaOnNavigate: true }}>
      {children}
    </ReactLenis>
  );
}
