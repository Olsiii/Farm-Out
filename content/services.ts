export type ServiceItem = { title: string; text: string };

export type Service = {
  slug: "customer-support" | "technical-helpdesk" | "sales-support";
  number: string;
  title: string;
  /** One-line description used in lists and the accordion. */
  short: string;
  /** Longer intro for the detail page. */
  body: string[];
  items: ServiceItem[];
};

/*
 * Item texts on the detail pages are draft copy derived from the approved short
 * descriptions. [PLACEHOLDER: client to confirm item copy and service body text]
 */
export const services: Service[] = [
  {
    slug: "customer-support",
    number: "01",
    title: "Customer Support",
    short:
      "Phone, email and chat support in English and German, answered in your brand's voice and inside your own tools.",
    body: [
      "[PLACEHOLDER: longer description of the Customer Support service, two or three short sentences.]",
    ],
    items: [
      { title: "Inbound calls", text: "Calls answered in English or German, in your brand's voice." },
      { title: "Email and tickets", text: "Tickets handled inside your helpdesk, to your standards." },
      { title: "Live chat", text: "Chat on your site or app, staffed by agents who know your product." },
      { title: "Orders, returns and accounts", text: "The everyday questions your customers ask most, handled end to end." },
    ],
  },
  {
    slug: "technical-helpdesk",
    number: "02",
    title: "Technical Helpdesk",
    short:
      "First- and second-line help for your software or devices, with clean hand-offs to your engineers when it matters.",
    body: [
      "[PLACEHOLDER: longer description of the Technical Helpdesk service, two or three short sentences.]",
    ],
    items: [
      { title: "Tier 1 and tier 2 support", text: "First- and second-line help, with clear hand-offs to your engineers." },
      { title: "Onboarding help", text: "New customers set up and using your product with less friction." },
      { title: "Troubleshooting", text: "Step-by-step help for software and device issues." },
      { title: "Ticket triage", text: "Every ticket sorted, tagged and routed to the right place." },
    ],
  },
  {
    slug: "sales-support",
    number: "03",
    title: "Sales Support",
    short: "Agents who qualify leads, book meetings and look after the customers you already have.",
    body: [
      "[PLACEHOLDER: longer description of the Sales Support service, two or three short sentences.]",
    ],
    items: [
      { title: "Lead qualification", text: "Inbound leads checked against your criteria before they reach sales." },
      { title: "Appointment setting", text: "Meetings booked straight into your team's calendars." },
      { title: "Follow-ups", text: "No lead or open question left without a reply." },
      { title: "Renewals and upsell", text: "Existing customers looked after and offered the right next step." },
    ],
  },
];

export const serviceSlugs = services.map((s) => s.slug);

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const servicesCopy = {
  eyebrow: "02 — Services",
  headingLines: ["Our", "services."],
  photoLabel: "[Photo: agent on a call]",
  learnMore: "Learn more",
  viewAll: "View all services",
  pageEyebrow: "Services",
  pageIntro:
    "Three ways to support your customers. Each team is dedicated to one client and works in your tools and your tone.",
  detailEyebrow: "Service",
  whatWeCover: "What we cover",
  howItWorksEyebrow: "How it works",
  howItWorksHeading: "Here at every step.",
  getAQuote: "Get a quote",
  bookACall: "Book a call",
};
