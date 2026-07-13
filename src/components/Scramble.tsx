"use client";

import { useCallback, useEffect, useRef } from "react";
import { shouldAnimate } from "@/lib/motion";

const CHARS = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ01<>/*+=$#";

/* Matrix decode effect: characters scramble, then resolve left to right.
   Runs on hover, and once on mount when `auto` is set. */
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

  const run = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    if (!shouldAnimate()) return;

    cancelAnimationFrame(raf.current);
    const total = Math.max(12, text.length * 2.5);
    let frame = 0;

    const tick = () => {
      frame++;
      const resolved = Math.floor((frame / total) * text.length);
      el.textContent = text
        .split("")
        .map((ch, i) =>
          i < resolved || ch === " "
            ? ch
            : CHARS[Math.floor(Math.random() * CHARS.length)],
        )
        .join("");
      if (frame < total) {
        raf.current = requestAnimationFrame(tick);
      } else {
        el.textContent = text;
      }
    };
    raf.current = requestAnimationFrame(tick);
  }, [text]);

  useEffect(() => {
    if (auto) run();
    return () => cancelAnimationFrame(raf.current);
  }, [auto, run]);

  return (
    <span ref={ref} className={className} onMouseEnter={run}>
      {text}
    </span>
  );
}
