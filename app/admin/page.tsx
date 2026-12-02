import Link from "next/link";
import type { Metadata } from "next";
import { query, type Rsvp } from "@/lib/db";
import { img } from "@/lib/media";
import { getPhones } from "@/lib/settings";
import { deleteRsvp, savePhones } from "./actions";
import DeleteButton from "./DeleteButton";
import "./admin.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Quản lý khách mời", robots: { index: false, follow: false } };

type Tab = "all" | "yes" | "no";

function fmt(d: string) {
  return new Date(d).toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour12: false,
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ tab?: string; panel?: string; saved?: string; err?: string }> }) {
  const { tab: t, panel, saved, err } = await searchParams;
  const infoOpen = panel === "info";
  const tab: Tab = t === "yes" || t === "no" ? t : "all";

  const [rows, [summary], views, phones] = await Promise.all([
    query<Rsvp>`select * from rsvps order by created_at desc`,
    query<{ total: number; yes_count: number; no_count: number; guests: number }>`select
          count(*)::int                                          as total,
          count(*) filter (where attend)::int                    as yes_count,
          count(*) filter (where not attend)::int                as no_count,
          coalesce(sum(guests) filter (where attend), 0)::int    as guests
        from rsvps`,
    query<{ v: number }>`select value::int as v from stats where key = 'views'`,
    getPhones(),
  ]);

  const list = rows.filter((r) => (tab === "yes" ? r.attend : tab === "no" ? !r.attend : true));

  return (
    <div className="adm">
      <header className="adm-hero">
        <img src={img("images/BDC_9865.jpg", 320)} alt="" width={160} height={160} />
        <h1>Thiệp cưới Diệp Linh &amp; Việt Hoàng</h1>
      </header>

      <main className="adm-wrap">
        <section className="adm-stats">
          <Stat label="Lượt xem" value={views[0]?.v ?? 0} tone="blue" />
          <Stat label="Xác nhận" value={summary.total} tone="orange" />
          <Stat label="Tham dự (số người)" value={summary.guests} tone="green" />
          <Stat label="Không tham dự" value={summary.no_count} tone="red" />
        </section>

        <div className="adm-actions">
          <a className="adm-btn" href="/admin/export">⬇ XUẤT CSV</a>
          <Link className="adm-btn alt" href="/" target="_blank">XEM THIỆP</Link>
          <Link className={`adm-btn alt${infoOpen ? " on" : ""}`} href={infoOpen ? "/admin" : "/admin?panel=info"} aria-expanded={infoOpen}>
            THAY ĐỔI THÔNG TIN
          </Link>
        </div>

        {infoOpen && (
          <form action={savePhones} className="adm-phones">
            <h2>Số điện thoại nút “Gọi điện”</h2>
            <div className="adm-phone-row">
              <label>
                Cô dâu <small>(Tư gia nhà gái)</small>
                <input name="bride" defaultValue={phones.bride} inputMode="tel" autoComplete="off" placeholder="0912 345 678" />
              </label>
              <label>
                Chú rể <small>(Tư gia nhà trai)</small>
                <input name="groom" defaultValue={phones.groom} inputMode="tel" autoComplete="off" placeholder="0912 345 678" />
              </label>
              <button type="submit" className="adm-btn">LƯU</button>
            </div>
            {saved === "phone" && <p className="adm-ok">Đã lưu. Thiệp đã cập nhật số mới.</p>}
            {err === "phone" && <p className="adm-err">Số điện thoại không hợp lệ (8–15 chữ số, có thể bắt đầu bằng +). Chưa lưu gì.</p>}
            <p className="adm-hint">Để trống một ô thì nút “Gọi điện” tương ứng sẽ ẩn khỏi thiệp.</p>
          </form>
        )}

        <nav className="adm-tabs" aria-label="Lọc">
          <Link href="/admin" className={tab === "all" ? "on" : ""}>TẤT CẢ</Link>
          <Link href="/admin?tab=yes" className={tab === "yes" ? "on" : ""}>
            THAM DỰ <span className="badge g">{summary.yes_count}</span>
          </Link>
          <Link href="/admin?tab=no" className={tab === "no" ? "on" : ""}>
            KHÔNG <span className="badge r">{summary.no_count}</span>
          </Link>
        </nav>

        {list.length === 0 && <p className="adm-empty">Chưa có xác nhận nào.</p>}

        <ul className="adm-list">
          {list.map((r) => (
            <li key={r.id} className={`adm-card ${r.attend ? "yes" : "no"}`}>
              <div className="adm-main">
                <strong>{r.name}</strong>
                {r.note && <em>{r.note}</em>}
                <div className="adm-meta">
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                    <path fill="currentColor" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8m0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5" />
                  </svg>
                  <span>: {r.guests}</span>
                  <time>{fmt(r.created_at)}</time>
                </div>
              </div>
              <svg className="adm-heart" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-6l-4 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2m8 11 4.2-4.2a2.5 2.5 0 0 0-3.5-3.5L12 7l-.7-.7a2.5 2.5 0 0 0-3.5 3.5z" />
              </svg>
              <form action={deleteRsvp}>
                <input type="hidden" name="id" value={r.id} />
                <DeleteButton />
              </form>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <div className="adm-stat">
      <span className={`ico ${tone}`} aria-hidden="true" />
      <div>
        <small>{label}</small>
        <b>{value}</b>
      </div>
    </div>
  );
}
