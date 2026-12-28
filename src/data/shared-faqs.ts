import type { Faq } from "./home.ts";

/** Answers that several pages share. */
export const everyPlan: Faq = {
  question: "Is it included on every plan?",
  answer: "Yes. Every tool is included, whichever plan you choose.",
  link: { label: "See pricing", href: "/pricing/" },
};

/** Remove once the app is open to everyone. */
export const whenReady: Faq = {
  question: "Can we use it today?",
  answer:
    "TeamOwl is in early access. We're opening it to a small group of swim schools first and adding tools in stages, so tell us which ones you need most.",
  link: { label: "Get early access", href: "/early-access/" },
};
