export type NavLink = { label: string; href: string };

/** Links in the full-screen menu overlay. */
export const menuLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/#process" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

/** Footer link column. */
export const footerLinks: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/#process" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const headerCopy = {
  menu: "Menu",
  close: "Close",
  getAQuote: "Get a quote",
  companyEyebrow: "Company",
};

export const footerCopy = {
  stayInTouch: "Stay in touch",
  emailPlaceholder: "Your email",
  subscribe: "Subscribe",
  subscribed: "Thank you. You are on the list.",
  newsletterError: "Something went wrong. Please try again.",
  invalidEmail: "Please enter a valid email address.",
  privacy: "Privacy policy",
  /** [PLACEHOLDER: terms page] — links to /privacy until a terms page exists. */
  terms: "Terms",
  english: "English",
  deutsch: "Deutsch (later)",
  backToHome: "Back to home",
  scrollToTop: "Back to top",
};
