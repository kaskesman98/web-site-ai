import { K } from "./style";

const s = { fill: "none", stroke: K.ink, strokeWidth: 5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Icon: React.FC<{ name: string; size?: number }> = ({ name, size = 90 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64">
    {name === "ev" && (
      <>
        <path d="M8 30 L32 10 L56 30" {...s} />
        <path d="M14 26 V54 H50 V26" {...s} />
        <rect x="26" y="38" width="12" height="16" {...s} />
      </>
    )}
    {name === "ofis" && (
      <>
        <rect x="14" y="8" width="36" height="48" rx="2" {...s} />
        <path d="M22 18 H28 M36 18 H42 M22 28 H28 M36 28 H42 M22 38 H28 M36 38 H42 M28 56 V48 H36 V56" {...s} />
      </>
    )}
    {name === "asansor" && (
      <>
        <path d="M18 56 V8 M46 56 V8" {...s} />
        <rect x="22" y="24" width="20" height="14" {...s} />
        <path d="M32 6 V20 M27 11 L32 6 L37 11" {...s} />
      </>
    )}
    {name === "koltuk" && (
      <>
        <path d="M10 36 V28 a6 6 0 0 1 12 0 V36 M42 36 V28 a6 6 0 0 1 12 0 V36" {...s} />
        <path d="M14 24 V18 a4 4 0 0 1 4 -4 H46 a4 4 0 0 1 4 4 V24" {...s} />
        <path d="M10 36 H54 V46 H10 Z M14 46 V52 M50 46 V52" {...s} />
      </>
    )}
    {name === "koli" && (
      <>
        <path d="M8 22 L32 10 L56 22 V48 L32 58 L8 48 Z" {...s} />
        <path d="M8 22 L32 34 L56 22 M32 34 V58" {...s} />
      </>
    )}
    {name === "tel" && (
      <path
        d="M20 8 L28 20 L22 26 C26 34 30 38 38 42 L44 36 L56 44 L50 54 C30 54 10 34 10 14 Z"
        {...s}
      />
    )}
    {name === "wa" && (
      <>
        <path d="M12 54 L16 42 A22 22 0 1 1 24 50 Z" {...s} />
        <path d="M24 24 C24 34 30 40 40 42 L44 37 L38 33 L35 36 C31 34 29 32 28 28 L31 25 L27 19 Z" {...s} strokeWidth={3} />
      </>
    )}
  </svg>
);

export const Truck: React.FC<{ width?: number; color?: string }> = ({ width = 200, color = K.orange }) => (
  <svg width={width} height={width * 0.62} viewBox="0 0 200 124">
    <rect x="6" y="8" width="118" height="84" rx="8" fill={K.white} stroke={K.ink} strokeWidth={6} />
    <text x="65" y="60" textAnchor="middle" fontFamily={K.font} fontWeight={800} fontSize={30} fill={K.ink}>
      YÜCE
    </text>
    <path d="M124 34 H162 L190 64 V92 H124 Z" fill={color} stroke={K.ink} strokeWidth={6} strokeLinejoin="round" />
    <path d="M136 44 H158 L174 62 H136 Z" fill="#BFE3FF" stroke={K.ink} strokeWidth={5} strokeLinejoin="round" />
    <circle cx="44" cy="100" r="16" fill={K.ink} />
    <circle cx="44" cy="100" r="6" fill={K.white} />
    <circle cx="160" cy="100" r="16" fill={K.ink} />
    <circle cx="160" cy="100" r="6" fill={K.white} />
  </svg>
);
