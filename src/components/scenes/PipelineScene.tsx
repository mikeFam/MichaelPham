const nodes = [
  { x: 60, y: 50, label: "extract", labelY: 76, cls: "pipe-node-a" },
  { x: 240, y: 28, label: "transform", labelY: 12, cls: "pipe-node-b" },
  { x: 240, y: 72, label: "validate", labelY: 96, cls: "pipe-node-b" },
  { x: 420, y: 50, label: "load", labelY: 76, cls: "pipe-node-c" },
  { x: 600, y: 50, label: "serve", labelY: 76, cls: "pipe-node-d" },
];

const edges = [
  { d: "M70 50 C130 50 170 28 230 28", cls: "pipe-flow-a" },
  { d: "M70 50 C130 50 170 72 230 72", cls: "pipe-flow-a" },
  { d: "M250 28 C310 28 350 50 410 50", cls: "pipe-flow-b" },
  { d: "M250 72 C310 72 350 50 410 50", cls: "pipe-flow-b" },
  { d: "M430 50 L590 50", cls: "pipe-flow-c" },
];

export function PipelineScene() {
  return (
    <div className="pipeline-scene" aria-hidden="true">
      <svg
        viewBox="0 0 720 100"
        className="h-auto w-full max-w-2xl"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* idle edges */}
        {edges.map((edge, i) => (
          <path
            key={`base-${i}`}
            d={edge.d}
            fill="none"
            stroke="var(--color-line)"
            strokeWidth="1.5"
          />
        ))}

        {/* flowing data overlays */}
        {edges.map((edge, i) => (
          <path
            key={`flow-${i}`}
            className={`pipe-flow ${edge.cls}`}
            d={edge.d}
            fill="none"
            stroke="var(--color-clay)"
            strokeWidth="1.8"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />
        ))}

        {/* nodes */}
        {nodes.map((node) => (
          <g key={node.label}>
            <circle
              className={`pipe-node ${node.cls}`}
              cx={node.x}
              cy={node.y}
              r="10"
              strokeWidth="1.6"
            />
            <text
              x={node.x}
              y={node.labelY}
              textAnchor="middle"
              className="pipe-label"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
