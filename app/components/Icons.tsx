import type { ReactElement } from "react";

const R = "#d1393f"; // rojo
const RD = "#a82e34"; // rojo oscuro
const C = "#f6efdc"; // crema
const S = "#a9c2b3"; // salvia
const G = "#2f5a43"; // verde
const GL = "#4f8466"; // verde claro
const K = "#2a2b28"; // tinta
const O = "#d98a3d"; // jengibre
const Y = "#e9b949"; // dorado
const W = "#ffffff";

const icons = {
  copo: (
    <g stroke={C} strokeWidth="5" strokeLinecap="round" fill="none">
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a} 50 50)`}>
          <line x1="50" y1="10" x2="50" y2="90" />
          <polyline points="40,18 50,28 60,18" />
          <polyline points="40,82 50,72 60,82" />
        </g>
      ))}
    </g>
  ),
  jengibre: (
    <g>
      <path
        d="M50 8a13 13 0 0 1 13 13c0 4-2 7-4 9h14a8 8 0 0 1 0 16H65l6 30a8 8 0 0 1-15 4l-6-16-6 16a8 8 0 0 1-15-4l6-30H23a8 8 0 0 1 0-16h14c-2-2-4-5-4-9A13 13 0 0 1 50 8z"
        fill={O}
      />
      <circle cx="45" cy="19" r="2.2" fill={K} />
      <circle cx="55" cy="19" r="2.2" fill={K} />
      <path d="M44 25q6 5 12 0" stroke={K} strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="50" cy="44" r="2.8" fill={R} />
      <circle cx="50" cy="54" r="2.8" fill={R} />
      <path d="M22 38h6M72 38h6M33 78l4-3M67 78l-4-3" stroke={C} strokeWidth="3" strokeLinecap="round" />
      <path d="M44 32l6 4 6-4-6-3z" fill={GL} />
    </g>
  ),
  calcetin: (
    <g>
      <path d="M36 22h30v38l12 10a12 12 0 0 1-16 18L36 66z" fill={R} />
      <rect x="32" y="12" width="38" height="14" rx="5" fill={C} />
      <path d="M36 38h30M36 48h30" stroke={C} strokeWidth="3" strokeDasharray="4 4" />
      <path d="M62 80a12 12 0 0 0 16-10" stroke={C} strokeWidth="5" fill="none" />
    </g>
  ),
  arbol: (
    <g>
      <rect x="45" y="78" width="10" height="14" rx="2" fill="#7a4a2a" />
      <path d="M50 8L22 46h12L16 70h20L12 82h76L64 70h20L66 46h12z" fill={G} />
      <path d="M50 8L34 30h32z M30 54q20 8 40-2 M24 74q26 8 52-2" stroke={C} strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="44" r="3.5" fill={R} />
      <circle cx="60" cy="60" r="3.5" fill={Y} />
      <circle cx="38" cy="66" r="3.5" fill={Y} />
      <circle cx="64" cy="40" r="3" fill={R} />
      <path d="M50 2l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill={Y} />
    </g>
  ),
  baston: (
    <g>
      <path d="M38 92V34a16 16 0 0 1 32 0v6" stroke={C} strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M38 92V34a16 16 0 0 1 32 0v6" stroke={R} strokeWidth="14" fill="none" strokeLinecap="round" strokeDasharray="7 7" />
    </g>
  ),
  vela: (
    <g>
      <ellipse cx="50" cy="26" rx="16" ry="22" fill={Y} opacity=".25" />
      <path d="M50 6c6 8 8 14 0 24-8-10-6-16 0-24z" fill={Y} />
      <path d="M50 14c3 5 4 8 0 14-4-6-3-9 0-14z" fill={W} />
      <rect x="36" y="32" width="28" height="56" rx="4" fill={C} />
      <path d="M36 44q6 6 10 0t10 2v-8H36z" fill={W} opacity=".7" />
      <rect x="28" y="86" width="44" height="8" rx="4" fill={R} />
    </g>
  ),
  campana: (
    <g>
      <path d="M50 14a26 26 0 0 0-26 26v22l-8 12h68l-8-12V40a26 26 0 0 0-26-26z" fill={Y} />
      <path d="M32 40a18 18 0 0 1 10-16" stroke={W} strokeWidth="4" fill="none" strokeLinecap="round" opacity=".6" />
      <circle cx="50" cy="82" r="8" fill={RD} />
      <path d="M36 10q14 10 28 0" stroke={R} strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M50 8l-10-6v12zM50 8l10-6v12z" fill={R} />
    </g>
  ),
  estrella: (
    <g>
      <path d="M50 6l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 37l30-3z" fill={C} />
      <path d="M50 6l12 28 30 3-23 20 7 30-26-16z" fill="#efe1bd" />
    </g>
  ),
  lazo: (
    <g fill={R}>
      <path d="M50 44C38 20 12 18 14 36s24 14 36 8z" />
      <path d="M50 44c12-24 38-26 36-8s-24 14-36 8z" />
      <path d="M46 46L30 90l10-4 6 8 4-46zM54 46l16 44-10-4-6 8-4-46z" fill={RD} />
      <circle cx="50" cy="44" r="8" fill={RD} />
    </g>
  ),
  guante: (
    <g>
      <path d="M30 70V36a20 20 0 0 1 40 0v12l8-8a7 7 0 0 1 10 10L70 68v2z" fill={R} />
      <rect x="26" y="68" width="48" height="16" rx="5" fill={C} />
      <path d="M36 44q14 8 28 0M36 54q14 8 28 0" stroke={C} strokeWidth="3" fill="none" />
    </g>
  ),
  taza: (
    <g>
      <path d="M38 14q-6 8 0 14t0 14M52 10q-6 8 0 14t0 14" stroke={K} strokeWidth="3" fill="none" opacity=".35" strokeLinecap="round" />
      <path d="M20 44h54v24a22 22 0 0 1-22 22h-10a22 22 0 0 1-22-22z" fill={R} />
      <path d="M74 50h4a10 10 0 0 1 0 20h-6" stroke={R} strokeWidth="6" fill="none" />
      <ellipse cx="47" cy="44" rx="27" ry="6" fill="#7a4a2a" />
      <circle cx="40" cy="42" r="5" fill={W} />
      <circle cx="52" cy="43" r="4" fill={W} />
      <path d="M34 64h26" stroke={C} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 8" />
    </g>
  ),
  corona: (
    <g>
      <circle cx="50" cy="50" r="30" stroke={G} strokeWidth="16" fill="none" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <circle key={i} cx={50 + Math.cos(a) * 30} cy={50 + Math.sin(a) * 30} r="7" fill={i % 2 ? GL : G} />
        );
      })}
      {[0.3, 1.5, 2.6, 3.7, 4.9].map((a) => (
        <circle key={a} cx={50 + Math.cos(a) * 30} cy={50 + Math.sin(a) * 30} r="3.5" fill={R} />
      ))}
      <path d="M50 78l-10-8v14zM50 78l10-8v14z" fill={R} />
      <circle cx="50" cy="78" r="4" fill={RD} />
    </g>
  ),
  acebo: (
    <g>
      <path d="M50 52C34 28 14 40 10 32c8 12 0 20 8 26 8-6 16 4 32-6z" fill={G} />
      <path d="M50 52c16-24 36-12 40-20-8 12 0 20-8 26-8-6-16 4-32-6z" fill={GL} />
      <circle cx="44" cy="58" r="8" fill={R} />
      <circle cx="58" cy="58" r="8" fill={R} />
      <circle cx="51" cy="68" r="8" fill={RD} />
      <circle cx="41" cy="55" r="2" fill={W} opacity=".7" />
    </g>
  ),
  oso: (
    <g>
      <circle cx="26" cy="28" r="12" fill={W} />
      <circle cx="74" cy="28" r="12" fill={W} />
      <circle cx="26" cy="28" r="6" fill="#f0c9c0" />
      <circle cx="74" cy="28" r="6" fill="#f0c9c0" />
      <ellipse cx="50" cy="56" rx="34" ry="32" fill={W} />
      <circle cx="38" cy="50" r="3.5" fill={K} />
      <circle cx="62" cy="50" r="3.5" fill={K} />
      <circle cx="30" cy="62" r="5" fill="#f2a6a6" opacity=".7" />
      <circle cx="70" cy="62" r="5" fill="#f2a6a6" opacity=".7" />
      <ellipse cx="50" cy="66" rx="13" ry="10" fill="#e6d3b3" />
      <path d="M45 62h10l-5 5z" fill={K} />
      <path d="M50 67v4" stroke={K} strokeWidth="2" />
    </g>
  ),
  muneco: (
    <g>
      <circle cx="50" cy="68" r="24" fill={W} />
      <circle cx="50" cy="34" r="16" fill={W} />
      <rect x="34" y="8" width="32" height="10" rx="3" fill={K} />
      <rect x="40" y="0" width="20" height="12" rx="2" fill={K} />
      <rect x="40" y="12" width="20" height="3" fill={R} />
      <circle cx="44" cy="32" r="2.2" fill={K} />
      <circle cx="56" cy="32" r="2.2" fill={K} />
      <path d="M50 36l12 3-12 2z" fill={O} />
      <path d="M34 48q16 8 32 0l4 6q-10 2-6 14l-6 0q-2-10-24-14z" fill={R} />
      <circle cx="50" cy="62" r="2.5" fill={K} />
      <circle cx="50" cy="72" r="2.5" fill={K} />
      <circle cx="50" cy="82" r="2.5" fill={K} />
    </g>
  ),
  esfera: (
    <g>
      <path d="M50 2v14" stroke={Y} strokeWidth="2" />
      <rect x="42" y="14" width="16" height="10" rx="2" fill={Y} />
      <circle cx="50" cy="58" r="34" fill={R} />
      <path d="M17 50q33 14 66 0M17 66q33 14 66 0" stroke={C} strokeWidth="5" fill="none" />
      <path d="M22 58q4 4 8 0t8 0 8 0 8 0 8 0 8 0 8 0" stroke={Y} strokeWidth="3" fill="none" />
      <ellipse cx="36" cy="40" rx="6" ry="10" fill={W} opacity=".35" transform="rotate(30 36 40)" />
    </g>
  ),
  regalo: (
    <g>
      <rect x="14" y="40" width="72" height="50" rx="4" fill={C} />
      <rect x="10" y="30" width="80" height="16" rx="4" fill="#efe1bd" />
      <rect x="44" y="30" width="12" height="60" fill={R} />
      <path d="M50 30C40 10 22 14 28 26s22 4 22 4zM50 30c10-20 28-16 22-4s-22 4-22 4z" fill={R} />
    </g>
  ),
  gorro: (
    <g>
      <path d="M18 74Q26 30 56 22q24-6 26 26l-8 2q-2-16-14-14Q36 40 34 74z" fill={R} />
      <rect x="12" y="68" width="62" height="16" rx="8" fill={C} />
      <circle cx="78" cy="56" r="9" fill={C} />
    </g>
  ),
} satisfies Record<string, ReactElement>;

export type IconName = keyof typeof icons;

export function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}
