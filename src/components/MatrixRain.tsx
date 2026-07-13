"use client";

import { useEffect, useRef, useState } from "react";
import {
  motionEnabled,
  observeMotion,
  prefersReducedMotion,
} from "@/lib/motion";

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

/* The rain algorithm, run inside a Web Worker via OffscreenCanvas so the
   canvas never competes with main-thread interaction (web.dev/offscreen-canvas).
   Self-contained source loaded through a Blob URL, so no bundler-specific
   worker support is needed. */
const WORKER_SOURCE = `
const GLYPHS = ${JSON.stringify(GLYPHS)};
let canvas, ctx, width, height, fontSize, palette, paper;
let drops = [];
let paused = false;
let last = 0;
const mouse = { x: -9999, y: -9999 };

function reset(w, h) {
  width = w;
  height = h;
  canvas.width = w;
  canvas.height = h;
  const cols = Math.ceil(w / fontSize);
  drops = Array.from({ length: cols }, () => ({
    y: Math.random() * (h / fontSize),
    speed: 0.25 + Math.random() * 0.55,
    boost: 0,
  }));
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, w, h);
}

const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

function frame(time) {
  requestAnimationFrame(frame);
  if (paused) return;
  if (time - last < 50) return;
  last = time;

  ctx.globalAlpha = 0.16;
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, width, height);
  ctx.globalAlpha = 1;
  ctx.font = fontSize + "px monospace";

  drops.forEach((drop, i) => {
    const x = i * fontSize;
    const y = drop.y * fontSize;
    const near = Math.abs(x - mouse.x) < 60 && Math.abs(y - mouse.y) < 90;

    ctx.fillStyle = near || drop.boost > 0.4 ? palette.head : palette.trail;
    ctx.fillText(glyph(), x, y);

    drop.y += drop.speed + drop.boost + (near ? 0.5 : 0);
    drop.boost *= 0.92;
    if (y > height && Math.random() > 0.975) {
      drop.y = 0;
      drop.speed = 0.25 + Math.random() * 0.55;
    }
  });
}

self.onmessage = (e) => {
  const m = e.data;
  if (m.type === "init") {
    canvas = m.canvas;
    ctx = canvas.getContext("2d");
    fontSize = m.fontSize;
    palette = m.palette;
    paper = m.paper;
    paused = m.paused;
    reset(m.width, m.height);
    requestAnimationFrame(frame);
  } else if (m.type === "resize") {
    reset(m.width, m.height);
  } else if (m.type === "mouse") {
    mouse.x = m.x;
    mouse.y = m.y;
  } else if (m.type === "click") {
    drops.forEach((drop, i) => {
      const dist = Math.abs(i * fontSize - m.x);
      if (dist < 140) {
        drop.y = m.y / fontSize;
        drop.boost = 2.2 * (1 - dist / 140);
      }
    });
  } else if (m.type === "pause") {
    paused = true;
  } else if (m.type === "resume") {
    paused = false;
  }
};
`;

/* Interactive digital rain: fills its positioned parent, glyphs fall,
   columns near the cursor glow and speed up, a click sends a pulse.
   Rendered in a Web Worker where supported (main-thread fallback), and
   frozen by the header pause control. */
