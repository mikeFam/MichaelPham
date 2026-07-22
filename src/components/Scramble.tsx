"use client";

import { useCallback, useEffect, useRef } from "react";
import { shouldAnimate } from "@/lib/motion";

const CHARS = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ01<>/*+=$#";

/* Matrix decode effect: characters scramble, then resolve left to right.
   Runs on hover, and once on mount when `auto` is set. Progress is
   time-based (not frame-counted) with a settle timeout, so a throttled
   or backgrounded tab can never leave the text stuck as cipher. */
export function Scramble({
  text,
  auto = false,
  className,
}: {
  text: string;
  auto?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const raf = useRef(0);
  const settle = useRef(0);

  const run = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (!shouldAnimate()) return;

    cancelAnimationFrame(raf.current);
    clearTimeout(settle.current);
    const duration = Math.max(350, text.length * 45);
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const resolved = Math.floor(t * text.length);
      el.textContent = text
        .split("")
        .map((ch, i) =>
          i < resolved || ch === " "
            ? ch
            : CHARS[Math.floor(Math.random() * CHARS.length)],
        )
        .join("");
      if (t < 1) {
        raf.current = requestAnimationFrame(tick);
      } else {
        el.textContent = text;
      }
    };
    raf.current = requestAnimationFrame(tick);
    // guarantee the final text even if rAF never fires again
    settle.current = window.setTimeout(() => {
      el.textContent = text;
    }, duration + 150);
  }, [text]);

  useEffect(() => {
    if (auto) run();
    return () => {
      cancelAnimationFrame(raf.current);
      clearTimeout(settle.current);
    };
  }, [auto, run]);

  return (
    <span ref={ref} className={className} onMouseEnter={run}>
      {text}
    </span>
  );
}
