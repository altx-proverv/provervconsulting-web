import { NextResponse } from "next/server";
import { db, hasDb, sendEmail } from "@/lib/server";
import { site } from "@/content/site";

// Runs daily (vercel.json). Sends one reminder to qualified leads who
// submitted the form more than 24 hours ago and haven't booked.
export async function GET(req: Request) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const calendly = site.calendly;
  if (!hasDb || !calendly) return NextResponse.json({ sent: 0 });

  const cutoff = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const leads: { id: string; full_name: string; email: string }[] = await db(
    `discovery_leads?select=id,full_name,email&fit_confirmed=is.true&booked_at=is.null&reminder_sent_at=is.null&created_at=lt.${cutoff}&limit=50`
  );

  for (const l of leads) {
    await sendEmail({
      to: l.email,
      subject: "Still want to talk about your operations?",
      text: `Hi ${l.full_name.split(" ")[0]},

You started booking a free discovery call with ProVerv Consulting but didn't pick a time. If you'd still like to talk, choose a slot here:

${calendly}

If now isn't the right time, no need to reply. This is the only reminder we'll send.

ProVerv Consulting
support@proverv.com`,
    });
    await db(`discovery_leads?id=eq.${l.id}`, {
      method: "PATCH",
      body: JSON.stringify({ reminder_sent_at: new Date().toISOString() }),
    });
  }
  return NextResponse.json({ sent: leads.length });
}
