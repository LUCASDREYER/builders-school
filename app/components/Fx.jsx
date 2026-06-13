"use client";

import { useEffect } from "react";

export default function Fx() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups = [];

    // Scroll progress bar
    const bar = document.querySelector(".scroll-progress");
    if (bar) {
      const onScroll = () => {
        const h = document.documentElement;
        const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
        bar.style.transform = `scaleX(${p})`;
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }

    // Reveal on scroll (staggered)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el, i) => {
      el.style.setProperty("--d", `${(i % 6) * 70}ms`);
      if (reduced) el.classList.add("in");
      else io.observe(el);
    });
    cleanups.push(() => io.disconnect());

    // Animated counters
    const cio = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          cio.unobserve(e.target);
          const el = e.target;
          const end = parseFloat(el.dataset.count);
          const dec = el.dataset.count.includes(".") ? 1 : 0;
          if (reduced) {
            el.textContent = end.toFixed(dec);
            continue;
          }
          const t0 = performance.now();
          const dur = 1400;
          const tick = (t) => {
            const k = Math.min(1, (t - t0) / dur);
            const ease = 1 - Math.pow(1 - k, 3);
            el.textContent = (end * ease).toFixed(dec);
            if (k < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.6 }
    );
    document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el));
    cleanups.push(() => cio.disconnect());

    if (!reduced && fine) {
      // 3D tilt cards
      const tiltHandlers = [];
      document.querySelectorAll(".card").forEach((card) => {
        const move = (ev) => {
          const r = card.getBoundingClientRect();
          const x = (ev.clientX - r.left) / r.width - 0.5;
          const y = (ev.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg) translateY(-4px)`;
          card.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
          card.style.setProperty("--my", `${(y + 0.5) * 100}%`);
        };
        const leave = () => {
          card.style.transform = "";
        };
        card.addEventListener("mousemove", move);
        card.addEventListener("mouseleave", leave);
        tiltHandlers.push(() => {
          card.removeEventListener("mousemove", move);
          card.removeEventListener("mouseleave", leave);
        });
      });
      cleanups.push(() => tiltHandlers.forEach((fn) => fn()));

      // Magnetic buttons
      const magHandlers = [];
      document.querySelectorAll(".btn").forEach((btn) => {
        const move = (ev) => {
          const r = btn.getBoundingClientRect();
          const x = ev.clientX - r.left - r.width / 2;
          const y = ev.clientY - r.top - r.height / 2;
          btn.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`;
        };
        const leave = () => {
          btn.style.transform = "";
        };
        btn.addEventListener("mousemove", move);
        btn.addEventListener("mouseleave", leave);
        magHandlers.push(() => {
          btn.removeEventListener("mousemove", move);
          btn.removeEventListener("mouseleave", leave);
        });
      });
      cleanups.push(() => magHandlers.forEach((fn) => fn()));

      // Cursor glow follower
      const glow = document.querySelector(".cursor-glow");
      if (glow) {
        let gx = -200, gy = -200, tx = gx, ty = gy, raf;
        const onMove = (ev) => {
          tx = ev.clientX;
          ty = ev.clientY;
        };
        const loop = () => {
          gx += (tx - gx) * 0.12;
          gy += (ty - gy) * 0.12;
          glow.style.transform = `translate(${gx}px, ${gy}px)`;
          raf = requestAnimationFrame(loop);
        };
        window.addEventListener("mousemove", onMove, { passive: true });
        raf = requestAnimationFrame(loop);
        cleanups.push(() => {
          window.removeEventListener("mousemove", onMove);
          cancelAnimationFrame(raf);
        });
      }

      // Hero parallax blobs
      const blobs = document.querySelectorAll(".blob");
      if (blobs.length) {
        const onScroll = () => {
          const y = window.scrollY;
          blobs.forEach((b, i) => {
            b.style.translate = `0 ${y * (0.08 + i * 0.05)}px`;
          });
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        cleanups.push(() => window.removeEventListener("scroll", onScroll));
      }
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
    </>
  );
}
