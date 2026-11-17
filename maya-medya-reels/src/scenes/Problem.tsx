import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { BRAND, FONT } from "../theme";

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const likes = Math.round(interpolate(frame, [20, 60], [0, 3], clamp));
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        gap: 80,
        fontFamily: FONT.sans,
        color: BRAND.text,
        scale: interpolate(frame, [0, 90], [1.04, 1], clamp),
      }}
    >
      <Interactive.Div
        name="Gönderi kartı"
        style={{
          width: 720,
          borderRadius: 44,
          backgroundColor: "#16191400",
          background: "linear-gradient(180deg, #1A1D17, #121410)",
          border: "2px solid #2A2F25",
          padding: 36,
          translate: interpolate(frame, [0, 18], ["0px 300px", "0px 0px"], { ...clamp, easing: ease }),
          opacity: interpolate(frame, [0, 10], [0, 1], clamp),
          rotate: interpolate(frame, [0, 18], ["-6deg", "-2deg"], { ...clamp, easing: ease }),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 28 }}>
          <div style={{ width: 70, height: 70, borderRadius: 35, backgroundColor: "#3A4034" }} />
          <div style={{ fontSize: 40, fontWeight: 700 }}>{BRAND.instaName}</div>
        </div>
        <div style={{ height: 520, borderRadius: 28, backgroundColor: "#262A21", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, color: BRAND.muted }}>
          yeni gönderi
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 28, fontSize: 46, fontWeight: 700 }}>
          <span style={{ color: "#FF4D6D" }}>♥</span>
          <span>{likes} beğeni</span>
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Metin"
        style={{
          textAlign: "center",
          fontSize: 76,
          fontWeight: 900,
          letterSpacing: -2,
          lineHeight: 1.1,
          padding: "0 90px",
          opacity: interpolate(frame, [30, 42], [0, 1], clamp),
          translate: interpolate(frame, [30, 46], ["0px 40px", "0px 0px"], { ...clamp, easing: ease }),
        }}
      >
        Paylaşıyorsun.
        <br />
        <span style={{ fontFamily: FONT.serif, fontStyle: "italic", fontWeight: 400, fontSize: 96, color: BRAND.accent }}>
          Ama kimse görmüyor.
        </span>
      </Interactive.Div>
    </AbsoluteFill>
  );
};
