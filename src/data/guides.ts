export interface Guide {
  /** Page title, breadcrumb and link text. */
  title: string;
  /** Line under the heading and in lists of guides. */
  text: string;
  /** Search result description. */
  description: string;
  href: string;
  /** Who it is for. */
  label: string;
  /** Date the facts were last checked, as YYYY-MM-DD. */
  updated: string;
}

/** Every guide, in the order they are listed. */
export const guides: Guide[] = [
  {
    title: "Swimming lesson ratios",
    text: "How many swimmers one teacher can safely take, by age and ability, and when to take fewer.",
    description:
      "How many children can one swimming teacher take? The recommended teacher to swimmer ratios for UK lessons, who published them, and when to go lower.",
    href: "/guides/swimming-lesson-ratios/",
    label: "Swim schools",
    updated: "2026-12-28",
  },
  {
    title: "HSG179 and pool hire",
    text: "What HSG179 says about hiring a pool, and what to agree with the operator before lesson one.",
    description:
      "What HSG179 says when a swim school hires a pool: who provides supervision, what goes in the hire agreement, and the questions to ask the pool operator.",
    href: "/guides/hsg179-pool-hire/",
    label: "Swim schools",
    updated: "2026-12-28",
  },
  {
    title: "NOP and EAP explained",
    text: "What goes in the normal operating plan and emergency action plan, who writes them and how to keep them in use.",
    description:
      "NOP and EAP in plain English: what a normal operating plan and an emergency action plan are, what goes in each, and what to do at a pool you hire.",
    href: "/guides/nop-and-eap/",
    label: "Swim schools",
    updated: "2026-12-28",
  },
  {
    title: "Swim England swim school membership",
    text: "What you need before you apply, how the two packages differ and how to get your paperwork ready.",
    description:
      "How Swim England swim school membership works: the documents you need, the welfare officer rule, Standard and Premium packages, and how to apply.",
    href: "/guides/swim-england-swim-school-membership/",
    label: "Swim schools",
    updated: "2026-12-28",
  },
  {
    title: "Swimming badges explained",
    text: "What each badge means, what your child will be learning and why there is no set time for a stage.",
    description:
      "A parent's guide to swimming badges: Swim England stages 1 to 7, Duckling awards and the STA scheme, what children learn, and how long it takes.",
    href: "/guides/swimming-badges-explained/",
    label: "For parents",
    updated: "2026-12-28",
  },
];
