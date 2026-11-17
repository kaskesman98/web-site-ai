import { AbsoluteFill, Easing, Img, Interactive, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { ICE } from "./theme";
import { CUE, DUR } from "./timeline";
import { useBrand } from "./brand";

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const base: React.CSSProperties = { fontFamily: FONT.sans, color: ICE.text };
const display: React.CSSProperties = { fontFamily: ICE.display, textTransform: "uppercase", lineHeight: 1, transform: "skewX(-8deg)" };

const rise = (frame: number, start: number, dist = 50) => ({
  opacity: interpolate(frame, [start, start + 8], [0, 1], clamp),
  translate: interpolate(frame, [start, start + 14], [`0px ${dist}px`, "0px 0px"], { ...clamp, easing: ease }),
});
const pop = (frame: number, start: number, from = 1.5) => ({
  opacity: interpolate(frame, [start, start + 4], [0, 1], clamp),
  scale: interpolate(frame, [start, start + 10], [from, 1], {
    ...clamp,
    easing: Easing.spring({ damping: 12 }),
    output: "perceptual-scale" as const,
  }),
});
const glide = (frame: number, start: number, from = -900) => ({
  opacity: interpolate(frame, [start, start + 6], [0, 1], clamp),
  translate: interpolate(frame, [start, start + 16], [`${from}px 0px`, "0px 0px"], { ...clamp, easing: ease }),
});

// Arka plan: koyu zemin, mavi parıltı, buz yüzeyi ve deterministik kar taneleri
const FLAKES = Array.from({ length: 46 }, (_, i) => ({
  x: (i * 137.508) % 100,
  size: 4 + ((i * 7) % 9),
  speed: 1.2 + ((i * 13) % 10) / 6,
  offset: (i * 211) % 1920,
  drift: ((i * 31) % 40) - 20,
}));

export const IceBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBrand();
  return (
    <AbsoluteFill style={{ backgroundColor: ICE.bg }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 35%, ${b.glow}40 0%, transparent 55%)` }} />
      <AbsoluteFill
        style={{
          top: "72%",
          background: `linear-gradient(180deg, transparent, ${ICE.ice}14 40%, ${ICE.ice}22)`,
        }}
      />
      {FLAKES.map((f, i) => {
        const y = (f.offset + frame * f.speed * 3) % 2000 - 40;
        const x = f.x * 10.8 + Math.sin((frame + i * 20) / 40) * f.drift;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: Math.round(x * 100) / 100,
              top: Math.round(y * 100) / 100,
              width: f.size,
              height: f.size,
              borderRadius: f.size,
              backgroundColor: ICE.ice,
              opacity: 0.25 + (f.size / 13) * 0.4,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Buzda bırakılan paten izi
const Trail: React.FC<{ frame: number; start: number }> = ({ frame, start }) => {
  const b = useBrand();
  const len = 2600;
  const off = interpolate(frame, [start, start + 30], [len, 0], { ...clamp, easing: ease });
  return (
    <svg width={1080} height={500} style={{ position: "absolute", bottom: 160, left: 0 }}>
      <path
        d="M -40 420 C 260 420, 300 140, 560 180 S 900 420, 1140 120"
        fill="none"
        stroke={ICE.ice}
        strokeOpacity={0.55}
        strokeWidth={8}
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={Math.round(off)}
      />
      <path
        d="M -40 450 C 260 450, 320 170, 580 210 S 920 450, 1140 150"
        fill="none"
        stroke={b.accent}
        strokeOpacity={0.7}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={Math.round(off)}
      />
    </svg>
  );
};

export const IceHook: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBrand();
  return (
    <AbsoluteFill style={{ ...base, padding: "0 90px", justifyContent: "center", scale: interpolate(frame, [0, DUR.hook], [1, 1.05], clamp) }}>
      <Trail frame={frame} start={CUE.h2 - 6} />
      <div style={{ marginTop: -280 }}>
        <Interactive.Div name="Satır 1" style={{ ...display, fontSize: 112, ...glide(frame, 2) }}>
          Hiç buz
        </Interactive.Div>
        <Interactive.Div name="Satır 2" style={{ ...display, fontSize: 112, marginTop: 10, ...glide(frame, 8) }}>
          pateni
        </Interactive.Div>
        <Interactive.Div name="Satır 3" style={{ ...display, fontSize: 112, marginTop: 10, ...glide(frame, 14) }}>
          yapmadın mı?
        </Interactive.Div>
        <Interactive.Div
          name="Cevap"
          style={{ ...display, fontSize: 96, marginTop: 60, color: b.accent, ...pop(frame, CUE.h2 - 2) }}
        >
          Sorun değil.
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};

export const PAIN_CUES = [CUE.p1, CUE.p2];
const PAINS = ["“Düşerim diye korkuyorum.”", "“Nereden başlayacağımı bilmiyorum.”"];

export const IcePain: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBrand();
  return (
    <AbsoluteFill style={{ ...base, padding: "0 90px", justifyContent: "center", gap: 40 }}>
      {PAINS.map((p, i) => (
        <div
          key={p}
          style={{
            alignSelf: i % 2 ? "flex-end" : "flex-start",
            maxWidth: 820,
            padding: "40px 50px",
            borderRadius: 44,
            backgroundColor: ICE.card,
            border: `2px solid ${ICE.line}`,
            fontSize: 62,
            fontWeight: 700,
            lineHeight: 1.15,
            ...pop(frame, PAIN_CUES[i] - 2, 0.6),
          }}
        >
          {p}
        </div>
      ))}
      <Interactive.Div name="Cevap" style={{ marginTop: 70, textAlign: "center", ...rise(frame, CUE.p3 - 2) }}>
        <div style={{ ...display, fontSize: 84 }}>Hepimiz</div>
        <div style={{ ...display, fontSize: 110, color: b.accent, marginTop: 12 }}>sıfırdan</div>
        <div style={{ ...display, fontSize: 84, marginTop: 12 }}>başladık.</div>
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const IceBrand: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBrand();
  return (
    <AbsoluteFill style={{ ...base, alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: 450,
          background: `radial-gradient(circle, ${b.accent}55 0%, transparent 65%)`,
          scale: interpolate(frame, [0, 30], [0.6, 1.1], { ...clamp, easing: ease }),
          marginTop: -200,
        }}
      />
      <Interactive.Div
        name="Logo"
        style={{
          marginTop: -120,
          translate: interpolate(frame, [0, 22], ["0px 600px", "0px 0px"], { ...clamp, easing: ease }),
          opacity: interpolate(frame, [0, 8], [0, 1], clamp),
          scale: interpolate(frame, [22, DUR.brand], [1, 1.04], clamp),
        }}
      >
        <Img src={staticFile(b.logo)} style={{ width: b.logoSize, height: b.logoSize, display: "block" }} />
      </Interactive.Div>
      <Interactive.Div
        name="Yer"
        style={{
          ...display,
          fontSize: 76,
          marginTop: 36,
          padding: "22px 46px",
          backgroundColor: b.accent,
          color: b.onAccent,
          ...pop(frame, CUE.b1 + 30, 0.7),
        }}
      >
        {b.place}
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const STEP_CUES = [CUE.s1, CUE.s2, CUE.s3, CUE.s4];
const STEPS = ["Buzda dengede durmak", "Güvenli düşüp kalkmak", "İleri kaymak", "Durmayı öğrenmek"];

export const IceSteps: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBrand();
  return (
    <AbsoluteFill style={{ ...base, padding: "0 90px", justifyContent: "center" }}>
      <Interactive.Div name="Etiket" style={{ fontSize: 48, fontWeight: 700, letterSpacing: 4, color: ICE.muted, ...rise(frame, CUE.s0 - 8, 30) }}>
        YENİ BAŞLAYANLAR İÇİN
      </Interactive.Div>
      <Interactive.Div name="Başlık" style={{ ...display, fontSize: 116, color: b.accent, marginTop: 16, marginBottom: 60, ...glide(frame, CUE.s0 - 2) }}>
        Temel eğitim
      </Interactive.Div>
      {STEPS.map((s, i) => {
        const start = STEP_CUES[i] - 4;
        return (
          <div
            key={s}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 36,
              padding: "30px 0",
              borderTop: `2px solid ${ICE.line}`,
              ...glide(frame, start, 160),
            }}
          >
            <div
              style={{
                width: 100,
                height: 90,
                flexShrink: 0,
                backgroundColor: b.accent,
                color: b.onAccent,
                fontFamily: ICE.display,
                fontSize: 54,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: "skewX(-12deg)",
              }}
            >
              {i + 1}
            </div>
            <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: -1 }}>{s}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const IcePunch: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBrand();
  return (
    <AbsoluteFill style={{ ...base, justifyContent: "center", alignItems: "center", textAlign: "center" }}>
      <Trail frame={frame} start={CUE.k2 - 4} />
      <div style={{ ...display, fontSize: 130, ...glide(frame, CUE.k1 - 2, -1100) }}>Sıfırdan</div>
      <div style={{ ...display, fontSize: 130, marginTop: 10, ...glide(frame, CUE.k1 + 6, -1100) }}>başla,</div>
      <div style={{ ...display, fontSize: 150, marginTop: 50, color: b.accent, ...glide(frame, CUE.k2 - 2, 1100) }}>buzda süzül.</div>
    </AbsoluteFill>
  );
};

export const ICE_CTA_BUTTON_AT = CUE.c2 - 2;

export const IceCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useBrand();
  const t = frame - ICE_CTA_BUTTON_AT - 14;
  const pulse = t > 0 ? 1 + 0.05 * Math.max(0, Math.sin((t / 30) * Math.PI * 2)) : 1;
  return (
    <AbsoluteFill style={{ ...base, alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 80px" }}>
      <Interactive.Div name="Logo" style={{ ...pop(frame, 0, 0.7) }}>
        <Img src={staticFile(b.logo)} style={{ width: 460, height: 460, display: "block" }} />
      </Interactive.Div>
      <Interactive.Div name="Etiket" style={{ fontSize: 46, fontWeight: 700, letterSpacing: 4, color: ICE.muted, marginTop: 10, ...rise(frame, CUE.c1, 30) }}>
        YENİ BAŞLAYANLAR İÇİN
      </Interactive.Div>
      <Interactive.Div name="Başlık" style={{ marginTop: 24, ...rise(frame, CUE.c1 + 6) }}>
        <div style={{ ...display, fontSize: 104 }}>Temel eğitim</div>
        <div style={{ ...display, fontSize: 104, color: b.accent, marginTop: 10 }}>seansları</div>
      </Interactive.Div>
      <Interactive.Div name="Yer" style={{ fontSize: 56, fontWeight: 700, marginTop: 40, ...rise(frame, CUE.c1 + 30, 30) }}>
        📍 {b.place}
      </Interactive.Div>
      {b.phone ? (
        <Interactive.Div
          name="Telefon"
          style={{
            marginTop: 40,
            padding: "24px 44px",
            borderRadius: 26,
            border: `3px solid ${ICE.line}`,
            backgroundColor: ICE.card,
            fontSize: 66,
            fontWeight: 900,
            whiteSpace: "nowrap",
            ...rise(frame, ICE_CTA_BUTTON_AT - 6, 30),
          }}
        >
          ☎ {b.phone}
        </Interactive.Div>
      ) : null}
      <Interactive.Div
        name="Buton"
        style={{
          marginTop: 56,
          padding: "34px 70px",
          backgroundColor: b.accent,
          color: b.onAccent,
          fontFamily: ICE.display,
          fontSize: 56,
          whiteSpace: "nowrap",
          transform: "skewX(-8deg)",
          scale: (
            interpolate(frame, [ICE_CTA_BUTTON_AT, ICE_CTA_BUTTON_AT + 12], [0, 1], { ...clamp, easing: Easing.spring({ damping: 10 }) }) * pulse
          ).toFixed(2),
        }}
      >
        {b.button}
      </Interactive.Div>
    </AbsoluteFill>
  );
};
