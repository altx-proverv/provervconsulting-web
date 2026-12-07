import "server-only";

const SB_URL = process.env.SUPABASE_URL;
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const RESEND = process.env.RESEND_API_KEY;
export const FROM = process.env.LEAD_FROM_EMAIL || "ProVerv Consulting <hello@send.proverv.com>";
export const REPLY_TO = "support@proverv.com";
// Everyone who receives the "New discovery lead" alert.
export const NOTIFY = ["support@proverv.com", "sreeyoga@proverv.com"];

export const hasDb = Boolean(SB_URL && SB_KEY);

// Google Sheet lead log (Apps Script web app in google-sheet/Code.gs).
// Set LEADS_SHEET_URL (the web app URL) and LEADS_SHEET_TOKEN (the TOKEN in the script) in Vercel.
const SHEET_URL = process.env.LEADS_SHEET_URL || "";
const SHEET_TOKEN = process.env.LEADS_SHEET_TOKEN || "";
export const hasSheet = Boolean(SHEET_URL && SHEET_TOKEN);

export async function toSheet(payload: Record<string, unknown>) {
  if (!hasSheet) return false;
  try {
    const res = await fetch(SHEET_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, token: SHEET_TOKEN }),
      redirect: "follow",
      cache: "no-store",
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!data.ok) console.error("Sheet write failed", res.status, data.error);
    return Boolean(data.ok);
  } catch (e) {
    console.error("Sheet write error", e);
    return false;
  }
}

export async function db(path: string, init: RequestInit & { prefer?: string } = {}) {
  if (!SB_URL || !SB_KEY) throw new Error("Database not configured");
  const res = await fetch(`${SB_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: SB_KEY,
      Authorization: `Bearer ${SB_KEY}`,
      "Content-Type": "application/json",
      ...(init.prefer ? { Prefer: init.prefer } : {}),
      ...init.headers,
    },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

export async function sendEmail(msg: { to: string | string[]; subject: string; text: string; replyTo?: string }) {
  if (!RESEND) {
    console.warn("[email skipped: RESEND_API_KEY not set]", msg.subject);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: Array.isArray(msg.to) ? msg.to : [msg.to], subject: msg.subject, text: msg.text, reply_to: msg.replyTo || REPLY_TO }),
  });
  if (!res.ok) console.error("Resend error", res.status, await res.text());
}

export async function verifyTurnstile(token: string | undefined, ip: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const data = (await res.json()) as { success?: boolean };
  return Boolean(data.success);
}

const hits = new Map<string, number[]>();
export function rateLimited(key: string, max = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  return list.length > max;
}

export function prepEmail(firstName: string, calendly: boolean) {
  return `Hi ${firstName},

Thanks for reaching out to ProVerv Consulting.${calendly ? " If you haven't picked a time yet, you can do that from the same page." : " We'll be in touch within one business day with times for your discovery call."}

To get the most from the call, it helps to bring:
- A rough picture of how the function runs today: the people, tools and main steps involved
- What it costs you, even approximately: headcount, tools, vendors
- The one problem you'd most like to fix

The call is free and there's no obligation. Before it ends, we'll tell you honestly whether an Audit makes sense for you.

ProVerv Consulting
support@proverv.com
https://www.provervconsulting.com`;
}
