import { NextResponse } from "next/server";
import {
  db,
  hasDb,
  hasSheet,
  NOTIFY,
  prepEmail,
  rateLimited,
  sendEmail,
  toSheet,
  verifyTurnstile,
} from "@/lib/server";

const str = (v: unknown, max = 300) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null;
  if (rateLimited(ip || "unknown")) {
    return NextResponse.json(
      { error: "Too many attempts. Please wait a few minutes." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "We couldn't read your details." },
      { status: 400 },
    );
  }

  // Never accept a lead we can't store or forward.
  if (!hasDb && !hasSheet && !process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: "Booking isn't switched on yet." },
      { status: 503 },
    );
  }

  // Honeypot: pretend success for bots.
  if (str(body.hp)) return NextResponse.json({ ok: true, id: null });

  if (!(await verifyTurnstile(str(body.turnstile, 2048) || undefined, ip))) {
    return NextResponse.json(
      { error: "We couldn't verify the form." },
      { status: 400 },
    );
  }

  const lead = {
    full_name: str(body.name, 120),
    email: str(body.email, 200).toLowerCase(),
    company: str(body.company, 160),
    website: str(body.website, 200),
    business_function: str(body.fn, 80),
    challenge: str(body.challenge, 300),
    monthly_cost_range: str(body.cost, 40) || null,
    company_location: str(body.location, 60) || "Not given",
    fit_confirmed: true,
    source_section: str(body.source, 40) || "direct",
    utm_source: str((body.utm as Record<string, unknown>)?.source, 100) || null,
    utm_medium: str((body.utm as Record<string, unknown>)?.medium, 100) || null,
    utm_campaign:
      str((body.utm as Record<string, unknown>)?.campaign, 100) || null,
  };

  if (
    !lead.full_name ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) ||
    !lead.company ||
    !lead.website ||
    !lead.business_function ||
    !lead.challenge
  ) {
    return NextResponse.json(
      { error: "Some required details are missing." },
      { status: 400 },
    );
  }

  const freeMail =
    /@(gmail|yahoo|hotmail|outlook|aol|icloud|proton|protonmail|live|msn)\./i.test(
      lead.email,
    );
  let id: string | null = null;

  if (hasDb) {
    try {
      const rows = await db("discovery_leads", {
        method: "POST",
        prefer: "return=representation",
        body: JSON.stringify({ ...lead, personal_email: freeMail }),
      });
      id = rows?.[0]?.id ?? null;
    } catch (e) {
      console.error(e);
      return NextResponse.json(
        { error: "We couldn't save your details." },
        { status: 500 },
      );
    }
  }
  if (!id) id = crypto.randomUUID();

  const savedToSheet = await toSheet({
    action: "add",
    lead: {
      received: new Date().toISOString(),
      id,
      name: lead.full_name,
      email: lead.email,
      personalEmail: freeMail,
      company: lead.company,
      website: lead.website,
      location: lead.company_location,
      fn: lead.business_function,
      challenge: lead.challenge,
      cost: lead.monthly_cost_range || "",
      source: lead.source_section,
      utmSource: lead.utm_source || "",
      utmMedium: lead.utm_medium || "",
      utmCampaign: lead.utm_campaign || "",
    },
  });
  if (!hasDb && !savedToSheet) {
    console.warn("[lead not stored in a database or sheet; email only]", lead.email);
  }

  const first = lead.full_name.split(" ")[0];
  await Promise.all([
    sendEmail({
      to: NOTIFY,
      replyTo: lead.email,
      subject: `${lead.company_location === "United States" ? "New discovery lead" : "New international lead"}: ${lead.company} (${lead.business_function})`,
      text: [
        `Name: ${lead.full_name}`,
        `Email: ${lead.email}${freeMail ? " (personal domain)" : ""}`,
        `Company: ${lead.company}`,
        `Website: ${lead.website}`,
        `Function: ${lead.business_function}`,
        `Challenge: ${lead.challenge}`,
        `Monthly cost: ${lead.monthly_cost_range || "not given"}`,
        `Based in: ${lead.company_location}`,
        `Came from: ${lead.source_section}${lead.utm_source ? `, utm ${lead.utm_source}/${lead.utm_medium}/${lead.utm_campaign}` : ""}`,
      ].join("\n"),
    }),
    sendEmail({
      to: lead.email,
      subject: "Your discovery call with ProVerv Consulting",
      text: prepEmail(first, true),
    }),
  ]);

  return NextResponse.json({ ok: true, id });
}