export function MatrixRain() {
  const containerRef = useRef<HTMLDivElement>(null);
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
    if (!theme || !containerRef.current) return;
    const container = containerRef.current;
    const parent = container.parentElement;
    if (!parent) return;

    // a fresh canvas per run — a transferred canvas can never be reused
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
    canvas.setAttribute("aria-hidden", "true");
    container.appendChild(canvas);

    const paper = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-paper")
      .trim();
    const palette = colors[theme];
    const width = container.offsetWidth;
    const height = container.offsetHeight;

    const cleanups: (() => void)[] = [() => canvas.remove()];
    const cleanup = () => cleanups.forEach((fn) => fn());

    if (prefersReducedMotion()) {
      // a still field of sparse glyphs; nothing moves
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = paper;
        ctx.fillRect(0, 0, width, height);
        ctx.font = `${FONT_SIZE}px monospace`;
        ctx.fillStyle = palette.trail;
        for (let c = 0; c < width / FONT_SIZE; c++) {
          for (let r = 0; r < 3; r++) {
            if (Math.random() < 0.35) {
              ctx.fillText(
                GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
                c * FONT_SIZE,
                Math.random() * height,
              );
            }
          }
        }
      }
      return cleanup;
    }

    const supportsWorker =
      typeof Worker !== "undefined" && "transferControlToOffscreen" in canvas;

    if (supportsWorker) {
      container.dataset.renderer = "worker";
      const blobUrl = URL.createObjectURL(
        new Blob([WORKER_SOURCE], { type: "text/javascript" }),
      );
      const worker = new Worker(blobUrl);
      const offscreen = canvas.transferControlToOffscreen();
      worker.postMessage(
        {
          type: "init",
          canvas: offscreen,
          width,
          height,
          fontSize: FONT_SIZE,
          palette,
          paper,
          paused: !motionEnabled(),
        },
        [offscreen],
      );

      const onResize = () =>
        worker.postMessage({
          type: "resize",
          width: container.offsetWidth,
          height: container.offsetHeight,
        });
      const onMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        worker.postMessage({
          type: "mouse",
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      };
      const onClick = (e: MouseEvent) => {
        const rect = container.getBoundingClientRect();
        worker.postMessage({
          type: "click",
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      };
      window.addEventListener("resize", onResize);
      window.addEventListener("pointermove", onMove);
      parent.addEventListener("click", onClick);
      const stopMotionObserver = observeMotion(() =>
        worker.postMessage({ type: motionEnabled() ? "resume" : "pause" }),
      );

      cleanups.push(() => {
        worker.terminate();
        URL.revokeObjectURL(blobUrl);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("pointermove", onMove);
        parent.removeEventListener("click", onClick);
        stopMotionObserver();
      });
      return cleanup;
    }

    // main-thread fallback (older browsers)
    container.dataset.renderer = "main";
    const ctx = canvas.getContext("2d");
    if (!ctx) return cleanup;

    let w = width;
    let h = height;
    let drops: { y: number; speed: number; boost: number }[] = [];
    let last = 0;
    let raf = 0;
    const mouse = { x: -9999, y: -9999 };

    const reset = () => {
      w = canvas.width = container.offsetWidth;
      h = canvas.height = container.offsetHeight;
      drops = Array.from({ length: Math.ceil(w / FONT_SIZE) }, () => ({
        y: Math.random() * (h / FONT_SIZE),
        speed: 0.25 + Math.random() * 0.55,
        boost: 0,
      }));
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, w, h);
    };
    reset();

    const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    const frame = (time: number) => {
      raf = requestAnimationFrame(frame);
      if (!motionEnabled()) return;
      if (time - last < 50) return;
      last = time;
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
      ctx.font = `${FONT_SIZE}px monospace`;
      drops.forEach((drop, i) => {
        const x = i * FONT_SIZE;
        const y = drop.y * FONT_SIZE;
        const near = Math.abs(x - mouse.x) < 60 && Math.abs(y - mouse.y) < 90;
        ctx.fillStyle = near || drop.boost > 0.4 ? palette.head : palette.trail;
        ctx.fillText(glyph(), x, y);
        drop.y += drop.speed + drop.boost + (near ? 0.5 : 0);
        drop.boost *= 0.92;
        if (y > h && Math.random() > 0.975) {
          drop.y = 0;
          drop.speed = 0.25 + Math.random() * 0.55;
        }
      });
    };
    raf = requestAnimationFrame(frame);

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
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
    window.addEventListener("resize", reset);
    window.addEventListener("pointermove", onMove);
    parent.addEventListener("click", onClick);

    cleanups.push(() => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", reset);
      window.removeEventListener("pointermove", onMove);
      parent.removeEventListener("click", onClick);
    });
    return cleanup;
  }, [theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-30"
    />
  );
}
