"use client";

import { usePathname } from "next/navigation";

const COMPACT_ROUTES = ["/contact"];

/** Picks the slim footer on focused pages (the design shows it on /contact). */
export function FooterSwitch({ full, compact }: { full: React.ReactNode; compact: React.ReactNode }) {
  const pathname = usePathname();
  return <>{COMPACT_ROUTES.includes(pathname) ? compact : full}</>;
}
