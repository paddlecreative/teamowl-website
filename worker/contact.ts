/**
 * The contact form. Checks each message for spam, then emails it to us through
 * Resend. The keys are secrets, added in Cloudflare and never in this repo.
 */
export interface ContactEnv {
  /** Sends the email. Without it, the form uses the visitor's email app. */
  RESEND_API_KEY?: string;
  /** Both are needed for Cloudflare's "are you human" check. */
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_LIMIT?: {
    limit(options: { key: string }): Promise<{ success: boolean }>;
  };
}

const TO = "hello@teamowl.co.uk";
const FROM = "TeamOwl website <website@mail.teamowl.co.uk>";
/** Nobody fills in the form faster than this. */
const MIN_ELAPSED = 3000;
const MAX_BYTES = 50_000;
const LIMITS = {
  name: 100,
  email: 254,
  school: 150,
  swimmers: 50,
  message: 5000,
};
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

const reply = (body: object, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

async function passesTurnstile(
  token: string,
  secret: string,
  ip: string,
): Promise<boolean> {
  if (!token || token.length > 2048) return false;
  const answer = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token, remoteip: ip }),
    },
  );
  const result: { success?: boolean } = await answer.json();
  return result.success === true;
}

export async function handleContact(
  request: Request,
  env: ContactEnv,
): Promise<Response> {
  const hasTurnstile = Boolean(
    env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY,
  );

  // The form asks this first, to learn how it should send.
  if (request.method === "GET") {
    return reply({
      ready: Boolean(env.RESEND_API_KEY),
      siteKey: hasTurnstile ? env.TURNSTILE_SITE_KEY : undefined,
    });
  }
  if (request.method !== "POST") return reply({ error: "method" }, 405);
  if (!env.RESEND_API_KEY) return reply({ error: "not-ready" }, 503);

  // Only our own pages may send.
  if (request.headers.get("Origin") !== new URL(request.url).origin) {
    return reply({ error: "origin" }, 403);
  }
  if (Number(request.headers.get("Content-Length") ?? 0) > MAX_BYTES) {
    return reply({ error: "too-long" }, 413);
  }

  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  if (env.CONTACT_LIMIT) {
    const { success } = await env.CONTACT_LIMIT.limit({ key: ip });
    if (!success) return reply({ error: "too-many" }, 429);
  }

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return reply({ error: "form" }, 400);
  }
  const read = (name: string) => {
    const value = data.get(name);
    return typeof value === "string" ? value.trim() : "";
  };

  // A bot filled in the hidden box. Say thanks, so it doesn't try again.
  if (read("website")) return reply({ ok: true });
  if (!(Number(read("elapsed")) >= MIN_ELAPSED)) {
    return reply({ error: "too-fast" }, 400);
  }

  const fields = {
    name: read("name").replace(/\s+/g, " "),
    email: read("email"),
    school: read("school").replace(/\s+/g, " "),
    swimmers: read("swimmers").replace(/\s+/g, " "),
    message: read("message"),
  };
  const tooLong = (Object.keys(LIMITS) as (keyof typeof LIMITS)[]).some(
    (key) => fields[key].length > LIMITS[key],
  );
  if (tooLong || !fields.name || !fields.message || !EMAIL.test(fields.email)) {
    return reply({ error: "fields" }, 400);
  }

  try {
    if (
      hasTurnstile &&
      !(await passesTurnstile(
        read("cf-turnstile-response"),
        env.TURNSTILE_SECRET_KEY ?? "",
        ip,
      ))
    ) {
      return reply({ error: "turnstile" }, 403);
    }

    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: fields.email,
        subject: `Website message from ${fields.school || fields.name}`,
        text: [
          fields.message,
          "",
          `Name: ${fields.name}`,
          `Email: ${fields.email}`,
          `Swim school or club: ${fields.school || "Not given"}`,
          `Active swimmers: ${fields.swimmers || "Not given"}`,
        ].join("\n"),
      }),
    });
    if (!sent.ok) {
      console.error("Resend refused a contact message", sent.status);
      return reply({ error: "send" }, 502);
    }
  } catch (error) {
    console.error("Contact message failed", error);
    return reply({ error: "send" }, 502);
  }

  return reply({ ok: true });
}
