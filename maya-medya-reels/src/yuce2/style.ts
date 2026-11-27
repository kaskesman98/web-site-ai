import { loadFont } from "@remotion/google-fonts/BricolageGrotesque";
import { Easing, interpolate } from "remotion";

const bricolage = loadFont("normal", { weights: ["600", "800"], subsets: ["latin", "latin-ext"] });

// Neo-brutalist stil: açık zemin, kalın siyah çizgi, sert gölge, canlı renkler
export const K = {
  bg: "#FFF4DF",
  ink: "#141414",
  orange: "#FF6B35",
  yellow: "#FFD23F",
  blue: "#3BA4FF",
  green: "#2EC4B6",
  pink: "#FF8FAB",
  white: "#FFFFFF",
  font: bricolage.fontFamily,
};

export const INFO = {
  name: "Yüce Nakliyat",
  phone: "+90 (533) 778 73 61",
  web: "yücenakliyat.com",
};

export const box = (bg: string, shadow = 10): React.CSSProperties => ({
  backgroundColor: bg,
  border: `5px solid ${K.ink}`,
  borderRadius: 22,
  boxShadow: `${shadow}px ${shadow}px 0 ${K.ink}`,
});

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);

// Kutu gibi yukarıdan düşüp oturma
export const drop = (frame: number, start: number, r = 0) => ({
  opacity: interpolate(frame, [start, start + 3], [0, 1], clamp),
  translate: interpolate(frame, [start, start + 12], ["0px -260px", "0px 0px"], {
    ...clamp,
    easing: Easing.bezier(0.5, 0, 0.75, 0),
  }),
  rotate: interpolate(frame, [start + 12, start + 20], [`${r * 3}deg`, `${r}deg`], {
    ...clamp,
    easing: Easing.spring({ damping: 8 }),
  }),
});

// Damga gibi basılma
export const stamp = (frame: number, start: number) => ({
  opacity: interpolate(frame, [start, start + 3], [0, 1], clamp),
  scale: interpolate(frame, [start, start + 9], [1.8, 1], {
    ...clamp,
    easing: Easing.spring({ damping: 11 }),
    output: "perceptual-scale" as const,
  }),
});

export const slideIn = (frame: number, start: number, from = "0px 60px") => ({
  opacity: interpolate(frame, [start, start + 8], [0, 1], clamp),
  translate: interpolate(frame, [start, start + 14], [from, "0px 0px"], { ...clamp, easing: ease }),
});
