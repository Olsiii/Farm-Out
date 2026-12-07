"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { LuArrowRight, LuCircleAlert, LuLoaderCircle } from "react-icons/lu";
import { markColors } from "@/components/brand/Mark";
import { AnimatedMark } from "@/components/motion/AnimatedMark";
import { RollText } from "@/components/ui/RollText";
import { agentOptions, contactCopy, countries, languageOptions, serviceOptions } from "@/content/contact";

const copy = contactCopy.form;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MESSAGE_MAX = 2000;

type Field = "name" | "email" | "company" | "country" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "error" | "rate-limited";

type FormState = {
  name: string;
  email: string;
  company: string;
  country: string;
  services: string[];
  languages: string[];
  agents: string;
  message: string;
  website: string; // honeypot
};

function initialState(initialService?: string): FormState {
  const valid = serviceOptions.some((s) => s.value === initialService);
  return {
    name: "",
    email: "",
    company: "",
    country: countries[0],
    services: valid && initialService ? [initialService] : [],
    languages: ["English"],
    agents: "",
    message: "",
    website: "",
  };
}

function validate(s: FormState): Errors {
  const errors: Errors = {};
  if (!s.name.trim()) errors.name = copy.fieldError;
  if (!EMAIL_RE.test(s.email.trim())) errors.email = copy.emailError;
  if (!s.company.trim()) errors.company = copy.fieldError;
  if (!(countries as readonly string[]).includes(s.country)) errors.country = copy.fieldError;
  if (s.message.length > MESSAGE_MAX) errors.message = copy.fieldError;
  return errors;
}

const inputClass =
  "block w-full min-h-12 rounded border border-sage-700 bg-white px-4 py-3.5 text-[16px] text-green-900 placeholder:text-sage-700 aria-[invalid=true]:border-2 aria-[invalid=true]:border-green-900";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-[13px] font-semibold text-green-900">
      <LuCircleAlert size={16} strokeWidth={1.5} aria-hidden className="shrink-0" />
      {message}
    </p>
  );
}

function PillToggle({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`min-h-12 rounded-full border px-5 text-[15px] font-semibold transition-colors ${
        pressed
          ? "border-green-900 bg-green-900 text-sand-100"
          : "border-green-900 bg-transparent text-green-900 hover:bg-sand-200"
      }`}
    >
      {children}
    </button>
  );
}

