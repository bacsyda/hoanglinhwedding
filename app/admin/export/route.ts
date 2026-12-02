import { query, type Rsvp } from "@/lib/db";

export const dynamic = "force-dynamic";

const esc = (v: string | number | boolean) => `"${String(v).replace(/"/g, '""')}"`;

export async function GET() {
  const rows = await query<Rsvp>`select * from rsvps order by created_at desc`;
  const head = ["Tên", "Tham dự", "Số người", "Lời nhắn", "Thời gian"].map(esc).join(",");
  const lines = rows.map((r) =>
    [r.name, r.attend ? "Có" : "Không", r.guests, r.note, new Date(r.created_at).toISOString()]
      .map(esc)
      .join(",")
  );
  return new Response("\uFEFF" + [head, ...lines].join("\r\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="rsvp.csv"',
    },
  });
}
