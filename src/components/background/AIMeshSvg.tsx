interface AIMeshSvgProps {
  className?: string;
  id?: string;
}

/** Subtle knowledge-graph mesh — enterprise intelligence, not cyberpunk */
export function AIMeshSvg({ className, id = "ai-mesh" }: AIMeshSvgProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 900"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <radialGradient id={`${id}-fade`} cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="white" stopOpacity="0.12" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-line`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B98A2D" stopOpacity="0" />
          <stop offset="50%" stopColor="#B98A2D" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#B98A2D" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill={`url(#${id}-fade)`} />

      {/* Primary connections */}
      <g stroke="#F7F8FA" strokeOpacity="0.06" strokeWidth="0.75">
        <path d="M120 180 L320 240 L480 160 L640 280 L820 200 L980 260 L1180 180" />
        <path d="M200 420 L380 360 L560 440 L720 380 L900 460 L1080 400 L1280 440" />
        <path d="M80 620 L260 560 L440 640 L600 580 L780 660 L960 600 L1200 640" />
        <path d="M320 240 L380 360 L560 440 L640 280" />
        <path d="M640 280 L720 380 L900 460 L820 200" />
        <path d="M480 160 L560 440 L440 640 L260 560" />
        <path d="M980 260 L1080 400 L960 600 L780 660" />
      </g>

      {/* Accent pathways — gold intelligence routes */}
      <g stroke={`url(#${id}-line)`} strokeWidth="1">
        <path d="M480 160 L640 280 L820 200" strokeOpacity="0.5" />
        <path d="M720 380 L900 460 L1080 400" strokeOpacity="0.35" />
      </g>

      {/* Nodes */}
      <g>
        {[
          [120, 180], [320, 240], [480, 160], [640, 280], [820, 200],
          [980, 260], [1180, 180], [200, 420], [380, 360], [560, 440],
          [720, 380], [900, 460], [1080, 400], [1280, 440], [80, 620],
          [260, 560], [440, 640], [600, 580], [780, 660], [960, 600], [1200, 640],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={i % 7 === 0 ? 2.5 : 1.5}
            fill={i % 7 === 0 ? "#B98A2D" : "#F7F8FA"}
            fillOpacity={i % 7 === 0 ? 0.45 : 0.18}
            className={i % 11 === 0 ? "ai-node-pulse" : undefined}
          />
        ))}
      </g>

      {/* Concentric intelligence rings — center-top */}
      <g transform="translate(720 280)" stroke="#B98A2D" strokeOpacity="0.08">
        <circle r="120" fill="none" strokeWidth="0.5" />
        <circle r="200" fill="none" strokeWidth="0.5" />
        <circle r="280" fill="none" strokeWidth="0.5" />
      </g>
    </svg>
  );
}
