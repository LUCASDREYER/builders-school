"use client";

import { useEffect } from "react";

export default function Fx() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const wide = window.matchMedia("(min-width: 861px)");
    const cleanups = [];
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

    // ----- Reveal on scroll -----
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

    // ----- Animated counters -----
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

    // ----- Unified rAF loop: skew, pin, parallax, progress -----
    const fx = !reduced && fine;
    const bar = document.querySelector(".scroll-progress");
    const main = document.querySelector("main");
    const header = document.querySelector(".site-header");
    const hs = document.querySelector(".hscroll");
    const hsTrack = document.querySelector(".hscroll-track");
    const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));

    let prevY = window.scrollY;
    let vel = 0;
    let raf;

    const maxScroll = () =>
      document.documentElement.scrollHeight - window.innerHeight;

    const loop = () => {
      const y = window.scrollY;
      // smoothed scroll velocity drives the skew
      vel += (y - prevY - vel) * 0.12;
      prevY = y;

      if (bar) bar.style.transform = `scaleX(${y / Math.max(1, maxScroll())})`;
      if (header) header.classList.toggle("scrolled", y > 60);

      if (main && fx) {
        const skew = clamp(vel * 0.012, -0.7, 0.7);
        main.style.transform =
          Math.abs(skew) > 0.02 ? `skewY(${skew.toFixed(3)}deg)` : "";
      }

      if (hs && hsTrack && wide.matches && !reduced) {
        const rect = hs.getBoundingClientRect();
        const total = hs.offsetHeight - window.innerHeight;
        const p = clamp(-rect.top / Math.max(1, total), 0, 1);
        const dist = hsTrack.scrollWidth - hsTrack.parentElement.clientWidth;
        hsTrack.style.transform = `translate3d(${(-p * dist).toFixed(1)}px,0,0)`;
      } else if (hsTrack) {
        hsTrack.style.transform = "";
      }

      if (!reduced) {
        for (const el of parallaxEls) {
          const speed = parseFloat(el.dataset.parallax || "0.12");
          const r = el.getBoundingClientRect();
          const offset = r.top + r.height / 2 - window.innerHeight / 2;
          el.style.translate = `0 ${(-offset * speed).toFixed(1)}px`;
        }
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    cleanups.push(() => cancelAnimationFrame(raf));

    // ----- Pointer-only flourishes -----
    if (!reduced && fine) {
      document.documentElement.classList.add("cursor-on");
      cleanups.push(() =>
        document.documentElement.classList.remove("cursor-on")
      );

      // Custom cursor: dot + trailing ring
      const dot = document.querySelector(".cursor-dot");
      const ring = document.querySelector(".cursor-ring");
      if (dot && ring) {
        let mx = -100, my = -100, rx = -100, ry = -100, craf;
        const onMove = (e) => {
          mx = e.clientX;
          my = e.clientY;
          dot.style.transform = `translate(${mx}px, ${my}px)`;
        };
        const cloop = () => {
          rx += (mx - rx) * 0.16;
          ry += (my - ry) * 0.16;
          ring.style.transform = `translate(${rx}px, ${ry}px)`;
          craf = requestAnimationFrame(cloop);
        };
        const onOver = (e) => {
          ring.classList.toggle(
            "is-hover",
            !!e.target.closest("a, button, .card, .panel, .hcard, input")
          );
        };
        window.addEventListener("mousemove", onMove, { passive: true });
        window.addEventListener("mouseover", onOver, { passive: true });
        craf = requestAnimationFrame(cloop);
        cleanups.push(() => {
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseover", onOver);
          cancelAnimationFrame(craf);
        });
      }

      // 3D tilt + spotlight on cards
      const tiltHandlers = [];
      document.querySelectorAll(".card, .hcard").forEach((card) => {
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
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="cursor-dot" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />
    </>
  );
}
