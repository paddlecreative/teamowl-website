import { SITE_URL } from "../consts.ts";

const body = [
  "Hello,",
  "",
  "I came across TeamOwl and thought of you. It's one app for swim school bookings, lesson fees, teachers and safety paperwork.",
  "",
  `${SITE_URL}/swimming/schools/`,
].join("\r\n");

/** Opens an email for a parent to send to their swim school. */
export const SHARE_URL = `mailto:?subject=${encodeURIComponent("Have you seen TeamOwl?")}&body=${encodeURIComponent(body)}`;
