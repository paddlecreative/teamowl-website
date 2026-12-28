/** Site name. Appended to every page title and used as `og:site_name`. */
export const SITE_NAME = "TeamOwl";
/** Fallback meta description for pages that don't set their own. */
export const SITE_DESCRIPTION =
  "Swim school software that keeps every class full, paid and safe.";
/** Canonical origin. Resolves canonical URLs, social images, and the sitemap. */
export const SITE_URL = "https://teamowl.co.uk";
/** BCP 47 locale tag used to format dates and numbers. */
export const SITE_LOCALE = "en-GB";
/** Routes excluded from search and the sitemap. Surrounding slashes are ignored. */
export const NOINDEX_ROUTES: string[] = ["/404"];

/** Where swim schools' emails go. Shown on the early access page. */
export const CONTACT_EMAIL = "hello@teamowl.co.uk";
/** Where every "Try for free" button lands. Point this at the app's sign-up page once the app is open. */
export const SIGN_UP_URL = "/early-access";
/** Where "Log in" lands. Point this at the app once its address is confirmed. */
export const LOG_IN_URL = "/log-in";
/** Email provider endpoint for the safety checklist form. While empty, nothing is sent or saved. */
export const CHECKLIST_FORM_ENDPOINT = "";
