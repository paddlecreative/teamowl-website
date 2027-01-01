import { handleContact } from "./contact.ts";
import type { ContactEnv } from "./contact.ts";

interface Env extends ContactEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const MAIN_HOST = "www.teamowl.co.uk";
const REDIRECT_HOSTS = new Set(["teamowl.co.uk"]);

/**
 * Sends teamowl.co.uk to www.teamowl.co.uk, answers the contact form, then
 * serves the built site.
 */
export default {
  fetch(request: Request, env: Env): Response | Promise<Response> {
    const url = new URL(request.url);
    const insecure = url.hostname === MAIN_HOST && url.protocol === "http:";

    if (REDIRECT_HOSTS.has(url.hostname) || insecure) {
      url.protocol = "https:";
      url.hostname = MAIN_HOST;
      return Response.redirect(url.href, 301);
    }

    if (url.pathname === "/api/contact") return handleContact(request, env);

    return env.ASSETS.fetch(request);
  },
};
