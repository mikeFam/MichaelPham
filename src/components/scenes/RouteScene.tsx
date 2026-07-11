const ROUTE_PATH =
  "M24 80 C84 92 132 46 180 60 C228 74 300 26 360 42 C420 58 480 88 540 72 C600 56 660 22 720 38 C780 54 876 62 930 52";

const pins = [
  { x: 180, y: 60, code: "KIX", cls: "route-pin-1" },
  { x: 360, y: 42, code: "HAN", cls: "route-pin-2" },
  { x: 540, y: 72, code: "BKK", cls: "route-pin-3" },
  { x: 720, y: 38, code: "ZQN", cls: "route-pin-4" },
];

const PIN_SHAPE =
  "M0 0 C-4.5 -7 -7.5 -10 -7.5 -14 A7.5 7.5 0 1 1 7.5 -14 C7.5 -10 4.5 -7 0 0 Z";

export function RouteScene() {
  return (
    <div className="route-scene" aria-hidden="true">
      <svg
        viewBox="0 0 960 110"
        className="h-auto w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* faint topographic contours */}
        <g
          fill="none"
          stroke="var(--color-line)"
          strokeWidth="1"
          opacity="0.6"
        >
          <path d="M120 30 C180 18 260 24 290 48 C320 72 240 96 170 88 C100 80 60 42 120 30 Z" />
          <path d="M150 42 C195 34 250 40 270 54 C290 68 235 84 185 78 C135 72 105 50 150 42 Z" />
          <path d="M640 66 C690 50 780 54 810 74 C840 94 760 104 700 98 C640 92 590 82 640 66 Z" />
        </g>

        {/* the route, drawn in behind the moving dot */}
        <path
          className="route-line"
          d={ROUTE_PATH}
          pathLength={1}
          fill="none"
          stroke="var(--color-clay)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1"
        />

        {/* start marker (home) */}
        <g className="route-start">
          <circle cx="24" cy="80" r="3.5" fill="var(--color-ink-soft)" />
          <text
            x="24"
            y="99"
            textAnchor="middle"
            className="route-label"
          >
            MEL
          </text>
        </g>

        {/* destination pins */}
        {pins.map((pin) => (
          <g key={pin.code} transform={`translate(${pin.x} ${pin.y})`}>
            <g className={`route-pin ${pin.cls}`}>
              <path d={PIN_SHAPE} fill="var(--color-clay)" />
              <circle cx="0" cy="-14.5" r="3" fill="var(--color-paper)" />
              <text x="0" y="-28" textAnchor="middle" className="route-label">
                {pin.code}
              </text>
            </g>
          </g>
        ))}

        {/* the traveller */}
        <g
          className="route-dot"
          style={{ offsetPath: `path("${ROUTE_PATH}")` }}
        >
          <circle className="route-halo" r="8" fill="var(--color-clay)" />
          <circle r="4" fill="var(--color-clay)" />
        </g>
      </svg>
    </div>
  );
}
