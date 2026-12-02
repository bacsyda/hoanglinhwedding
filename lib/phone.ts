/** Chuẩn hoá số điện thoại nhập tay. Trả về: chuỗi sạch, "" nếu để trống, null nếu sai định dạng. */
export function cleanPhone(input: string): string | "" | null {
  const raw = input.trim();
  if (!raw) return "";
  const p = raw.replace(/[\s.\-()]/g, "");
  return /^\+?\d{8,15}$/.test(p) ? p : null;
}

/** Link tel: dạng quốc tế: 0912345678 -> +84912345678 */
export function telHref(p: string): string {
  if (p.startsWith("+")) return `tel:${p}`;
  if (p.startsWith("0")) return `tel:+84${p.slice(1)}`;
  if (p.startsWith("84") && p.length >= 11) return `tel:+${p}`;
  return `tel:${p}`;
}
