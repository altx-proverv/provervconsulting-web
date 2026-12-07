import { NextResponse } from "next/server";
import { db, hasDb, toSheet } from "@/lib/server";

export async function POST(req: Request) {
  let id = "";
  try {
    const body = JSON.parse(await req.text());
    id = typeof body.id === "string" ? body.id : "";
  } catch {}
  if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ ok: true });
  await toSheet({ action: "booked", id });
  if (!hasDb) return NextResponse.json({ ok: true });
  try {
    await db(`discovery_leads?id=eq.${id}&booked_at=is.null`, {
      method: "PATCH",
      body: JSON.stringify({ booked_at: new Date().toISOString() }),
    });
  } catch (e) {
    console.error(e);
  }
  return NextResponse.json({ ok: true });
}
