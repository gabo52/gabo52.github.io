// Ilustración de un barrido sectorial en modo B: línea pleural y líneas A
// (reverberaciones a múltiplos de la profundidad de la pleura). Decorativa.

const APEX = { x: 200, y: 24 };
const HALF_ANGLE = 40; // grados a cada lado de la vertical
const R_OUT = 262;
const R_IN = 16;
const PLEURA = 68;

const rad = (deg: number) => (deg * Math.PI) / 180;
const pt = (r: number, deg: number) => ({
  x: +(APEX.x + r * Math.sin(rad(deg))).toFixed(1),
  y: +(APEX.y + r * Math.cos(rad(deg))).toFixed(1),
});

/** Arco centrado en el transductor, de -a a +a grados. */
function arc(r: number, a = HALF_ANGLE) {
  const p1 = pt(r, -a);
  const p2 = pt(r, a);
  return `M${p1.x},${p1.y} A${r},${r} 0 0 0 ${p2.x},${p2.y}`;
}

const L = pt(R_OUT, -HALF_ANGLE);
const R = pt(R_OUT, HALF_ANGLE);
const li = pt(R_IN, -HALF_ANGLE);
const ri = pt(R_IN, HALF_ANGLE);
const FAN = `M${li.x},${li.y} L${L.x},${L.y} A${R_OUT},${R_OUT} 0 0 0 ${R.x},${R.y} L${ri.x},${ri.y} A${R_IN},${R_IN} 0 0 1 ${li.x},${li.y} Z`;

// Speckle determinista (mismo resultado en cada build).
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SPECKLE = (() => {
  const rnd = mulberry32(52);
  const dots: { x: number; y: number; s: number; o: number }[] = [];
  for (let i = 0; i < 520; i++) {
    const r = R_IN + 4 + rnd() * (R_OUT - R_IN - 6);
    const deg = (rnd() * 2 - 1) * (HALF_ANGLE - 1);
    const { x, y } = pt(r, deg);
    const nearLine = [PLEURA, PLEURA * 2, PLEURA * 3].some((d) => Math.abs(r - d) < 5);
    const depthFade = 1 - r / (R_OUT * 1.35);
    const o = +((nearLine ? 0.55 : 0.08 + rnd() * 0.32) * depthFade).toFixed(2);
    dots.push({ x, y, s: +(0.6 + rnd() * 1.3).toFixed(1), o });
  }
  return dots;
})();

const DEPTH_TICKS = [1, 2, 3, 4, 5, 6, 7, 8];

export function HeroFigure({ caption }: { caption: string }) {
  return (
    <figure className="w-full">
      <div className="relative overflow-hidden rounded-lg border border-line bg-[var(--scan-bg)] shadow-[0_1px_0_var(--line)]">
        <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 font-mono text-[10px] tracking-widest text-[var(--scan-ink)]/60 uppercase">
          <span>LUS · B-mode</span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-[#5fd4c3]" aria-hidden="true" />
            live
          </span>
        </div>
        <svg viewBox="0 0 400 300" className="block w-full" role="img" aria-label={caption}>
          <defs>
            <clipPath id="fan">
              <path d={FAN} />
            </clipPath>
            <radialGradient id="fanbg" cx="200" cy="24" r="270" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#1d2a2c" />
              <stop offset="1" stopColor="#0a0f11" />
            </radialGradient>
            <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5fd4c3" stopOpacity="0.55" />
              <stop offset="1" stopColor="#5fd4c3" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path d={FAN} fill="url(#fanbg)" />
          <g clipPath="url(#fan)">
            {SPECKLE.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={d.s} fill="#dff3ef" opacity={d.o} />
            ))}
            {/* Línea pleural (brillante) y líneas A (reverberaciones, más tenues) */}
            <path d={arc(PLEURA, 30)} stroke="#e9fbf7" strokeWidth="3" fill="none" opacity="0.85" />
            <path d={arc(PLEURA * 2, 26)} stroke="#cfe9e4" strokeWidth="2.2" fill="none" opacity="0.4" />
            <path d={arc(PLEURA * 3, 22)} stroke="#cfe9e4" strokeWidth="1.8" fill="none" opacity="0.18" />
            <g className="scan-sweep">
              <path d={`M200,24 L${pt(R_OUT, -1.6).x},${pt(R_OUT, -1.6).y} L${pt(R_OUT, 1.6).x},${pt(R_OUT, 1.6).y} Z`} fill="url(#beam)" />
            </g>
          </g>
          <path d={FAN} fill="none" stroke="#5fd4c3" strokeOpacity="0.25" />

          {/* Escala de profundidad */}
          <g fontFamily="var(--font-plex-mono), monospace" fontSize="8" fill="#cfe9e4" fillOpacity="0.55">
            {DEPTH_TICKS.map((cm) => {
              const y = APEX.y + (cm * (R_OUT - 10)) / 8;
              return (
                <g key={cm}>
                  <line x1="384" x2="390" y1={y} y2={y} stroke="#cfe9e4" strokeOpacity="0.4" />
                  <text x="378" y={y + 3} textAnchor="end">{cm}</text>
                </g>
              );
            })}
            <text x="390" y="14" textAnchor="end">cm</text>
            <text x="10" y="14">pleura → A-lines</text>
          </g>
        </svg>
      </div>
      <figcaption className="mt-3 font-mono text-[11px] text-faint">{caption}</figcaption>
    </figure>
  );
}
