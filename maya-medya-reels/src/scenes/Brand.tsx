import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { BRAND, FONT } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Brand: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: FONT.sans, color: BRAND.text }}>
      <Interactive.Div
        name="Logo"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          scale: interpolate(frame, [0, 20], [1.6, 1], {
            ...clamp,
            easing: Easing.spring({ damping: 14 }),
            output: "perceptual-scale",
          }),
          opacity: interpolate(frame, [0, 6], [0, 1], clamp),
        }}
      >
        <div style={{ fontSize: 230, fontWeight: 900, letterSpacing: -10, lineHeight: 0.85 }}>MAYA</div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ fontSize: 230, fontWeight: 900, letterSpacing: -10, lineHeight: 0.95 }}>MEDYA</div>
          <div style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: BRAND.accent, marginTop: 90 }} />
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Alt başlık"
        style={{
          marginTop: 50,
          fontFamily: FONT.serif,
          fontStyle: "italic",
          fontSize: 84,
          color: BRAND.accent,
          opacity: interpolate(frame, [18, 30], [0, 1], clamp),
          translate: interpolate(frame, [18, 32], ["0px 30px", "0px 0px"], clamp),
        }}
      >
        sosyal medya ajansı
      </Interactive.Div>
    </AbsoluteFill>
  );
};
