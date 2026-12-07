import { z } from "zod";
import { agentOptions, countries, languageOptions, serviceOptions } from "@/content/contact";

const serviceValues = serviceOptions.map((s) => s.value) as [string, ...string[]];

/** Shared between the client (instant feedback) and the API route (authoritative). */
export const quoteSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.email().max(200),
  company: z.string().trim().min(1).max(160),
  country: z.enum(countries),
  services: z.array(z.enum(serviceValues)).max(serviceValues.length).default([]),
  languages: z.array(z.enum(languageOptions)).max(languageOptions.length).default([]),
  agents: z.enum(agentOptions).optional(),
  message: z.string().trim().max(2000).optional().default(""),
  /** Honeypot: must stay empty. */
  website: z.string().max(0).optional().default(""),
});

export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteData = z.output<typeof quoteSchema>;
export type QuoteField = "name" | "email" | "company" | "country" | "message";

export const newsletterSchema = z.object({
  email: z.email().max(200),
  website: z.string().max(0).optional().default(""),
});
