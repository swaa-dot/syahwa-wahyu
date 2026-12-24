// Drawn layers in front of the sky: city, power lines, rooftop and character.
// Plain SVG with CSS variables, so they recolour with the time of day.

const BUILDINGS = [
  [0, 120, 150], [110, 90, 210], [190, 150, 120], [330, 80, 190], [400, 130, 140], [520, 70, 240], [580, 160, 110],
  [730, 100, 170], [820, 140, 130], [950, 80, 220], [1020, 120, 150], [1130, 170, 105], [1290, 90, 200], [1370, 130, 150], [1490, 110, 230],
];

export function City() {
  return (
    <svg className="hero__city" viewBox="0 0 1600 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g fill="var(--city)">
        {BUILDINGS.map(([x, w, h]) => (
          <rect key={x} x={x} y={260 - h} width={w} height={h} />
        ))}
        <path d="M560 20v-20M990 40V4M1545 30V0" stroke="var(--city)" strokeWidth="4" />
      </g>
      <g fill="var(--window)">
        {BUILDINGS.flatMap(([x, w, h], b) =>
          Array.from({ length: Math.floor(w / 26) * 4 }, (_, i) => {
            const cols = Math.floor(w / 26);
            if ((i * 7 + b * 5) % 4 === 0) return null;
            return <rect key={`${b}-${i}`} x={x + 12 + (i % cols) * 24} y={260 - h + 16 + Math.floor(i / cols) * 24} width="11" height="13" />;
          })
        )}
      </g>
    </svg>
  );
}

export function Wires() {
  return (
    <svg className="hero__wires" viewBox="0 0 1600 700" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
      <g fill="none" stroke="var(--ink)" strokeWidth="3">
        <path d="M-20 40Q60 150 150 132T1620 20" />
        <path d="M-20 90Q60 190 150 172T1620 90" />
        <path d="M-20 60Q60 170 150 150T1620 50" strokeWidth="2" />
      </g>
      <g stroke="var(--ink)" strokeLinecap="round">
        <path d="M150 90V700" strokeWidth="15" />
        <path d="M84 132H216M96 172H204" strokeWidth="9" />
        <path d="M92 132v-14M124 132v-14M176 132v-14M208 132v-14M104 172v-12M196 172v-12" strokeWidth="7" />
      </g>
      <rect x="160" y="210" width="38" height="62" rx="8" fill="var(--ink)" />
    </svg>
  );
}

export function Character() {
  const o = { stroke: "var(--ink)", strokeWidth: 6, strokeLinejoin: "round", strokeLinecap: "round" };
  return (
    <svg className="hero__char" viewBox="0 0 320 600" aria-hidden="true">
      {/* legs and shoes */}
      <path d="M110 350l-6 212h46l12-150 12 150h46l-2-212z" fill="#2c3570" {...o} />
      <path d="M150 352l-2 60 14 0 12 150h20l-14-150 4-60z" fill="#1d2350" />
      <path d="M100 560h52v24H84c0-14 6-22 16-24zM172 560h52c10 2 16 10 16 24h-68z" fill="#fff" {...o} />
      <path d="M86 578h66M172 578h66" stroke="#ff3d3d" strokeWidth="5" />
      {/* right arm, behind the jacket flare */}
      <path d="M212 184c26 16 34 66 30 124-2 18-24 20-30 4l-12-90z" fill="#d9252f" {...o} />
      {/* jacket */}
      <path d="M134 152c-26 6-46 16-50 40l-6 130 16 4 4 36c40 8 80 6 116 0 24-6 42 2 62-14-20-18-32-42-40-78l-4-76c-6-24-30-36-54-42-12 12-32 12-44 0z" fill="#ff3d3d" {...o} />
      <path d="M232 196l4 74c8 36 20 60 40 78-20 16-38 8-62 14-14 2-28 4-42 4 30-20 44-50 40-92-2-30 6-56 20-78z" fill="#d9252f" />
      <path d="M98 344c40 9 84 8 118 0 18-4 34 0 46-6" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
      {/* star patch */}
      <path d="M154 212l8 21 22-4-14 17 14 17-22-4-8 21-8-21-22 4 14-17-14-17 22 4z" fill="#ffd21e" {...o} strokeWidth="5" />
      {/* left arm, hand in pocket */}
      <path d="M90 180c-26 26-34 82-28 132 4 20 24 24 34 10l12-86z" fill="#ff3d3d" {...o} />
      <path d="M62 300c10 6 24 8 36 6" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      {/* neck and hood */}
      <path d="M138 126h38v36c-10 10-28 10-38 0z" fill="#f2b591" {...o} />
      <path d="M118 160c10-14 20-8 26-4 10 8 20 8 30 0 8-6 18-8 26 6-14 34-66 34-82-2z" fill="#fff" {...o} />
      {/* hair, blown to the right */}
      <g className="hero__hair">
        <path d="M108 112c-14-40 4-78 44-82 26-4 46 6 56 26l32-10-18 24 34 6-32 14 22 22-32-4 6 26-24-12-6 24-18-14-14 18-14-16-16 12-4-20-14 6z" fill="#20244f" {...o} />
        <path d="M126 66c8-14 22-20 38-18-10 6-14 12-16 20 12-8 28-10 40-4-16 2-26 8-32 18-10-10-20-14-30-16z" fill="#5a78e8" />
      </g>
      {/* headphones */}
      <path d="M112 104C96 44 140 12 184 28" fill="none" stroke="var(--ink)" strokeWidth="17" strokeLinecap="round" />
      <path d="M112 104C96 44 140 12 184 28" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="112" cy="106" rx="14" ry="21" fill="#ffd21e" {...o} />
    </svg>
  );
}

export function Roof() {
  return (
    <svg className="hero__rail" viewBox="0 0 1600 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M0 22H1600M0 66H1600" stroke="var(--ink)" strokeWidth="9" />
      <path d={Array.from({ length: 27 }, (_, i) => `M${i * 62} 22V120`).join("")} stroke="var(--ink)" strokeWidth="6" />
    </svg>
  );
}
