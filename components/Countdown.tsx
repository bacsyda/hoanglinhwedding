"use client";

import { useEffect, useState } from "react";
import { WEDDING_DATE } from "@/lib/config";

const p = (n: number) => String(n).padStart(2, "0");

export default function Countdown() {
  const [v, setV] = useState<[string, string, string, string]>(["00", "00", "00", "00"]);

  useEffect(() => {
    const t = new Date(WEDDING_DATE).getTime();
    const tick = () => {
      let s = Math.max(0, Math.floor((t - Date.now()) / 1000));
      const d = Math.floor(s / 86400);
      s %= 86400;
      const h = Math.floor(s / 3600);
      s %= 3600;
      setV([p(d), p(h), p(Math.floor(s / 60)), p(s % 60)]);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="cd" role="timer" aria-label="Đếm ngược đến ngày cưới">
      <div><i>{v[0]}</i>Ngày</div>
      <div><i>{v[1]}</i>Giờ</div>
      <div><i>{v[2]}</i>Phút</div>
      <div><i>{v[3]}</i>Giây</div>
    </div>
  );
}
