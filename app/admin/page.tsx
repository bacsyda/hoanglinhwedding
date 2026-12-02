import Link from "next/link";
import type { Metadata } from "next";
import { query, type Rsvp } from "@/lib/db";
import { img } from "@/lib/media";
import { deleteRsvp } from "./actions";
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

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const { tab: t } = await searchParams;
  const tab: Tab = t === "yes" || t === "no" ? t : "all";

  const [rows, [summary], views] = await Promise.all([
    query<Rsvp>`select * from rsvps order by created_at desc`,
    query<{ total: number; yes_count: number; no_count: number; guests: number }>`select
          count(*)::int                                          as total,
          count(*) filter (where attend)::int                    as yes_count,
          count(*) filter (where not attend)::int                as no_count,
          coalesce(sum(guests) filter (where attend), 0)::int    as guests
        from rsvps`,
    query<{ v: number }>`select value::int as v from stats where key = 'views'`,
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
        </div>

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
