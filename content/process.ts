export type ProcessStep = { number: string; title: string; text: string; tilt: number };

export const processSteps: ProcessStep[] = [
  { number: "01", title: "Discovery", text: "A short call about your customers, volumes, languages and hours.", tilt: -3 },
  { number: "02", title: "Hiring", text: "We recruit and screen agents for your role. You meet the shortlist.", tilt: 2.5 },
  { number: "03", title: "Training", text: "Your product, your tools, your tone. Learned before day one.", tilt: -2 },
  { number: "04", title: "Go live", text: "Your team starts answering. A team lead reports to you every week.", tilt: 3 },
];

export const processCopy = {
  eyebrow: "03 — How it works",
  headingLines: ["Here at", "every step."],
  text: "From the first call to a team that knows your product. Most teams go live within a few weeks. [PLACEHOLDER: confirm timeline]",
};
