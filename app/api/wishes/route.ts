import { NextResponse } from "next/server";
import { query, type Wish } from "@/lib/db";

export const dynamic = "force-dynamic";

/** Danh sách lời chúc hiện ngoài thiệp: người tham dự hoặc người có để lại lời nhắn. */
export async function GET() {
  try {
    const rows = await query<Wish>`
      select id, name, note from rsvps
      where attend = true or note <> ''
      order by created_at desc
      limit 200`;
    return NextResponse.json(rows, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("wishes failed", e);
    return NextResponse.json([], { status: 200 });
  }
}
