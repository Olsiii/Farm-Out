export const countries = [
  "United Kingdom",
  "Germany",
  "Switzerland",
  "Austria",
  "United States",
  "Somewhere else",
] as const;

export const serviceOptions = [
  { value: "customer-support", label: "Customer Support" },
  { value: "technical-helpdesk", label: "Technical Helpdesk" },
  { value: "sales-support", label: "Sales Support" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const languageOptions = ["English", "German"] as const;

export const agentOptions = ["1–2", "3–5", "6–15", "15+"] as const;

export const contactCopy = {
  metaTitle: "Get a quote",
  metaDescription:
    "Tell us about your customers and the support you need. We reply with a proposal for your dedicated team in Prishtina.",
  eyebrow: "Get a quote",
  headingLines: ["Let’s build", "your team."],
  text: "Tell us a little about your customers and the support you need. We reply within one working day with a proposal for your team. [PLACEHOLDER: confirm reply time]",
  nextEyebrow: "What happens next",
  nextSteps: [
    "We read your request and reply by email.",
    "A 30-minute call to understand your volumes and hours.",
    "A written proposal with your team and monthly price.",
  ],
  emailLabel: "Email",
  talkLabel: "Prefer to talk?",
  talkLink: "Book a 30-minute call",
  mapTitle: "Map of Prishtina, Kosovo",
  form: {
    name: "Your name",
    email: "Work email",
    company: "Company",
    country: "Where are your customers?",
    services: "What do you need?",
    languages: "Languages",
    agents: "How many agents?",
    message: "Anything else we should know?",
    optional: "Optional",
    messagePlaceholder: "Volumes, opening hours, tools you use",
    consentBefore: "We use your details only to reply to this request. See our ",
    consentLink: "privacy policy",
    consentAfter: ".",
    submit: "Send request",
    sending: "Sending",
    fieldError: "Please check this field",
    emailError: "Please enter a valid work email",
    genericError: "Something went wrong and your request was not sent. Please try again, or email us directly.",
    rateLimited: "Too many requests. Please wait a few minutes and try again.",
  },
  success: {
    eyebrow: "Sent",
    heading: "Thank you. We’ll be in touch within one working day.",
    again: "Send another request",
  },
};
