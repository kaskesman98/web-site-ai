import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { BRAND, FONT } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const PUNCH_WORDS = ["Planla.", "Üret.", "Büyüt."];
export const PUNCH_GAP = 20;

export const Punch: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", fontFamily: FONT.sans, color: BRAND.text }}>
      {PUNCH_WORDS.map((w, i) => {
        const start = 4 + i * PUNCH_GAP;
        const last = i === PUNCH_WORDS.length - 1;
        return (
          <div
            key={w}
            style={{
              fontSize: last ? 220 : 170,
              fontWeight: 900,
              letterSpacing: -7,
              lineHeight: 1.05,
              color: last ? BRAND.accent : BRAND.text,
              opacity: interpolate(frame, [start, start + 4], [0, 1], clamp),
              scale: interpolate(frame, [start, start + 10], [1.5, 1], {
                ...clamp,
                easing: Easing.spring({ damping: 12 }),
                output: "perceptual-scale",
              }),
            }}
          >
            {w}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
