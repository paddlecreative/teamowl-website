import type { ToolMockupName } from "@/components/item/ToolMockup.astro";
import { SIGN_UP_URL } from "@/consts.ts";

export { SIGN_UP_URL };

export interface Tool {
  /** First line of the title, in the text color. */
  title: string;
  /** Second line of the title, in the accent color. */
  titleAccent: string;
  text: string;
  href: string;
  /** The picture of the app, drawn in `ToolMockup.astro`. */
  mockup: ToolMockupName;
  sticker: string;
}

/** Tool cards, in slide order. Card 1 is final copy. Cards 2 to 6 are drafts for review. */
export const tools: Tool[] = [
  {
    title: "Bookings and",
    titleAccent: "waiting lists.",
    text: "Parents book online. Spaces fill from the waiting list across every pool.",
    href: "/tools/class-booking/",
    mockup: "bookings",
    sticker: "Space filled.",
  },
  {
    title: "Direct Debit,",
    titleAccent: "without chasing.",
    text: "Lesson fees collect themselves each month, and you can see who has paid.",
    href: "/tools/direct-debit/",
    mockup: "payments",
    sticker: "Fees sorted.",
  },
  {
    title: "Teacher rota",
    titleAccent: "and cover.",
    text: "When a teacher is off, ask the team for cover and see who has said yes.",
    href: "/tools/teacher-rota/",
    mockup: "cover",
    sticker: "Class covered.",
  },
  {
    title: "Badges and",
    titleAccent: "certificates.",
    text: "Track every swimmer against the awards you teach, and see who is ready to move up.",
    href: "/swimming/badges-and-certificates/",
    mockup: "badges",
    sticker: "Badge earned.",
  },
  {
    title: "Qualifications",
    titleAccent: "and DBS checks.",
    text: "See every teacher's certificates and DBS checks, with a reminder before they run out.",
    href: "/tools/training-matrix/",
    mockup: "checks",
    sticker: "Nothing missed.",
  },
  {
    title: "Safety",
    titleAccent: "paperwork.",
    text: "Keep your pool plans, emergency plans and risk assessments together, ready when a pool asks.",
    href: "/tools/health-and-safety-templates/",
    mockup: "safety",
    sticker: "Found it.",
  },
];

export interface Faq {
  question: string;
  answer: string;
  link?: { label: string; href: string };
}

/** FAQ cards. Answers 2 to 5 are drafts. Answers 4, 5 and 6 need confirming before launch. */
export const faqs: Faq[] = [
  {
    question: "How much does it cost?",
    answer:
      "One monthly price based on how many swimmers you have, with every tool included. Pay monthly and cancel any time, or pay yearly and save.",
    link: { label: "See pricing", href: "/pricing/" },
  },
  {
    question: "We teach at pools we hire. Will it work for us?",
    answer:
      "Yes. TeamOwl works across hired pools, your own pool, or a mix of both. Set up each pool once, then run every class from the same place.",
  },
  {
    question: "How long does it take to set up?",
    answer:
      "Not long. Add your pools and classes, then upload your swimmers from a spreadsheet, so there is no typing them in one by one.",
  },
  {
    question: "Do parents need to download an app?",
    answer:
      "No. Parents don't need to download an app if they don't want to. They can browse on their phone or computer, or download the TeamOwl app if they prefer.",
  },
  {
    question: "Is our data safe?",
    answer:
      "Yes. We look after your data in line with UK GDPR, and you choose who on your team can see what.",
  },
  {
    question: "Can we cancel at any time?",
    answer: "Yes. Monthly plans can be cancelled any time.",
  },
];

/**
 * Placeholder, so not shown on the page. Once there is a real quote, add it here
 * and pass `quote={guideQuote}` to `SplitGuide` in `src/pages/index.astro`.
 */
export const guideQuote = {
  text: "Quote from a beta swim school owner about the time they've saved.",
  name: "Name, swim school, town",
};
