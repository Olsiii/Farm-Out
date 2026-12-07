import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Farm Out · Global talent. Real impact." },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function Page() {
  return <HomePage />;
}
