import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const sql = await db();
    await sql`
      insert into stats (key, value) values ('views', 1)
      on conflict (key) do update set value = stats.value + 1`;
  } catch (e) {
    console.error("view failed", e);
  }
  return NextResponse.json({ ok: true });
}
