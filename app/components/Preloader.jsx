"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      setGone(true);
      return;
    }
    document.documentElement.classList.add("locked");
    let v = 0;
    const id = setInterval(() => {
      v += Math.max(2, Math.round((100 - v) * 0.16));
      if (v >= 100) {
        v = 100;
        clearInterval(id);
        setTimeout(() => setDone(true), 320);
        setTimeout(() => setGone(true), 1400);
      }
      setN(v);
    }, 55);
    return () => {
      clearInterval(id);
      document.documentElement.classList.remove("locked");
    };
  }, []);

  useEffect(() => {
    if (done) document.documentElement.classList.remove("locked");
  }, [done]);

  if (gone) return null;

  return (
    <div className={`preloader ${done ? "done" : ""}`} aria-hidden="true">
      <div className="preloader-mark">
        Builders<span>School</span>
      </div>
      <div className="preloader-count">{n}</div>
      <div className="preloader-bar" style={{ transform: `scaleX(${n / 100})` }} />
    </div>
  );
}
