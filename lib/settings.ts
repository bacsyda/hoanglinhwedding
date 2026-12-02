import { query } from "@/lib/db";

export type Phones = { bride: string; groom: string };

/** Số điện thoại hiện trên nút "Gọi điện". Chưa cài hoặc lỗi DB -> chuỗi rỗng (ẩn nút). */
export async function getPhones(): Promise<Phones> {
  try {
    const rows = await query<{ key: string; value: string }>`
      select key, value from settings where key in ('phone_bride', 'phone_groom')`;
    const m = Object.fromEntries(rows.map((r) => [r.key, r.value]));
    return { bride: m.phone_bride ?? "", groom: m.phone_groom ?? "" };
  } catch (e) {
    console.error("getPhones failed", e);
    return { bride: "", groom: "" };
  }
}
