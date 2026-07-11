"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS =
  "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789<>*+=:・";
const FONT_SIZE = 14;

function currentTheme(): "dark" | "light" {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

const colors = {
  dark: { trail: "rgba(90, 255, 130, 0.55)", head: "rgba(220, 255, 230, 0.9)" },
  light: { trail: "rgba(20, 120, 60, 0.35)", head: "rgba(10, 80, 40, 0.7)" },
};

/* Interactive digital rain: fills its positioned parent, glyphs fall,
   columns near the cursor glow and speed up, a click sends a pulse. */
export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [theme, setTheme] = useState<"dark" | "light" | null>(() =>
    typeof document === "undefined" ? null : currentTheme(),
  );

  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(currentTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!theme || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const parent = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    if (!parent || !ctx) return;

    const paper = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-paper")
      .trim();
    const palette = colors[theme];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let drops: { y: number; speed: number; boost: number }[] = [];

    const resize = () => {
      width = canvas.width = parent.offsetWidth;
      height = canvas.height = parent.offsetHeight;
      const cols = Math.ceil(width / FONT_SIZE);
      drops = Array.from({ length: cols }, () => ({
        y: Math.random() * (height / FONT_SIZE),
        speed: 0.25 + Math.random() * 0.55,
        boost: 0,
      }));
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, width, height);
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: -9999, y: -9999 };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const row = (e.clientY - rect.top) / FONT_SIZE;
      drops.forEach((drop, i) => {
        const dist = Math.abs(i * FONT_SIZE - x);
        if (dist < 140) {
          drop.y = row;
          drop.boost = 2.2 * (1 - dist / 140);
        }
      });
    };
    window.addEventListener("pointermove", onMove);
    parent.addEventListener("click", onClick);

    const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

    const drawStatic = () => {
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${FONT_SIZE}px monospace`;
      ctx.fillStyle = palette.trail;
      drops.forEach((drop, i) => {
        for (let r = 0; r < 3; r++) {
          if (Math.random() < 0.4) {
            ctx.fillText(glyph(), i * FONT_SIZE, ((drop.y + r * 3) % (height / FONT_SIZE)) * FONT_SIZE);
          }
        }
      });
    };

    let raf = 0;
    let last = 0;
    const frame = (time: number) => {
      raf = requestAnimationFrame(frame);
      if (time - last < 50) return; // ~20fps is plenty for rain
      last = time;

      ctx.globalAlpha = 0.16;
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
      ctx.font = `${FONT_SIZE}px monospace`;

      drops.forEach((drop, i) => {
        const x = i * FONT_SIZE;
        const y = drop.y * FONT_SIZE;
        const nearCursor =
          Math.abs(x - mouse.x) < 60 && Math.abs(y - mouse.y) < 90;

        ctx.fillStyle = nearCursor || drop.boost > 0.4 ? palette.head : palette.trail;
        ctx.fillText(glyph(), x, y);

        drop.y += drop.speed + drop.boost + (nearCursor ? 0.5 : 0);
        drop.boost *= 0.92;
        if (y > height && Math.random() > 0.975) {
          drop.y = 0;
          drop.speed = 0.25 + Math.random() * 0.55;
        }
      });
    };

    if (reduced) {
      drawStatic();
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      parent.removeEventListener("click", onClick);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
    />
  );
}
