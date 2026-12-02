"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GALLERY } from "@/lib/config";
import { img } from "@/lib/media";

const GAP = 15;
const FALLBACK = [3 / 4, 2 / 3, 4 / 5, 1, 3 / 4, 5 / 4, 2 / 3, 4 / 5];

/** Chia ảnh vào n cột sao cho tổng chiều cao các cột gần bằng nhau. */
function partition(n: number, hs: number[]): number[][] {
  const cols = Array.from({ length: n }, () => ({ idx: [] as number[], h: 0 }));
  hs.forEach((h, i) => {
    const c = cols.reduce((a, b) => (b.h < a.h ? b : a));
    c.idx.push(i);
    c.h += h + GAP;
  });
  const spread = () => {
    const t = cols.map((c) => c.h);
    return Math.max(...t) - Math.min(...t);
  };
  for (let it = 0; it < 300; it++) {
    let best = spread();
    let mv: [number, number, number, number | null] | null = null;
    for (let a = 0; a < n; a++)
      for (let b = 0; b < n; b++) {
        if (a === b) continue;
        for (const i of cols[a].idx) {
          cols[a].h -= hs[i] + GAP;
          cols[b].h += hs[i] + GAP;
          if (cols[a].idx.length > 1 && spread() < best - 1e-6) {
            best = spread();
            mv = [a, b, i, null];
          }
          cols[a].h += hs[i] + GAP;
          cols[b].h -= hs[i] + GAP;
          for (const j of cols[b].idx) {
            const d = hs[j] - hs[i];
            cols[a].h += d;
            cols[b].h -= d;
            if (spread() < best - 1e-6) {
              best = spread();
              mv = [a, b, i, j];
            }
            cols[a].h -= d;
            cols[b].h += d;
          }
        }
      }
    if (!mv) break;
    const [a, b, i, j] = mv;
    const ca = cols[a];
    const cb = cols[b];
    ca.idx = ca.idx.filter((x) => x !== i);
    cb.idx.push(i);
    ca.h -= hs[i] + GAP;
    cb.h += hs[i] + GAP;
    if (j !== null) {
      cb.idx = cb.idx.filter((x) => x !== j);
      ca.idx.push(j);
      cb.h -= hs[j] + GAP;
      ca.h += hs[j] + GAP;
    }
  }
  return cols.map((c) => c.idx.sort((x, y) => x - y));
}

