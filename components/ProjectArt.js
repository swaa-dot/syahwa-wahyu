// Cel-shaded cover art for each project: flat colour, one shadow tone, ink outline.
const INK = "#12142b";
const line = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" };

function Cloud({ x, y, s = 1, fill = "#fff", shade = "#cfe3ff" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M10 60C-12 58-10 28 14 30 14 4 50-4 60 16 78 2 104 14 100 36c22 0 20 26 0 24z" fill={fill} {...line} />
      <path d="M12 56C4 54 2 48 4 44c14 8 60 10 104-4 6 6 2 16-8 16z" fill={shade} />
    </g>
  );
}

const ART = {
  "blue-cycle-gas": (
    <>
      <rect width="400" height="260" fill="#1677ff" />
      <path d="M200 130L-60-40h180zM200 130L460-60v150zM200 130L460 300H260zM200 130L-60 300V150z" fill="#3f92ff" />
      <path d="M206 16c8 42 62 60 62 126 0 46-30 78-68 78s-68-32-68-76c0-32 18-46 26-72 12 8 18 20 20 32 16-22 28-50 28-88z" fill="#5fd4ff" {...line} />
      <path d="M150 180c-8-40 14-54 20-74 8 14 8 24 8 34 10-14 18-24 20-40 14 24 36 44 34 74-2 26-20 40-36 40-24 0-42-14-46-34z" fill="#fff" />
      <path d="M268 142c0 46-30 78-68 78-14 0-28-5-39-13 60 8 92-30 82-109 14 12 25 26 25 44z" fill="#1fa9ef" />
      <path d="M96 236h208" fill="none" {...line} strokeWidth="10" />
    </>
  ),
  ecosky: (
    <>
      <rect width="400" height="260" fill="#ffd21e" />
      <circle cx="292" cy="78" r="46" fill="#fff" {...line} />
      <path d="M0 200q100-46 200 0t200-6v70H0z" fill="#17b978" {...line} />
      <path d="M0 232q120-30 220 4t180-6v40H0z" fill="#0e8f5b" />
      <Cloud x="30" y="34" s="1.15" />
      <path d="M200 70c30 44 50 66 50 94 0 28-22 48-50 48s-50-20-50-48c0-28 20-50 50-94z" fill="#ff9d1e" {...line} />
      <path d="M250 164c0 28-22 48-50 48-16 0-30-6-39-17 50 4 66-30 56-90 20 28 33 40 33 59z" fill="#e8780b" />
      <path d="M176 148c-6 10-8 20-4 30" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
    </>
  ),
  "pos-kasir": (
    <>
      <rect width="400" height="260" fill="#ff3d3d" />
      <path d="M0 260L400 0v90L130 260z" fill="#ff6a5c" />
      <g transform="rotate(-9 200 130)">
        <path d="M138 20h120v196l-15-12-15 12-15-12-15 12-15-12-15 12-15-12-15 12z" fill="#fff" {...line} />
        <path d="M238 22h18v190l-13-11-5 4z" fill="#d6dced" />
        <path d="M158 52h52M158 78h74M158 100h74M158 122h48" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <path d="M158 156h72" fill="none" stroke="#ff3d3d" strokeWidth="14" strokeLinecap="round" />
      </g>
      <circle cx="292" cy="176" r="38" fill="#ffd21e" {...line} />
      <path d="M326 164a38 38 0 0 1-60 40c30 4 54-10 60-40z" fill="#f0a800" />
      <path d="M292 158v36" fill="none" {...line} strokeWidth="8" />
    </>
  ),
  "kos-teduh": (
    <>
      <rect width="400" height="260" fill="#2b2f7a" />
      <circle cx="92" cy="66" r="32" fill="#ffe98a" {...line} />
      <path d="M160 40h.1M330 50h.1M250 26h.1M36 130h.1M372 110h.1M130 100h.1" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <path d="M0 222h400v40H0z" fill="#17195a" />
      <path d="M132 126h156v98H132z" fill="#fff" {...line} />
      <path d="M252 128h34v94h-34z" fill="#c9cdf0" />
      <path d="M112 130l98-70 98 70z" fill="#ff3d3d" {...line} />
      <path d="M194 224v-54h36v54z" fill="#1677ff" {...line} />
      <path d="M150 148h28v28h-28zM246 148h28v28h-28z" fill="#ffd21e" {...line} />
      <path d="M340 224v-50" fill="none" {...line} strokeWidth="9" />
      <path d="M340 92c34 0 46 32 34 52 8 26-14 40-34 40s-42-14-34-40c-12-20 0-52 34-52z" fill="#17b978" {...line} />
      <path d="M374 144c8 26-14 38-34 38-8 0-17-2-24-7 36 2 52-24 46-65 14 8 18 22 12 34z" fill="#0e8f5b" />
    </>
  ),
  "simple-web-weather": (
    <>
      <rect width="400" height="260" fill="#8fdcff" />
      <path d="M400 0v260H210L290 0z" fill="#3b5bdb" />
      <g transform="translate(142 104)">
        <path d="M0-82l12 24 22-15 3 27 27-3-15 22 24 12-24 12 15 22-27-3-3 27-22-15L0 82l-12-24-22 15-3-27-27 3 15-22-24-12 24-12-15-22 27 3 3-27 22 15z" fill="#ffd21e" {...line} />
        <circle r="34" fill="#fff" {...line} />
      </g>
      <Cloud x="170" y="82" s="1.6" />
      <path d="M214 200l-10 28M254 200l-10 28M294 200l-10 28M334 200l-10 28" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
    </>
  ),
};

export default function ProjectArt({ slug }) {
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {ART[slug] || ART["blue-cycle-gas"]}
    </svg>
  );
}
