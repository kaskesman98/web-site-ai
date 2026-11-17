import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { BRAND, FONT } from "../theme";

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const CTA_BUTTON_AT = 34;

export const CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.04 * Math.max(0, Math.sin(((frame - CTA_BUTTON_AT - 14) / 30) * Math.PI * 2)) * (frame > CTA_BUTTON_AT + 14 ? 1 : 0);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 90px", fontFamily: FONT.sans, color: BRAND.text, textAlign: "center" }}>
      <Interactive.Div
        name="Başlık"
        style={{
          fontSize: 112,
          fontWeight: 900,
          letterSpacing: -4,
          lineHeight: 1.02,
          opacity: interpolate(frame, [0, 10], [0, 1], clamp),
          translate: interpolate(frame, [0, 16], ["0px 50px", "0px 0px"], { ...clamp, easing: ease }),
        }}
      >
        Markanı
        <br />
        <span style={{ fontFamily: FONT.serif, fontStyle: "italic", fontWeight: 400, fontSize: 140, color: BRAND.accent, letterSpacing: -2 }}>
          birlikte büyütelim.
        </span>
      </Interactive.Div>
      <Interactive.Div
        name="Hesap"
        style={{
          marginTop: 70,
          fontSize: 64,
          fontWeight: 700,
          color: BRAND.text,
          opacity: interpolate(frame, [16, 26], [0, 1], clamp),
        }}
      >
        {BRAND.website}
      </Interactive.Div>
      <Interactive.Div
        name="Buton"
        style={{
          marginTop: 60,
          padding: "34px 70px",
          borderRadius: 999,
          backgroundColor: BRAND.accent,
          color: BRAND.bg,
          fontSize: 58,
          fontWeight: 900,
          scale: (
            interpolate(frame, [CTA_BUTTON_AT, CTA_BUTTON_AT + 12], [0, 1], {
              ...clamp,
              easing: Easing.spring({ damping: 10 }),
            }) * pulse
          ).toFixed(2),
        }}
      >
        DM'den yaz →
      </Interactive.Div>
    </AbsoluteFill>
  );
};
