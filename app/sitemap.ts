import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
    { path: "/contact", priority: 0.9 },
    { path: "/careers", priority: 0.6 },
    { path: "/privacy", priority: 0.2 },
  ];
  return routes.map((r) => ({ url: `${site.url}${r.path}`, priority: r.priority }));
}
