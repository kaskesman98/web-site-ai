import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { BRAND, FONT } from "../theme";

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const line = (start: number) => ({
    opacity: interpolate(frame, [start, start + 8], [0, 1], clamp),
    translate: interpolate(frame, [start, start + 14], ["0px 60px", "0px 0px"], { ...clamp, easing: ease }),
  });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        padding: "0 90px",
        fontFamily: FONT.sans,
        color: BRAND.text,
        scale: interpolate(frame, [0, 75], [1, 1.06], clamp),
      }}
    >
      <Interactive.Div name="Satır 1" style={{ fontSize: 110, fontWeight: 900, letterSpacing: -4, lineHeight: 1, ...line(0) }}>
        Markan
      </Interactive.Div>
      <Interactive.Div name="Satır 2" style={{ fontSize: 110, fontWeight: 900, letterSpacing: -4, lineHeight: 1.05, ...line(8) }}>
        sosyal medyada
      </Interactive.Div>
      <div style={{ position: "relative", alignSelf: "flex-start", marginTop: 18, ...line(18) }}>
        <div
          style={{
            position: "absolute",
            left: -10,
            right: -10,
            top: 6,
            bottom: 0,
            backgroundColor: BRAND.accent,
            transformOrigin: "left",
            scale: `${interpolate(frame, [26, 40], [0, 1], { ...clamp, easing: ease }).toFixed(2)} 1`,
          }}
        />
        <Interactive.Div
          name="Vurgu"
          style={{ position: "relative", fontFamily: FONT.serif, fontStyle: "italic", fontSize: 150, lineHeight: 1.1, padding: "0 6px", color: interpolate(frame, [30, 36], [0, 1], clamp) > 0.5 ? BRAND.bg : BRAND.text }}
        >
          görünmez mi?
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
