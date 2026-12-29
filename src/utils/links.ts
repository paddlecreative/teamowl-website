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
 * is added to `src/pages`, the link points at it with no other change. Page
 * links always end in a slash, to match the sitemap. Anchors and full addresses
 * are left alone.
 */
export function pageHref(href: string): string {
  if (!href.startsWith("/")) return href;
  const [, address, rest] = href.match(/^([^?#]*)(.*)$/) ?? [];
  const path = address.replace(/\/+$/, "") || "/";
  if (!pages.has(path)) return EARLY_ACCESS_URL;
  return `${path === "/" ? "" : path}/${rest}`;
}
