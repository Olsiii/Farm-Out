"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "./ContactForm";

/** Reads ?service=… so arriving from a service page pre-selects it. */
export function ContactFormWithParams() {
  const params = useSearchParams();
  const service = params.get("service") ?? undefined;
  return <ContactForm key={service ?? "none"} initialService={service} />;
}
