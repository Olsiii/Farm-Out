"use client";

import { useState } from "react";
import { LuArrowRight, LuCircleAlert, LuCheck } from "react-icons/lu";
import { footerCopy } from "@/content/nav";

type Status = "idle" | "sending" | "done" | "error" | "invalid";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), website }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p className="flex items-start gap-2 text-[15px] text-sand-100" role="status">
        <LuCheck size={18} strokeWidth={1.5} aria-hidden className="mt-0.5 shrink-0" />
        {footerCopy.subscribed}
      </p>
    );
  }

  const message =
    status === "invalid" ? footerCopy.invalidEmail : status === "error" ? footerCopy.newsletterError : null;

  return (
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor="newsletter-email" className="eyebrow mb-3 block">
        {footerCopy.stayInTouch}
      </label>
      <div className="flex rounded border border-sage-300">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder={footerCopy.emailPlaceholder}
          aria-invalid={status === "invalid"}
          aria-describedby={message ? "newsletter-msg" : undefined}
          className="min-h-12 min-w-0 flex-1 bg-transparent px-4 text-[15px] text-sand-100 placeholder:text-sage-300 focus-visible:outline-offset-[-2px]"
        />
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </label>
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          aria-label={footerCopy.subscribe}
          className="flex min-h-12 w-12 shrink-0 items-center justify-center text-sand-100 transition-colors hover:bg-green-800 focus-visible:outline-offset-[-2px]"
        >
          <LuArrowRight size={18} strokeWidth={1.5} aria-hidden />
        </button>
      </div>
      {message && (
        <p id="newsletter-msg" role="alert" className="mt-3 flex items-start gap-2 text-[13px] text-sand-100">
          <LuCircleAlert size={16} strokeWidth={1.5} aria-hidden className="mt-0.5 shrink-0" />
          {message}
        </p>
      )}
    </form>
  );
}
