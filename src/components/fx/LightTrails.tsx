const trails = [
  "M-50 520 C 250 260, 420 640, 720 400 S 1150 160, 1300 330",
  "M-50 600 C 200 420, 480 720, 780 470 S 1120 300, 1300 420",
  "M-50 420 C 320 160, 460 520, 760 300 S 1100 40, 1300 210",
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
          <path d={d} stroke="#b100df" strokeOpacity="0.3" vectorEffect="non-scaling-stroke" />
          {[7, 1.5].map((width) => (
            <path
              key={width}
              d={d}
              pathLength={100}
              className="light-trail"
              stroke={width > 2 ? "#d45cff" : "#ffffff"}
              strokeOpacity={width > 2 ? 0.28 : 0.95}
              strokeWidth={width}
              style={{ animationDelay: `${i * -2.3}s`, animationDuration: `${6 + i * 1.5}s` }}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
