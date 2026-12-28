import { EARLY_ACCESS_URL } from "../consts.ts";

const pages = new Set(
  Object.keys(import.meta.glob("/src/pages/**/*.astro")).map((file) =>
    file
      .replace("/src/pages", "")
      .replace(/(\/index)?\.astro$/, "")
      .replace(/^$/, "/"),
  ),
);

/**
 * Sends a link to the early access page until its own page exists. Once the page
 * is added to `src/pages`, the link points at it with no other change. Anchors
 * and full addresses are left alone.
 */
export function pageHref(href: string): string {
  if (!href.startsWith("/")) return href;
  const path = href.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  return pages.has(path) ? href : EARLY_ACCESS_URL;
}
