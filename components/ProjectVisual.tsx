// Visuales abstractos para las tarjetas de proyectos (sin capturas de clientes).
export type VisualKind = "tunnel" | "flow" | "browser";

export default function ProjectVisual({ kind, seed = 0 }: { kind: VisualKind; seed?: number }) {
  if (kind === "tunnel") {
    return (
      <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="tg" cx="50%" cy="50%" r="60%">
            <stop offset="0" stopColor="#00c6d7" stopOpacity="0.35" />
            <stop offset="1" stopColor="#00c6d7" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="320" height="180" fill="url(#tg)" />
        {Array.from({ length: 9 }).map((_, i) => {
          const s = 1 - i * 0.105;
          return (
            <rect
              key={i}
              x={160 - 150 * s}
              y={90 - 84 * s}
              width={300 * s}
              height={168 * s}
              rx={10 * s}
              fill="none"
              stroke="#00c6d7"
              strokeOpacity={0.12 + i * 0.07}
              strokeWidth="1"
            />
          );
        })}
        {[0, 1, 2, 3].map((i) => {
          const pts = [
            [10, 6, 128, 70],
            [310, 6, 192, 70],
            [10, 174, 128, 110],
            [310, 174, 192, 110],
          ][i];
          return <line key={i} x1={pts[0]} y1={pts[1]} x2={pts[2]} y2={pts[3]} stroke="#00c6d7" strokeOpacity="0.25" />;
        })}
      </svg>
    );
  }

  if (kind === "flow") {
    const nodes = [
      { x: 28, y: 72, t: "Sheet" },
      { x: 120, y: 30, t: "Email" },
      { x: 120, y: 114, t: "WhatsApp" },
      { x: 220, y: 72, t: "Replies" },
    ];
    return (
      <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
        <g stroke="#00c6d7" strokeOpacity="0.45" fill="none" strokeWidth="1.5">
          <path d="M98 90 C110 90 104 52 120 52" />
          <path d="M98 90 C110 90 104 136 120 136" />
          <path d="M196 52 C210 52 206 90 220 90" />
          <path d="M196 136 C210 136 206 90 220 90" />
        </g>
        {nodes.map((n) => (
          <g key={n.t}>
            <rect x={n.x} y={n.y} width="76" height="36" rx="9" fill="#0f1822" stroke="#1a2836" />
            <circle cx={n.x + 14} cy={n.y + 18} r="4" fill="#00c6d7" />
            <text x={n.x + 24} y={n.y + 22} fill="#f2f7fa" fontSize="11" fontFamily="ui-monospace, monospace">
              {n.t}
            </text>
          </g>
        ))}
        <text x="298" y="94" fill="#9db0bd" fontSize="16" textAnchor="end">
          ✓
        </text>
      </svg>
    );
  }

  // Ventana de navegador esquemática; el "seed" varía la composición.
  const hero = [
    { h: 52, cols: 1 },
    { h: 40, cols: 2 },
    { h: 58, cols: 3 },
    { h: 46, cols: 2 },
  ][seed % 4];
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
      <rect x="18" y="14" width="284" height="166" rx="10" fill="#0b131c" stroke="#1a2836" />
      <rect x="18" y="14" width="284" height="20" rx="10" fill="#111c27" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={32 + i * 10} cy="24" r="3" fill="#2a3a48" />
      ))}
      <rect x="70" y="19" width="150" height="10" rx="5" fill="#1a2836" />
      <rect x="32" y="46" width="256" height={hero.h} rx="6" fill="#00c6d7" fillOpacity="0.12" stroke="#00c6d7" strokeOpacity="0.25" />
      <rect x="44" y={58} width="120" height="8" rx="4" fill="#f2f7fa" fillOpacity="0.7" />
      <rect x="44" y={72} width="84" height="6" rx="3" fill="#9db0bd" fillOpacity="0.6" />
      {Array.from({ length: hero.cols }).map((_, i) => {
        const w = (256 - (hero.cols - 1) * 8) / hero.cols;
        return <rect key={i} x={32 + i * (w + 8)} y={54 + hero.h} width={w} height="26" rx="5" fill="#111c27" stroke="#1a2836" />;
      })}
    </svg>
  );
}
