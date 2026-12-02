import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Bảo vệ /admin bằng Basic Auth (trình duyệt tự hiện hộp đăng nhập). */
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export function proxy(req: NextRequest) {
  const pass = process.env.ADMIN_PASSWORD;
  if (!pass) {
    return new NextResponse("Chưa cấu hình ADMIN_PASSWORD trên server.", { status: 503 });
  }
  const header = req.headers.get("authorization");
  if (header?.startsWith("Basic ")) {
    try {
      const bytes = Uint8Array.from(atob(header.slice(6)), (c) => c.charCodeAt(0));
      const decoded = new TextDecoder().decode(bytes);
      const given = decoded.slice(decoded.indexOf(":") + 1);
      if (safeEqual(given, pass)) return NextResponse.next();
    } catch {
      /* rơi xuống 401 */
    }
  }
  return new NextResponse("Cần đăng nhập.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Wedding Admin", charset="UTF-8"' },
  });
}

export const config = { matcher: ["/admin/:path*"] };
