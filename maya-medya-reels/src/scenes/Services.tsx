import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { BRAND, FONT } from "../theme";

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const SERVICES = [
  "Strateji & içerik planı",
  "Fotoğraf & grafik tasarım",
  "Reels & video kurgu",
  "Reklam yönetimi",
];
export const SERVICE_START = 24;
export const SERVICE_GAP = 20;

export const Services: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 90px", fontFamily: FONT.sans, color: BRAND.text }}>
      <Interactive.Div
        name="Başlık"
        style={{
          fontSize: 100,
          fontWeight: 900,
          letterSpacing: -3,
          marginBottom: 70,
          opacity: interpolate(frame, [0, 10], [0, 1], clamp),
          translate: interpolate(frame, [0, 16], ["0px 40px", "0px 0px"], { ...clamp, easing: ease }),
        }}
      >
        Ne <span style={{ fontFamily: FONT.serif, fontStyle: "italic", fontWeight: 400, color: BRAND.accent }}>yapıyoruz?</span>
      </Interactive.Div>
      {SERVICES.map((s, i) => {
        const start = SERVICE_START + i * SERVICE_GAP;
        return (
          <div
            key={s}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 34,
              padding: "34px 0",
              borderTop: "2px solid #2A2F25",
              opacity: interpolate(frame, [start, start + 8], [0, 1], clamp),
              translate: interpolate(frame, [start, start + 14], ["120px 0px", "0px 0px"], { ...clamp, easing: ease }),
            }}
          >
            <div
              style={{
                width: 76,
                height: 76,
                flexShrink: 0,
                borderRadius: 38,
                backgroundColor: BRAND.accent,
                color: BRAND.bg,
                fontSize: 44,
                fontWeight: 900,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                scale: interpolate(frame, [start + 4, start + 14], [0, 1], {
                  ...clamp,
                  easing: Easing.spring({ damping: 10 }),
                  output: "perceptual-scale",
                }),
              }}
            >
              ✓
            </div>
            <div style={{ fontSize: 60, fontWeight: 700, letterSpacing: -1 }}>{s}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
