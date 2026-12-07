import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SinglePageOfService } from "@/components/pages/SinglePageOfService";
import { getService, services } from "@/content/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

async function ServiceContent({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return <SinglePageOfService service={service} />;
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  // URL data is read inside Suspense so navigations stay instant (all slugs are prerendered).
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}
