"use client";

import { useState } from "react";

/* Click the arm — it does a curl rep and the counter ticks up. */
export function BicepCurl() {
  const [reps, setReps] = useState(0);
  const [curling, setCurling] = useState(false);

  return (
    <button
      type="button"
      aria-label="Do a bicep curl"
      title="Click for a rep"
      onClick={() => {
        if (!curling) setCurling(true);
      }}
      className="group flex cursor-pointer flex-col items-center gap-1 outline-none"
    >
      <svg
        viewBox="0 0 96 76"
        className="h-16 w-16 overflow-visible text-clay transition group-hover:scale-105"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* forearm + dumbbell — rotates at the elbow */}
        <g
          className={curling ? "curl-forearm curl-rep" : "curl-forearm"}
          onAnimationEnd={() => {
            setCurling(false);
            setReps((r) => r + 1);
          }}
        >
          {/* back plate, peeking out behind */}
          <circle cx="43" cy="14" r="7.5" />
          {/* front plate with hub ring, front-on like a round dumbbell */}
          <circle cx="34" cy="20" r="10" fill="var(--color-paper-raised)" />
          <circle cx="34" cy="20" r="4" />
          {/* forearm */}
          <line x1="33" y1="31" x2="28" y2="55" />
        </g>

        {/* upper arm with bicep swell, shoulder & torso edge (static) */}
        <path d="M28 56 C28 45 35 39 45 39 C56 39 63 45 65 53 C67 47 72 47 72 53 L72 70" />
        <path d="M28 60 C36 67 52 69 72 69" />
      </svg>
      <span className="font-mono text-[10px] tracking-widest text-ink-soft uppercase">
        reps {String(reps).padStart(3, "0")}
      </span>
    </button>
  );
}
