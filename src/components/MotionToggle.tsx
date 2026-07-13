"use client";

import { PauseIcon, PlayIcon } from "@/components/icons";
import { toggleMotion } from "@/lib/motion";

/* WCAG 2.2.2 Pause/Stop/Hide: a visible control that freezes the rain
   and every looping animation, persisted across visits. */
export function MotionToggle() {
  return (
    <button
      type="button"
      onClick={toggleMotion}
      aria-label="Pause or resume animations"
      title="Pause / resume motion"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-soft transition hover:border-clay hover:text-clay"
    >
      <span className="motion-icon-pause">
        <PauseIcon className="h-4 w-4" />
      </span>
      <span className="motion-icon-play">
        <PlayIcon className="h-4 w-4" />
      </span>
    </button>
  );
}
