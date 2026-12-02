import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  // Ô ẩn "website": người thật không điền, bot thường điền -> giả vờ thành công, không lưu.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim().slice(0, 80);
  const note = String(body.note ?? "").trim().slice(0, 500);
  const attend = body.attend === "yes";
  if (!name) return NextResponse.json({ error: "Vui lòng nhập tên của bạn." }, { status: 400 });

  let guests = Math.round(Number(body.guests));
  if (!attend) guests = 0;
  else if (!Number.isFinite(guests) || guests < 1) guests = 1;
  else if (guests > 10) guests = 10;

  try {
    const sql = await db();
    await sql`insert into rsvps (name, attend, guests, note) values (${name}, ${attend}, ${guests}, ${note})`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("rsvp insert failed", e);
    return NextResponse.json({ error: "Chưa gửi được, bạn thử lại nhé." }, { status: 500 });
  }
}
