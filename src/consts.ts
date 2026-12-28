/** Site name. Appended to every page title and used as `og:site_name`. */
export const SITE_NAME = "TeamOwl";
/** Fallback meta description for pages that don't set their own. */
export const SITE_DESCRIPTION =
  "Swim school software that keeps every class full, paid and safe.";
/** Canonical origin. Resolves canonical URLs, social images, and the sitemap. */
export const SITE_URL = "https://www.teamowl.co.uk";
/** BCP 47 locale tag used to format dates and numbers. */
export const SITE_LOCALE = "en-GB";
/** Routes excluded from search and the sitemap. Surrounding slashes are ignored. */
export const NOINDEX_ROUTES: string[] = ["/404"];

/** Where swim schools' emails go. Shown on the early access page. */
export const CONTACT_EMAIL = "hello@teamowl.co.uk";
/** The company behind TeamOwl. */
export const COMPANY_NAME = "Wise Old Owls Ltd";
/** Its number at Companies House. */
export const COMPANY_NUMBER = "17561430";
/**
 * Google Search Console code: the `content` value from Google's "HTML tag"
 * option. Keep it here: Google rechecks it. While empty, no tag is added.
 */
export const GOOGLE_SITE_VERIFICATION =
  "OF2ROyOkY-__nm4801R_SF5fnQz0fNkAu8bzJrOL3_I";
/** Its registered office. UK company websites have to show it, so it's on the privacy policy. */
export const COMPANY_ADDRESS =
  "8 Balmoral Court, Hemington, Derby, England, DE74 2PX";
/** Google Tag Manager container. Loaded by `src/utils/consent.ts` once a visitor accepts cookies. */
export const GTM_ID = "GTM-TB3693DT";
/** Google Analytics stream. Its tag is set up in Tag Manager; this names its cookies. */
export const GA4_ID = "G-0LFBTQ9QPJ";
/** Where links go while their own page doesn't exist yet. See `src/utils/links.ts`. */
export const EARLY_ACCESS_URL = "/early-access/";
/** Where every "Try for free" button lands. Point this at the app's sign-up page once the app is open. */
export const SIGN_UP_URL = EARLY_ACCESS_URL;
/** Where "Log in" lands. Point this at the app once its address is confirmed. */
export const LOG_IN_URL = "/log-in";
/** Email provider endpoint for the safety checklist form. While empty, nothing is sent or saved. */
export const CHECKLIST_FORM_ENDPOINT = "";

/**
 * Where the contact form sends messages. Until it is set, the form opens the
 * visitor's own email app with their message filled in. Update the privacy
 * policy before setting it, as messages would then go through a form provider.
 */
export const CONTACT_FORM_ENDPOINT = "";

/** Page where people pick a time for a call. Until it is set, they ask by email. */
export const BOOKING_URL = "";
