export function LatticeFallback({ label }: { label: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6" role="img" aria-label={label}>
      <svg viewBox="0 0 520 420" className="h-full max-h-[520px] w-full">
        <defs>
          <linearGradient id="edge" x1="0" x2="1">
            <stop offset="0%" stopColor="#3978FF" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#57E5FF" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        {[
          [80, 90, 210, 70],
          [210, 70, 360, 110],
          [80, 90, 140, 210],
          [210, 70, 250, 200],
          [360, 110, 390, 230],
          [140, 210, 250, 200],
          [250, 200, 390, 230],
          [140, 210, 120, 330],
          [250, 200, 270, 340],
          [390, 230, 410, 320],
          [120, 330, 270, 340],
          [270, 340, 410, 320],
        ].map(([x1, y1, x2, y2], index) => (
          <line
            key={index}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="url(#edge)"
            strokeWidth="1.4"
          />
        ))}
        {[
          [80, 90],
          [210, 70],
          [360, 110],
          [140, 210],
          [250, 200],
          [390, 230],
          [120, 330],
          [270, 340],
          [410, 320],
        ].map(([cx, cy], index) => (
          <g key={index}>
            <circle cx={cx} cy={cy} r="11" fill="#111721" stroke="#3978FF" />
            <circle cx={cx} cy={cy} r="3.5" fill={index % 2 === 0 ? "#57E5FF" : "#F4F7FA"} />
          </g>
        ))}
      </svg>
    </div>
  );
}
