"use client";

import { useEffect, useRef, useState } from "react";
import { audio } from "@/lib/media";

/** Khoá cuộn ở màn đầu, nút mở thiệp + nhạc, hiệu ứng khi cuộn, đếm lượt xem. */
export default function Interactions() {
  const bgm = useRef<HTMLAudioElement>(null);
  const [shown, setShown] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const btn = document.getElementById("openBtn");
    const a = bgm.current;

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    html.classList.add("locked");
    btn?.classList.add("bounce");

    const onOpen = (e: Event) => {
      e.preventDefault();
      html.classList.remove("locked");
      btn?.classList.remove("bounce");
      setShown(true);
      a?.play().catch(() => {});
      document.getElementById("couple")?.scrollIntoView({ behavior: "smooth" });
    };
    btn?.addEventListener("click", onOpen);

    // Hiệu ứng khi cuộn tới: vào khung nhìn thì chạy, ra hẳn thì reset để chạy lại
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting && e.intersectionRatio >= 0.2) e.target.classList.add("is-in");
          else if (e.intersectionRatio === 0) e.target.classList.remove("is-in");
        }),
      { threshold: [0, 0.2] }
    );
    document.querySelectorAll<HTMLElement>("[data-anim]").forEach((el) => {
      if (el.dataset.delay) el.style.setProperty("--dl", el.dataset.delay + "ms");
      io.observe(el);
    });

    const hero = document.querySelector<HTMLElement>(".hero");
    const heroIo = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!hero) return;
          if (e.isIntersecting) {
            if (hero.classList.contains("reset")) {
              void hero.offsetWidth;
              hero.classList.remove("reset");
            }
          } else hero.classList.add("reset");
        }),
      { threshold: 0 }
    );
    if (hero) heroIo.observe(hero);

    // Đếm 1 lượt xem cho mỗi phiên
    try {
      if (!sessionStorage.getItem("viewed")) {
        sessionStorage.setItem("viewed", "1");
        fetch("/api/view", { method: "POST", keepalive: true }).catch(() => {});
      }
    } catch {
      /* trình duyệt chặn storage: bỏ qua */
    }

    return () => {
      btn?.removeEventListener("click", onOpen);
      io.disconnect();
      heroIo.disconnect();
      html.classList.remove("locked");
    };
  }, []);

  return (
    <>
      <audio
        ref={bgm}
        src={audio("music/Taylor-Swift-Daylight-Official-Audio.mp3")}
        loop
        preload="none"
        onPlay={() => setOn(true)}
        onPause={() => setOn(false)}
      />
      <button
        className={`music${shown ? " show" : ""}${on ? " on" : ""}`}
        type="button"
        aria-label={on ? "Tắt nhạc" : "Bật nhạc"}
        aria-pressed={on}
        onClick={() => {
          const a = bgm.current;
          if (!a) return;
          if (a.paused) a.play().catch(() => {});
          else a.pause();
        }}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path fill="currentColor" d="M9 3v11.3A3.5 3.5 0 1 0 11 17.5V8h6V3z" />
        </svg>
      </button>
    </>
  );
}
