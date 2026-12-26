const trails = [
  "M-50 520 C 250 260, 420 640, 720 400 S 1150 160, 1300 330",
  "M-50 600 C 200 420, 480 720, 780 470 S 1120 300, 1300 420",
  "M-50 420 C 320 160, 460 520, 760 300 S 1100 40, 1300 210",
];

/** Capas de cada destello: comparten la punta y se acortan, así la cola se desvanece. */
const HEAD = 30;
const layers = [
  { length: 30, width: 1, opacity: 0.25, color: "#d45cff" },
  { length: 22, width: 1.5, opacity: 0.4, color: "#d45cff" },
  { length: 14, width: 2, opacity: 0.55, color: "#e9a8ff" },
  { length: 6, width: 2, opacity: 0.95, color: "#ffffff" },
  { length: 5, width: 9, opacity: 0.25, color: "#d45cff" },
];

/** Destellos que recorren líneas onduladas, siguiendo la línea gráfica. */
export function LightTrails() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 700"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      {trails.map((d, i) => (
        <g key={d} fill="none" strokeLinecap="round">
          <path d={d} stroke="#d45cff" strokeOpacity="0.35" vectorEffect="non-scaling-stroke" />
          {layers.map(({ length, width, opacity, color }) => (
            <path
              key={length}
              d={d}
              pathLength={100}
              className="light-trail"
              stroke={color}
              strokeOpacity={opacity}
              strokeWidth={width}
              strokeDasharray={`0 ${HEAD - length} ${length} ${100 - HEAD}`}
              style={{ animationDelay: `${i * -2.3}s`, animationDuration: `${6 + i * 1.5}s` }}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