export default function Gallery() {
  const rootRef = useRef<HTMLElement>(null);
  const colEls = useRef<(HTMLDivElement | null)[]>([]);
  const heights = useRef<number[]>([]);

  const [ars, setArs] = useState<number[]>(() => GALLERY.map((_, i) => FALLBACK[i % FALLBACK.length]));
  const [ready, setReady] = useState(false);
  const [n, setN] = useState(2);
  const [colW, setColW] = useState(160);

  // Lightbox
  const [isOpen, setIsOpen] = useState(false);
  const [cur, setCur] = useState(0);
  const [fade, setFade] = useState(false);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const sx = useRef<number | null>(null);

  // 1) Đo tỉ lệ thật của từng ảnh (tải nền), rồi mới hiện ảnh để cột không bị nhảy
  useEffect(() => {
    let alive = true;
    let left = GALLERY.length;
    const next = [...ars];
    const done = () => {
      if (!alive) return;
      setArs([...next]);
      setReady(true);
    };
    const timeout = setTimeout(done, 4000);
    GALLERY.forEach((f, i) => {
      const im = new Image();
      im.onload = () => {
        next[i] = im.naturalWidth / im.naturalHeight;
        if (--left === 0) {
          clearTimeout(timeout);
          done();
        }
      };
      im.onerror = () => {
        if (--left === 0) {
          clearTimeout(timeout);
          done();
        }
      };
      im.src = img(f, 800);
    });
    return () => {
      alive = false;
      clearTimeout(timeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 2) Số cột + bề rộng cột theo màn hình
  useEffect(() => {
    const measure = () => {
      const root = rootRef.current;
      if (!root) return;
      const w = window.innerWidth;
      const nn = w >= 1100 ? 4 : w >= 700 ? 3 : 2;
      const cs = getComputedStyle(root);
      const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      setN(nn);
      setColW((root.clientWidth - pad - GAP * (nn - 1)) / nn);
    };
    measure();
    let t: number;
    const onResize = () => {
      clearTimeout(t);
      t = window.setTimeout(measure, 120);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const groups = useMemo(() => partition(n, ars.map((a) => colW / a)), [n, colW, ars]);

  // 3) Cột ngắn hơn trượt theo lúc cuộn để hai bên luôn được lấp đầy
  const update = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;
    const r = root.getBoundingClientRect();
    const range = r.height - window.innerHeight;
    const p =
      range > 0
        ? Math.min(1, Math.max(0, -r.top / range))
        : Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height)));
    const hs = heights.current;
    const maxH = Math.max(0, ...hs);
    colEls.current.forEach((c, i) => {
      if (!c) return;
      const d = maxH - (hs[i] ?? 0);
      c.style.transform = d > 1 ? `translate3d(0,${(d * p).toFixed(1)}px,0)` : "";
    });
  }, []);

  useEffect(() => {
    colEls.current.length = groups.length;
    heights.current = colEls.current.map((c) => c?.offsetHeight ?? 0);
    update();
  }, [groups, update]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        update();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [update]);

  // ---- Lightbox ----
  const go = useCallback(
    (i: number) => {
      const target = (i + GALLERY.length) % GALLERY.length;
      setFade(true);
      setTimeout(() => {
        setCur(target);
        setFade(false);
      }, 120);
    },
    []
  );

  const openLB = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setCur(i);
    setFade(false);
    setIsOpen(true);
  };
  const closeLB = useCallback(() => {
    setIsOpen(false);
    lastFocus.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("lb-open", isOpen);
    if (!isOpen) return;
    closeBtn.current?.focus();
    [cur - 1, cur + 1].forEach((k) => {
      new Image().src = img(GALLERY[(k + GALLERY.length) % GALLERY.length], 1800);
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLB();
      else if (e.key === "ArrowLeft") go(cur - 1);
      else if (e.key === "ArrowRight") go(cur + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("lb-open");
    };
  }, [isOpen, cur, go, closeLB]);

  return (
    <>
      <section className="gallery relative" id="gallery" aria-label="Album ảnh cưới" ref={rootRef}>
        {groups.map((g, ci) => (
          <div
            className="gal-col"
            key={ci}
            ref={(el) => {
              colEls.current[ci] = el;
            }}
          >
            {g.map((i) => (
              <figure
                key={i}
                className="ph"
                style={{ aspectRatio: ars[i] }}
                tabIndex={0}
                role="button"
                aria-label={`Xem ảnh ${i + 1}`}
                onClick={() => openLB(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLB(i);
                  }
                }}
              >
                {ready && <img src={img(GALLERY[i], 800)} alt="" decoding="async" loading="lazy" />}
              </figure>
            ))}
          </div>
        ))}
      </section>

      <div
        className={`lb${isOpen ? " on" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Xem ảnh"
        onClick={(e) => {
          const t = e.target as HTMLElement;
          if (e.target === e.currentTarget || t.classList.contains("lb-stage")) closeLB();
        }}
        onTouchStart={(e) => {
          sx.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (sx.current === null) return;
          const dx = e.changedTouches[0].clientX - sx.current;
          sx.current = null;
          if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
        }}
      >
        <div className="lb-stage">
          {isOpen && <img className={`lb-img${fade ? " fade" : ""}`} src={img(GALLERY[cur], 1800)} alt="" />}
        </div>
        <button className="lb-close" aria-label="Đóng" ref={closeBtn} onClick={closeLB}>✕</button>
        <button className="lb-prev" aria-label="Ảnh trước" onClick={(e) => { e.stopPropagation(); go(cur - 1); }}>‹</button>
        <button className="lb-next" aria-label="Ảnh sau" onClick={(e) => { e.stopPropagation(); go(cur + 1); }}>›</button>
        <div className="lb-count">{cur + 1} / {GALLERY.length}</div>
      </div>
    </>
  );
}
