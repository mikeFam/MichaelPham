"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "Wake up, Neo...",
  "The Matrix has you...",
  "Follow the white rabbit.",
  "Knock, knock, Neo.",
];

/* The movie's opening, retyped forever: types a phrase, holds, erases,
   moves to the next. */
export function TypeLine({ className }: { className?: string }) {
  const [text, setText] = useState("");

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let timer = 0;
    if (reduced) {
      timer = window.setTimeout(() => setText(PHRASES[0]), 0);
      return () => clearTimeout(timer);
    }

    let phrase = 0;
    let i = 0;
    let deleting = false;

    const tick = () => {
      const current = PHRASES[phrase];
      if (!deleting) {
        i++;
        setText(current.slice(0, i));
        if (i === current.length) {
          deleting = true;
          timer = window.setTimeout(tick, 2000);
        } else {
          timer = window.setTimeout(tick, 55 + Math.random() * 45);
        }
      } else {
        i--;
        setText(current.slice(0, i));
        if (i === 0) {
          deleting = false;
          phrase = (phrase + 1) % PHRASES.length;
          timer = window.setTimeout(tick, 500);
        } else {
          timer = window.setTimeout(tick, 26);
        }
      }
    };
    timer = window.setTimeout(tick, 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <p className={className} aria-label={PHRASES[0]}>
      <span aria-hidden="true">
        {text}
        <span className="cursor-blink text-clay">▍</span>
      </span>
    </p>
  );
}
