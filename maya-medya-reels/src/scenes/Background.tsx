import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../theme";

// Hafif hareket eden yeşil parıltı + ince ızgara.
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 540], [20, 80]);
  const y = interpolate(frame, [0, 540], [15, 70]);
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x.toFixed(2)}% ${y.toFixed(2)}%, ${BRAND.accent}33 0%, transparent 45%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "90px 90px",
        }}
      />
    </AbsoluteFill>
  );
};
