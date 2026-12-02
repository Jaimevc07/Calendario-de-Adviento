// Decoración de fondo: guirnalda de luces, luna y paisaje nevado (SVG puro).

const COLORES_LUZ = ["#e9b949", "#d1393f", "#7fc8a9", "#f6efdc", "#e58bb0"];

export function Lights() {
  const n = 18;
  return (
    <div className="guirnalda" aria-hidden="true">
      <svg viewBox="0 0 1000 80" preserveAspectRatio="none" className="guirnalda-cable">
        <path d="M0 10 Q 83 60 166 14 T 333 14 T 500 14 T 666 14 T 833 14 T 1000 10" />
      </svg>
      <div className="guirnalda-luces">
        {Array.from({ length: n }).map((_, i) => {
          const x = (i + 0.5) / n;
          // posición vertical siguiendo la curva del cable (6 ondas)
          const y = 14 + Math.abs(Math.sin(x * Math.PI * 6)) * 26;
          return (
            <span
              key={i}
              className="luz"
              style={{
                left: `${x * 100}%`,
                top: `${y}px`,
                ["--c" as string]: COLORES_LUZ[i % COLORES_LUZ.length],
                animationDelay: `${(i * 0.37) % 2}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export function Moon() {
  return <div className="luna" aria-hidden="true" />;
}

export function Landscape() {
  return (
    <div className="paisaje" aria-hidden="true">
      <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice">
        {/* colina lejana */}
        <path d="M0 150 Q 200 90 420 140 T 820 120 T 1200 130 V260 H0z" fill="#3e5f4d" />
        {/* pinos lejanos */}
        {[90, 160, 640, 700, 1040, 1110].map((x, i) => (
          <path
            key={x}
            d={`M${x} ${118 - (i % 2) * 10}l18 34h-8l14 26h-48l14-26h-8z`}
            fill="#2f4c3d"
          />
        ))}
        {/* casita */}
        <g transform="translate(860 112)">
          <rect x="0" y="22" width="56" height="40" fill="#7a3a33" />
          <path d="M-8 24 L28 -4 L64 24z" fill="#f4edd9" />
          <rect x="20" y="36" width="16" height="14" fill="#f6d98b" className="ventana" />
          <rect x="40" y="2" width="8" height="16" fill="#5a2a25" />
        </g>
        {/* colina cercana */}
        <path d="M0 200 Q 300 140 600 190 T 1200 180 V260 H0z" fill="#f4edd9" />
        <path d="M0 200 Q 300 140 600 190 T 1200 180" stroke="#ffffff" strokeWidth="4" fill="none" opacity=".7" />
        {/* pinos cercanos */}
        {[60, 250, 470, 980, 1150].map((x, i) => {
          const s = 1 + (i % 3) * 0.25;
          return (
            <g key={x} transform={`translate(${x} ${178 - i * 2}) scale(${s})`}>
              <rect x="-4" y="-2" width="8" height="12" fill="#6b4226" />
              <path d="M0 -70l22 32h-10l18 26h-60l18-26h-10z" fill="#2f5a43" />
              <path d="M0 -70l10 15h-20z M-14 -36q14 6 28 0 M-20 -12q20 7 40 0" fill="#ffffff" stroke="#ffffff" strokeWidth="3" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
