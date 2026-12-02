"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { img } from "@/lib/media";
import type { Wish } from "@/lib/db";

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-label="Đã xác nhận" role="img">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m-1.2 14.4-4-4 1.4-1.4 2.6 2.6 5-5 1.4 1.4z"
      />
    </svg>
  );
}

export default function Rsvp() {
  const [attend, setAttend] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState(1);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ text: string; err: boolean }>({ text: "", err: false });
  const [wishes, setWishes] = useState<Wish[]>([]);

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/wishes", { cache: "no-store" });
      if (r.ok) setWishes(await r.json());
    } catch {
      /* không tải được danh sách thì thôi, form vẫn dùng được */
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const fd = new FormData(f);
    const name = String(fd.get("name") ?? "").trim();
    if (!name) {
      setMsg({ text: "Vui lòng nhập tên của bạn.", err: true });
      (f.elements.namedItem("name") as HTMLInputElement | null)?.focus();
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          attend,
          guests: attend === "no" ? 0 : guests,
          note: String(fd.get("note") ?? "").trim(),
          website: String(fd.get("website") ?? ""),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "");
      setMsg({ text: "Đã gửi xác nhận. Cảm ơn bạn!", err: false });
      f.reset();
      setAttend("yes");
      setGuests(1);
      load();
    } catch (err) {
      setMsg({
        text: err instanceof Error && err.message ? err.message : "Chưa gửi được, bạn thử lại nhé.",
        err: true,
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      className="rsvp relative"
      style={{ backgroundImage: `url(${img("images/album/BDC_9632.jpg", 1600)})` }}
      id="rsvp"
    >
      <div className="cover text-white!"></div>
      <form id="rsvpForm" onSubmit={onSubmit} noValidate>
        <h2>Bạn sẽ đến chứ</h2>

        <label htmlFor="name">Tên của bạn</label>
        <input id="name" name="name" className="in" required autoComplete="name" maxLength={80} />

        <label htmlFor="attend">Xác nhận</label>
        <select
          id="attend"
          name="attend"
          className="in"
          value={attend}
          onChange={(e) => setAttend(e.target.value as "yes" | "no")}
        >
          <option value="yes">Có ! Tôi sẽ tham dự</option>
          <option value="no">Xin lỗi ! Tôi không tham dự được</option>
        </select>

        <label htmlFor="guests">Số người tham dự</label>
        <select
          id="guests"
          name="guests"
          className="in"
          value={guests}
          disabled={attend === "no"}
          onChange={(e) => setGuests(Number(e.target.value))}
        >
          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>

        <label htmlFor="note">Gửi lời nhắn</label>
        <textarea id="note" name="note" className="in" maxLength={500}></textarea>

        {/* Ô bẫy bot: người thật không thấy, không điền */}
        <div className="hp" aria-hidden="true">
          <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>

        <button className="btn" type="submit" disabled={busy}>
          {busy ? "Đang gửi…" : "Gửi xác nhận"}
        </button>
        <p className={`msg${msg.err ? " err" : ""}`} role="status" aria-live="polite">{msg.text}</p>

        <div className="wishes" aria-label="Lời chúc">
          {wishes.map((w) => (
            <div className="wish" key={w.id}>
              <b>{w.name}<CheckIcon /></b>
              {w.note && <i>{w.note}</i>}
            </div>
          ))}
        </div>
      </form>
    </section>
  );
}
