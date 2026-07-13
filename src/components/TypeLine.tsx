"use client";

import { useEffect, useState } from "react";
import { observeMotion, shouldAnimate } from "@/lib/motion";

const PHRASES = [
  "Wake up, Neo...",
  "The Matrix has you...",
  "Follow the white rabbit.",
  "Knock, knock, Neo.",
];

/* The movie's opening, retyped forever: types a phrase, holds, erases,
   moves to the next. Freezes on the full current phrase when motion is
   paused or reduced. */
export function TypeLine({ className }: { className?: string }) {
  const [text, setText] = useState("");

  useEffect(() => {
    let timer = 0;
    let phrase = 0;
    let i = 0;
    let deleting = false;
    let running = false;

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

    const sync = () => {
      if (shouldAnimate() && !running) {
        running = true;
        deleting = false;
        i = 0;
        timer = window.setTimeout(tick, 400);
      } else if (!shouldAnimate() && running !== false) {
        running = false;
        clearTimeout(timer);
        setText(PHRASES[phrase]);
      }
    };

    // initial state, async to keep render pure
    timer = window.setTimeout(() => {
      if (shouldAnimate()) {
        running = true;
        tick();
      } else {
        setText(PHRASES[0]);
      }
    }, 400);

    const stopObserver = observeMotion(sync);
    return () => {
      clearTimeout(timer);
      stopObserver();
    };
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
