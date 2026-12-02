"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ACCOUNTS } from "@/lib/config";
import { img } from "@/lib/media";

type Star = { left: number; top: number; s: number; t: number; d: number };

const vars = (o: Record<string, string | number>) => o as CSSProperties;

function copyText(text: string, done: () => void) {
  const fallback = () => {
    const t = document.createElement("textarea");
    t.value = text;
    t.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(t);
    t.select();
    try {
      if (document.execCommand("copy")) done();
    } catch {
      /* bỏ qua */
    }
    document.body.removeChild(t);
  };
  try {
    navigator.clipboard.writeText(text).then(done, fallback);
  } catch {
    fallback();
  }
}

export default function GiftBox() {
  const [stars, setStars] = useState<Star[]>([]);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  // Sao lấp lánh ngẫu nhiên: tạo sau khi mount để không lệch giữa server và client
  useEffect(() => {
    setStars(
      Array.from({ length: 16 }, () => ({
        left: 6 + Math.random() * 88,
        top: 6 + Math.random() * 88,
        s: 6 + Math.random() * 10,
        t: 2.4 + Math.random() * 3,
        d: -Math.random() * 5,
      }))
    );
  }, []);

  const show = (from: HTMLElement) => {
    opener.current = from;
    setOpen(true);
    setTimeout(() => closeBtn.current?.focus(), 50);
  };
  const close = () => {
    setOpen(false);
    opener.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const trigger = {
    role: "button",
    tabIndex: 0,
    "aria-label": "Gửi quà mừng",
    onClick: (e: React.MouseEvent<HTMLElement>) => show(e.currentTarget),
    onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        show(e.currentTarget);
      }
    },
  } as const;

  return (
    <section className="lx" aria-label="Gửi quà mừng">
      <div className="scene" id="scene" role="group" aria-label="Hai phong bao lì xì cưới">
        <div className="glow"></div>

        <svg className="defs" aria-hidden="true">
          <defs>
            <linearGradient id="lx-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff0b8" />
              <stop offset=".5" stopColor="#f0cf7a" />
              <stop offset="1" stopColor="#c99a3b" />
            </linearGradient>
            <linearGradient id="lx-red" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#a8121a" />
              <stop offset="1" stopColor="#760a12" />
            </linearGradient>
          </defs>
        </svg>

        {/* Phong bao 1: huy hiệu tròn */}
        <div className="float" style={vars({ "--r": "-6deg", "--t": "5.2s", "--d": "0s" })}>
          <div className="env" {...trigger}>
            <svg viewBox="0 0 100 205" aria-hidden="true">
              <rect width="100" height="205" rx="4" fill="url(#lx-red)" />
              <circle cx="50" cy="78" r="33" fill="none" stroke="url(#lx-gold)" strokeWidth="1.2" />
              <circle cx="50" cy="78" r="29.5" fill="none" stroke="url(#lx-gold)" strokeWidth="2.6" strokeDasharray="1.4 2.4" />
              <circle cx="50" cy="78" r="22" fill="url(#lx-gold)" />
              <text x="50" y="90" textAnchor="middle" fontSize="31" fontWeight="900" fill="#8f0d15"
                fontFamily="'Noto Serif SC','Songti SC','STSong','SimSun',serif">囍</text>
              <rect x="44" y="124" width="12" height="38" fill="none" stroke="url(#lx-gold)" strokeWidth=".9" />
              <path d="M47 130h6M47 136h6M47 142h6M47 148h6M47 154h6" stroke="url(#lx-gold)" strokeWidth=".8" />
              <text x="50" y="186" textAnchor="middle" fontSize="7" letterSpacing="1.6" fill="url(#lx-gold)"
                fontFamily="system-ui,sans-serif">WEDDING</text>
            </svg>
          </div>
        </div>

        {/* Phong bao 2: chữ Hỷ lớn và họa tiết hoa */}
        <div className="float" style={vars({ "--r": "6deg", "--t": "6s", "--d": "-1.8s" })}>
          <div className="env" {...trigger}>
            <svg viewBox="0 0 100 205" aria-hidden="true">
              <rect width="100" height="205" rx="4" fill="url(#lx-red)" />
              <text x="50" y="82" textAnchor="middle" fontSize="58" fontWeight="900" fill="url(#lx-gold)"
                fontFamily="'Noto Serif SC','Songti SC','STSong','SimSun',serif">囍</text>
              <text x="50" y="108" textAnchor="middle" fontSize="7" letterSpacing="1.6" fill="url(#lx-gold)"
                fontFamily="system-ui,sans-serif">WEDDING</text>
              <g fill="none" stroke="url(#lx-gold)" strokeWidth="1.3" strokeLinecap="round">
                <path d="M100 205 C78 204 62 192 64 174 C66 162 80 160 83 170 C85 178 76 182 73 176" />
                <path d="M100 168 C90 166 84 158 88 150 C91 144 99 146 98 152" />
                <path d="M64 205 C66 198 70 194 76 192" />
                <path d="M100 138 C95 136 92 132 94 128" />
              </g>
              <g fill="url(#lx-gold)">
                <circle cx="84" cy="150" r="3" /><circle cx="62" cy="180" r="2.6" />
                <circle cx="93" cy="184" r="2.2" /><circle cx="76" cy="168" r="1.8" />
              </g>
            </svg>
          </div>
        </div>

        <div className="hint" {...trigger}>Nhấn để gửi quà mừng</div>

        {stars.map((st, i) => (
          <i
            key={i}
            className="star"
            style={vars({ left: `${st.left}%`, top: `${st.top}%`, "--s": `${st.s}px`, "--t": `${st.t}s`, "--d": `${st.d}s` })}
          />
        ))}
      </div>

      <div className={`modal${open ? " open" : ""}`} id="modal" aria-hidden={!open}>
        <div className="backdrop" onClick={close}></div>
        <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <button className="close" type="button" aria-label="Đóng" ref={closeBtn} onClick={close}>×</button>
          <h2 id="modal-title">Gửi quà mừng</h2>
          <p className="note">Quét mã QR hoặc chuyển khoản theo thông tin bên dưới</p>
          <div className="cards">
            {ACCOUNTS.map((a) => (
              <div className="acct" key={a.number}>
                <div className="role">{a.role}</div>
                <div className="name">{a.name}</div>
                <div className="qr">
                  <img src={img(a.qrImage, 400)} width={150} height={150} alt={`Mã QR ${a.role}`} />
                </div>
                <div className="bank">{a.bank}</div>
                <div className="num">{a.number}</div>
                <button
                  type="button"
                  onClick={() =>
                    copyText(a.number, () => {
                      setCopied(a.number);
                      setTimeout(() => setCopied(null), 1500);
                    })
                  }
                >
                  {copied === a.number ? "Đã sao chép" : "Sao chép"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
