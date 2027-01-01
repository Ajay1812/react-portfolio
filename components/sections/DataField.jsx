"use client";

import { useEffect, useRef } from "react";

const GAP = 18; // grid spacing in px
const SPEED = 14; // drift in px per second
const REACH = 110; // how far the pointer pushes dots

const smooth = (t) => t * t * (3 - 2 * t);
const clamp = (v) => Math.min(1, Math.max(0, v));

/** Scattered dots drift right and settle into a grid: raw data becoming reliable data. */
export function DataField({ className }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };
    let w, h, dots, fill, frame;
    let shift = 0;
    let last = 0;

    const paint = () => {
      const css = getComputedStyle(canvas);
      fill = ctx.createLinearGradient(0, 0, w, 0);
      fill.addColorStop(0.1, css.getPropertyValue("--faint"));
      fill.addColorStop(0.65, css.getPropertyValue("--primary"));
    };

    const draw = (now) => {
      const span = Math.ceil(w / GAP + 2) * GAP;
      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      for (const d of dots) {
        const home = ((d.x + shift) % span) - GAP;
        const mess = 1 - smooth(clamp((home / w - 0.12) / 0.5));
        let x = home + mess * (d.dx + Math.sin(now / 1400 + d.seed) * 10);
        let y = d.y + mess * (d.dy + Math.cos(now / 1700 + d.seed) * 10);
        const px = x - pointer.x;
        const py = y - pointer.y;
        const dist = Math.hypot(px, py);
        if (dist < REACH && dist > 0) {
          const push = (1 - dist / REACH) ** 2 * 44;
          x += (px / dist) * push;
          y += (py / dist) * push;
        }
        const r = 2 + mess * d.size;
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.fillStyle = fill;
      ctx.fill();
    };

    const loop = (now) => {
      // Cap the step so a background tab does not jump on return.
      shift += (Math.min(now - last, 50) / 1000) * SPEED;
      last = now;
      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      const cols = Math.ceil(w / GAP + 2);
      const rows = Math.floor(h / GAP);
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const y = (r + 0.5) * GAP;
          dots.push({
            x: c * GAP,
            y,
            dx: (Math.random() - 0.5) * 120,
            dy: (14 + Math.random() * (h - 28) - y) * 0.6, // stays inside the canvas
            size: (Math.random() - 0.4) * 2,
            seed: Math.random() * 6.28,
          });
        }
      }
      paint();
      draw(last);
    };

    const onMove = (e) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const theme = new MutationObserver(() => {
      paint();
      draw(last);
    });
    theme.observe(document.documentElement, { attributeFilter: ["class"] });

    // Only animate while on screen.
    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    });
    resize();
    if (!still) {
      view.observe(canvas);
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      theme.disconnect();
      view.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
