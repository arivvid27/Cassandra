"use client";

import { useEffect } from "react";

/**
 * Tracks the mouse and writes the position as --mx / --my on <body>,
 * which the global stylesheet reads to paint a soft spotlight on hover.
 * Finger-touch: no-op. Reduced motion: no-op.
 */
export function CursorGlow() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;

    function onMove(e: MouseEvent) {
      tx = e.clientX;
      ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(tick);
    }

    function tick() {
      raf = 0;
      // Soft easing toward the cursor so the glow doesn't jitter.
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      document.body.style.setProperty("--mx", cx + "px");
      document.body.style.setProperty("--my", cy + "px");
      if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) {
        raf = requestAnimationFrame(tick);
      }
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
