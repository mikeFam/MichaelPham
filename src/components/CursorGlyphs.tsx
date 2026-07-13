"use client";

import { useEffect, useRef } from "react";
import { motionEnabled } from "@/lib/motion";

const GLYPHS =
  "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789";
const SPAWN_DISTANCE = 28; // px of cursor travel per glyph
const SPAWN_MIN_GAP = 30; // ms floor between spawns
const LIFE_MS = 900;

type Particle = {
  x: number;
  y: number;
  char: string;
  born: number;
  bright: boolean;
};

/* Trail of decaying code: glyphs spawn along the cursor's path, drift
   down, and fade. Distance-gated so it stays a whisper, not a storm. */
export function CursorGlyphs() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = "13px monospace";
    };
    resize();
    window.addEventListener("resize", resize);

    let trail = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-ink-soft")
      .trim();
    let bright = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-clay")
      .trim();
    const observer = new MutationObserver(() => {
      const style = getComputedStyle(document.documentElement);
      trail = style.getPropertyValue("--color-ink-soft").trim();
      bright = style.getPropertyValue("--color-clay").trim();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const particles: Particle[] = [];
    let raf = 0;

    const loop = () => {
      const now = performance.now();
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        const t = (now - p.born) / LIFE_MS;
        if (t >= 1) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = (1 - t) * (p.bright ? 0.9 : 0.55);
        ctx.fillStyle = p.bright ? bright : trail;
        ctx.fillText(p.char, p.x, p.y + t * 14);
      }
      ctx.globalAlpha = 1;
      raf = particles.length > 0 ? requestAnimationFrame(loop) : 0;
    };

    let lastX = -1e4;
    let lastY = -1e4;
    let lastSpawn = 0;
    const onMove = (e: PointerEvent) => {
      if (!motionEnabled()) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (dx * dx + dy * dy < SPAWN_DISTANCE * SPAWN_DISTANCE) return;
      if (now - lastSpawn < SPAWN_MIN_GAP) return;
      lastX = e.clientX;
      lastY = e.clientY;
      lastSpawn = now;
      particles.push({
        x: e.clientX + (Math.random() - 0.5) * 14,
        y: e.clientY + (Math.random() - 0.5) * 14,
        char: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        born: now,
        bright: Math.random() < 0.15,
      });
      if (!raf) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
