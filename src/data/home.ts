import { SIGN_UP_URL } from "@/consts.ts";

export { SIGN_UP_URL };

/** One row in the small example screen on a tool card. */
export interface ToolRow {
  name: string;
  status: string;
  tone: "accent" | "brand" | "smoke";
}

export interface Tool {
  /** First line of the title, in the text color. */
  title: string;
  /** Second line of the title, in the accent color. */
  titleAccent: string;
  text: string;
  href: string;
  screen: { title: string; detail: string; rows: ToolRow[] };
  sticker: string;
}

/** Tool cards, in slide order. Card 1 is final copy. Cards 2 to 6 are drafts for review. */
export const tools: Tool[] = [
  {
    title: "Bookings and",
    titleAccent: "waiting lists.",
    text: "Parents book online. Spaces fill from the waiting list across every pool.",
    href: "/tools/bookings",
    screen: {
      title: "Stage 2, Tuesday 4:30pm",
      detail: "Riverside Pool | Waiting list",
      rows: [
        { name: "Ava, 6", status: "Space offered", tone: "accent" },
        { name: "Leo, 7", status: "Booked", tone: "brand" },
        { name: "Isla, 5", status: "Waiting (2nd)", tone: "smoke" },
        { name: "Noah, 6", status: "Waiting (3rd)", tone: "smoke" },
      ],
    },
    sticker: "Space filled.",
  },
  {
    title: "Direct Debit,",
    titleAccent: "without chasing.",
    text: "Lesson fees collect themselves each month, and you can see who has paid.",
    href: "/tools/direct-debit",
    screen: {
      title: "Lesson fees, November",
      detail: "All pools | Direct Debit",
      rows: [
        { name: "Ava, 6", status: "Paid", tone: "brand" },
        { name: "Leo, 7", status: "Paid", tone: "brand" },
        { name: "Isla, 5", status: "Due Friday", tone: "accent" },
        { name: "Noah, 6", status: "Due Friday", tone: "smoke" },
      ],
    },
    sticker: "Fees sorted.",
  },
  {
    title: "Teacher rota",
    titleAccent: "and cover.",
    text: "When a teacher is off, ask the team for cover and see who has said yes.",
    href: "/tools/teacher-rota",
    screen: {
      title: "Saturday morning",
      detail: "Riverside Pool | Rota",
      rows: [
        { name: "9:00am, Stage 1", status: "Cover found", tone: "accent" },
        { name: "9:30am, Stage 2", status: "Confirmed", tone: "brand" },
        { name: "10:00am, Stage 3", status: "Confirmed", tone: "brand" },
        { name: "10:30am, Stage 4", status: "Asked", tone: "smoke" },
      ],
    },
    sticker: "Class covered.",
  },
  {
    title: "Badges and",
    titleAccent: "certificates.",
    text: "Track every swimmer against the awards you teach, and see who is ready to move up.",
    href: "/tools/badges",
    screen: {
      title: "Stage 2, Tuesday 4:30pm",
      detail: "Riverside Pool | Progress",
      rows: [
        { name: "Ava, 6", status: "Ready to move up", tone: "accent" },
        { name: "Leo, 7", status: "Badge earned", tone: "brand" },
        { name: "Isla, 5", status: "Nearly there", tone: "smoke" },
        { name: "Noah, 6", status: "Working on it", tone: "smoke" },
      ],
    },
    sticker: "Badge earned.",
  },
  {
    title: "Qualifications",
    titleAccent: "and DBS checks.",
    text: "See every teacher's certificates and DBS checks, with a reminder before they run out.",
    href: "/tools/qualifications",
    screen: {
      title: "Teacher checks",
      detail: "All pools | Qualifications",
      rows: [
        { name: "Teaching award", status: "In date", tone: "brand" },
        { name: "DBS check", status: "In date", tone: "brand" },
        { name: "First aid", status: "Renew soon", tone: "accent" },
        { name: "Safeguarding", status: "In date", tone: "brand" },
      ],
    },
    sticker: "Nothing missed.",
  },
  {
    title: "Safety",
    titleAccent: "paperwork.",
    text: "Keep your NOP, EAP and risk assessments together, ready when a pool asks.",
    href: "/tools/safety-paperwork",
    screen: {
      title: "Riverside Pool",
      detail: "Safety file | Documents",
      rows: [
        { name: "NOP", status: "Ready", tone: "brand" },
        { name: "EAP", status: "Ready", tone: "brand" },
        { name: "Risk assessments", status: "Ready", tone: "brand" },
        { name: "Accident book", status: "Up to date", tone: "accent" },
      ],
    },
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
    link: { label: "See pricing", href: "/pricing" },
  },
  {
    question: "We teach at pools we hire. Will it work for us?",
    answer:
      "Yes. TeamOwl works across hired pools, your own pool, or a mix of both. Set up each pool once, then run every class from the same place.",
  },
  {
    question: "How long does it take to set up?",
    answer:
      "Not long. Send us your spreadsheet and we'll move your swimmers across for you, so there is no typing it all in again.",
  },
  {
    question: "Do parents need to download an app?",
    answer:
      "No. Parents can book lessons and manage payments from the web browser on their phone or computer.",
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
