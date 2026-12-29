import type { SvgComponent } from "astro/types";
import accident from "@/assets/icons/accident.svg";
import badge from "@/assets/icons/badge.svg";
import calendar from "@/assets/icons/calendar.svg";
import payment from "@/assets/icons/payment.svg";
import rota from "@/assets/icons/rota.svg";
import safety from "@/assets/icons/safety.svg";
import template from "@/assets/icons/template.svg";
import training from "@/assets/icons/training.svg";

export interface NavTool {
  label: string;
  /** Shown on desktop only. */
  text: string;
  href: string;
  icon: SvgComponent;
}

/** The tools menu, in columns. */
export const toolMenu: { title: string; tools: NavTool[] }[] = [
  {
    title: "Lessons and fees",
    tools: [
      {
        label: "Class booking",
        text: "Fill spaces from the waiting list",
        href: "/tools/class-booking/",
        icon: calendar,
      },
      {
        label: "Direct Debit",
        text: "Collect fees without chasing",
        href: "/tools/direct-debit/",
        icon: payment,
      },
      {
        label: "Badges and certificates",
        text: "Track who is ready to move up",
        href: "/swimming/badges-and-certificates/",
        icon: badge,
      },
    ],
  },
  {
    title: "Your team",
    tools: [
      {
        label: "Rota and cover",
        text: "Find a teacher when one is off",
        href: "/tools/teacher-rota/",
        icon: rota,
      },
      {
        label: "Training matrix",
        text: "Certificates and DBS in date",
        href: "/tools/training-matrix/",
        icon: training,
      },
    ],
  },
  {
    title: "Health and safety",
    tools: [
      {
        label: "Safety templates",
        text: "Risk assessments to adapt",
        href: "/tools/health-and-safety-templates/",
        icon: template,
      },
      {
        label: "Pool safety files",
        text: "Everyday and emergency plans",
        href: "/swimming/pool-safety-files/",
        icon: safety,
      },
      {
        label: "Accident book",
        text: "Record it and tell the parent",
        href: "/tools/accident-book/",
        icon: accident,
      },
    ],
  },
];
