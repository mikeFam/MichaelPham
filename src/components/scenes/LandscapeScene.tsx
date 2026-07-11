function Cloud({ className }: { className: string }) {
  return (
    <g
      className={className}
      fill="var(--color-paper-raised)"
      stroke="var(--color-line)"
      strokeWidth="1.2"
    >
      <ellipse cx="0" cy="0" rx="26" ry="10" />
      <ellipse cx="16" cy="-7" rx="16" ry="8" />
      <ellipse cx="-14" cy="-5" rx="13" ry="7" />
    </g>
  );
}

export function LandscapeScene() {
  return (
    <div className="landscape-scene" aria-hidden="true">
      <svg
        viewBox="0 0 800 140"
        className="h-auto w-full"
        preserveAspectRatio="xMidYMax meet"
      >
        {/* sun */}
        <circle
          className="land-sun"
          cx="620"
          cy="42"
          r="18"
          fill="var(--color-gold)"
          opacity="0.85"
        />

        {/* back ridge */}
        <path
          d="M0 140 L0 95 L60 60 L130 100 L200 55 L280 105 L350 70 L430 110 L520 65 L610 108 L700 75 L800 100 L800 140 Z"
          fill="var(--color-line)"
          opacity="0.55"
        />

        {/* mid ridge */}
        <path
          d="M0 140 L0 110 L90 78 L180 115 L260 85 L360 120 L470 82 L580 118 L680 92 L800 115 L800 140 Z"
          fill="var(--color-sage)"
          opacity="0.35"
        />

        {/* front hills */}
        <path
          d="M0 140 L0 122 Q120 100 260 124 T520 126 T800 120 L800 140 Z"
          fill="var(--color-clay)"
          opacity="0.18"
        />

        {/* drifting clouds */}
        <g transform="translate(0 34)">
          <Cloud className="land-cloud-1" />
        </g>
        <g transform="translate(0 58)">
          <Cloud className="land-cloud-2" />
        </g>

        {/* birds */}
        <g
          fill="none"
          stroke="var(--color-ink-soft)"
          strokeWidth="1.4"
          strokeLinecap="round"
        >
          <path className="land-bird-1" d="M300 40 Q304 36 308 40 Q312 36 316 40" />
          <path className="land-bird-2" d="M340 52 Q343 49 346 52 Q349 49 352 52" />
        </g>
      </svg>
    </div>
  );
}
