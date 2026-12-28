import { GA4_ID, GTM_ID, SITE_URL } from "../consts.ts";

type Choice = "accepted" | "rejected";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const KEY = "cookie-choice";
/** Ask again after six months. The privacy policy gives this length. */
const LASTS = 182 * 24 * 60 * 60 * 1000;

/** The visitor's saved answer, or `null` if they haven't given one lately. */
export function getChoice(): Choice | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!saved || Date.now() - saved.time > LASTS) return null;
    return saved.choice === "accepted" ? "accepted" : "rejected";
  } catch {
    return null;
  }
}

/** Saves the answer, then turns analytics on, or off if it was running. */
export function saveChoice(choice: Choice) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ choice, time: Date.now() }));
  } catch {
    // Storage is blocked. The answer still applies to this page.
  }
  if (choice === "accepted") {
    startAnalytics();
    return;
  }
  const wasRunning = started;
  // Google's own off switch, so nothing more is sent before the reload.
  Object.assign(window, { [`ga-disable-${GA4_ID}`]: true });
  deleteAnalyticsCookies();
  // Google's code can't be unloaded, so a fresh page is the only clean stop.
  if (wasRunning) location.reload();
}

let started = false;

/**
 * Loads Google Tag Manager. Only call this once the visitor has accepted:
 * nothing reaches Google before then. Runs on the live site only, so test
 * addresses don't count as visits.
 */
export function startAnalytics() {
  if (started || !GTM_ID || location.hostname !== new URL(SITE_URL).hostname) {
    return;
  }
  started = true;

  const dataLayer = (window.dataLayer ??= []);
  // Google only reads consent commands sent as an `arguments` object.
  function gtag(..._command: unknown[]) {
    dataLayer.push(arguments);
  }
  // The banner only asks about statistics, so advertising stays off.
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.append(script);
}

/** Google Analytics sets its cookies on the widest domain it can. */
export function deleteAnalyticsCookies() {
  const parts = location.hostname.split(".");
  const domains = parts.map((_, i) => `; domain=${parts.slice(i).join(".")}`);
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_ga")) continue;
    for (const domain of ["", ...domains]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}