export function ContactForm({ initialService }: { initialService?: string }) {
  const uid = useId();
  const [state, setState] = useState<FormState>(() => initialState(initialService));
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const id = (f: string) => `${uid}-${f}`;

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setState((s) => ({ ...s, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function toggle(key: "services" | "languages", value: string) {
    setState((s) => {
      const list = s[key];
      return { ...s, [key]: list.includes(value) ? list.filter((v) => v !== value) : [...list, value] };
    });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(state);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as Field[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(firstInvalid))}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...state,
          name: state.name.trim(),
          email: state.email.trim(),
          company: state.company.trim(),
          agents: state.agents || undefined,
        }),
      });
      if (res.status === 429) {
        setStatus("rate-limited");
        return;
      }
      if (res.status === 400) {
        const data = (await res.json().catch(() => null)) as { fields?: Field[] } | null;
        if (data?.fields?.length) {
          setErrors(Object.fromEntries(data.fields.map((f) => [f, f === "email" ? copy.emailError : copy.fieldError])));
          setStatus("idle");
          return;
        }
      }
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="on-green flex flex-col items-start rounded-xl bg-green-900 p-8 text-sand-100 md:p-12"
      >
        <AnimatedMark top={markColors.sand100} bottom={markColors.sage500} className="h-16 w-auto" play />
        <p className="eyebrow mt-10">{contactCopy.success.eyebrow}</p>
        <p className="display mt-4 max-w-[560px] text-[clamp(32px,3.2vw,44px)] leading-[1.12]">
          {contactCopy.success.heading}
        </p>
        <button
          type="button"
          className="btn btn-outline-light mt-10"
          onClick={() => {
            setState(initialState(initialService));
            setErrors({});
            setStatus("idle");
          }}
        >
          <RollText>{contactCopy.success.again}</RollText>
        </button>
      </div>
    );
  }

  const sending = status === "sending";
  const describe = (f: Field) => (errors[f] ? id(`${f}-error`) : undefined);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Get a quote">
      <div className="grid gap-x-6 gap-y-6 md:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className="mb-2 block text-[15px] font-semibold">
            {copy.name}
          </label>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            required
            value={state.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={describe("name")}
            className={inputClass}
          />
          <FieldError id={id("name-error")} message={errors.name} />
        </div>
        <div>
          <label htmlFor={id("email")} className="mb-2 block text-[15px] font-semibold">
            {copy.email}
          </label>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={state.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={describe("email")}
            className={inputClass}
          />
          <FieldError id={id("email-error")} message={errors.email} />
        </div>
        <div>
          <label htmlFor={id("company")} className="mb-2 block text-[15px] font-semibold">
            {copy.company}
          </label>
          <input
            id={id("company")}
            name="company"
            autoComplete="organization"
            required
            value={state.company}
            onChange={(e) => set("company", e.target.value)}
            aria-invalid={!!errors.company}
            aria-describedby={describe("company")}
            className={inputClass}
          />
          <FieldError id={id("company-error")} message={errors.company} />
        </div>
        <div>
          <label htmlFor={id("country")} className="mb-2 block text-[15px] font-semibold">
            {copy.country}
          </label>
          <select
            id={id("country")}
            name="country"
            required
            value={state.country}
            onChange={(e) => set("country", e.target.value)}
            aria-invalid={!!errors.country}
            aria-describedby={describe("country")}
            className={inputClass}
          >
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <FieldError id={id("country-error")} message={errors.country} />
        </div>
      </div>

      <fieldset className="mt-10">
        <legend className="mb-3 text-[15px] font-semibold">{copy.services}</legend>
        <div className="flex flex-wrap gap-3">
          {serviceOptions.map((s) => (
            <PillToggle key={s.value} pressed={state.services.includes(s.value)} onClick={() => toggle("services", s.value)}>
              {s.label}
            </PillToggle>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="mb-3 text-[15px] font-semibold">{copy.languages}</legend>
        <div className="flex flex-wrap gap-3">
          {languageOptions.map((l) => (
            <PillToggle key={l} pressed={state.languages.includes(l)} onClick={() => toggle("languages", l)}>
              {l}
            </PillToggle>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="mb-3 text-[15px] font-semibold">{copy.agents}</legend>
        <div className="grid grid-cols-4 overflow-hidden rounded border border-green-900">
          {agentOptions.map((a, i) => {
            const checked = state.agents === a;
            return (
              <label
                key={a}
                className={`relative flex min-h-14 cursor-pointer items-center justify-center font-serif text-[20px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-4 has-[:focus-visible]:outline-current ${
                  i > 0 ? "border-l border-green-900" : ""
                } ${checked ? "bg-green-900 text-sand-100" : "hover:bg-sand-200"}`}
              >
                <input
                  type="radio"
                  name="agents"
                  value={a}
                  checked={checked}
                  onChange={() => set("agents", a)}
                  className="sr-only"
                />
                {a}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8">
        <label htmlFor={id("message")} className="mb-2 block text-[15px] font-semibold">
          {copy.message} <span className="font-normal text-sage-700">{copy.optional}</span>
        </label>
        <textarea
          id={id("message")}
          name="message"
          rows={5}
          maxLength={MESSAGE_MAX}
          placeholder={copy.messagePlaceholder}
          value={state.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={describe("message")}
          className={`${inputClass} resize-y`}
        />
        <FieldError id={id("message-error")} message={errors.message} />
      </div>

      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            name="website"
            value={state.website}
            onChange={(e) => set("website", e.target.value)}
          />
        </label>
      </div>

      {(status === "error" || status === "rate-limited") && (
        <p role="alert" className="mt-8 flex items-start gap-2 rounded border border-green-900 bg-white p-4 text-[15px]">
          <LuCircleAlert size={18} strokeWidth={1.5} aria-hidden className="mt-0.5 shrink-0" />
          {status === "rate-limited" ? copy.rateLimited : copy.genericError}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-6 border-t border-sand-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[440px] text-[13px] leading-[1.6] text-sage-700">
          {copy.consentBefore}
          <Link href="/privacy" className="link-underline text-green-900">
            {copy.consentLink}
          </Link>
          {copy.consentAfter}
        </p>
        <button type="submit" className="btn btn-primary on-green shrink-0" disabled={sending} aria-busy={sending}>
          <RollText key={sending ? "s" : "i"}>{sending ? copy.sending : copy.submit}</RollText>
          {sending ? (
            <LuLoaderCircle size={16} strokeWidth={1.5} aria-hidden className="animate-spin motion-reduce:animate-none" />
          ) : (
            <LuArrowRight size={16} strokeWidth={1.5} aria-hidden />
          )}
        </button>
      </div>
    </form>
  );
}
