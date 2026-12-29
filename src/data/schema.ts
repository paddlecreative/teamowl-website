import {
  COMPANY_NAME,
  CONTACT_EMAIL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "../consts.ts";
import type { Faq } from "./home.ts";

export interface Crumb {
  label: string;
  /** Leave out for the page itself. */
  href?: string;
}

const organizationId = `${SITE_URL}/#organization`;

/** The company behind the site. On every page. */
export const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: SITE_NAME,
  legalName: COMPANY_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  email: CONTACT_EMAIL,
};

/** The site itself. On every page. */
export const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  inLanguage: "en-GB",
  publisher: { "@id": organizationId },
};

/** The app. Add `offers` once pricing is decided. */
export const software = {
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: `${SITE_URL}/`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  audience: { "@type": "BusinessAudience", audienceType: "Swim schools" },
  publisher: { "@id": organizationId },
};

/** The questions and answers shown on the page. `path` is the page's own address. */
export const faqPage = (faqs: Faq[], path = "/") => ({
  "@type": "FAQPage",
  "@id": `${SITE_URL}${path}#faq`,
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

/** Where the page sits in the site, from the home page down. The last item is the page itself. */
export const breadcrumbs = (items: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ label: "Home", href: "/" }, ...items].map(
    ({ label, href }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: label,
      ...(href && { item: new URL(href, SITE_URL).href }),
    }),
  ),
});
