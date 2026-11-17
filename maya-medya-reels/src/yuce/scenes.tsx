import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import { YUCE } from "./theme";
import { CUE, DUR } from "./timeline";

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const base: React.CSSProperties = { fontFamily: FONT.sans, color: YUCE.text };
const serif: React.CSSProperties = { fontFamily: FONT.serif, fontStyle: "italic", fontWeight: 400, color: YUCE.accent };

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

export const YBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 600], [80, 20]);
  return (
    <AbsoluteFill style={{ backgroundColor: YUCE.bg }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${x.toFixed(2)}% 30%, ${YUCE.accent}30 0%, transparent 45%)` }} />
      <AbsoluteFill
        style={{
          backgroundImage: "repeating-linear-gradient(135deg, rgba(255,255,255,0.025) 0 2px, transparent 2px 60px)",
        }}
      />
    </AbsoluteFill>
  );
};

// Basit taşıma kutusu
const Box: React.FC<{ size: number; style?: React.CSSProperties }> = ({ size, style }) => (
  <div
    style={{
      width: size,
      height: size * 0.8,
      backgroundColor: "#C8925A",
      borderRadius: 10,
      position: "relative",
      boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
      ...style,
    }}
  >
    <div style={{ position: "absolute", left: "45%", width: "10%", top: 0, bottom: 0, backgroundColor: "#E8C38F" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 4, backgroundColor: "#A8743F" }} />
  </div>
);

export const YHook: React.FC = () => {
  const frame = useCurrentFrame();
  const boxes = [
    { x: 120, size: 200, at: 30, r: -8 },
    { x: 420, size: 260, at: 36, r: 5 },
    { x: 760, size: 180, at: 42, r: -4 },
  ];
  return (
    <AbsoluteFill style={{ ...base, padding: "0 90px", justifyContent: "center", scale: interpolate(frame, [0, DUR.hook], [1, 1.05], clamp) }}>
      <Interactive.Div name="Başlık" style={{ fontSize: 132, fontWeight: 900, letterSpacing: -5, lineHeight: 1, marginTop: -260, ...rise(frame, 0) }}>
        Taşınmak
      </Interactive.Div>
      <Interactive.Div name="Vurgu" style={{ ...serif, fontSize: 170, lineHeight: 1.05, ...rise(frame, 8) }}>
        kâbus olmasın.
      </Interactive.Div>
      {boxes.map((b, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: b.x,
            bottom: 300 + (i === 1 ? 60 : 0),
            translate: interpolate(frame, [b.at, b.at + 14], ["0px -1400px", "0px 0px"], { ...clamp, easing: Easing.bezier(0.5, 0, 0.75, 0) }),
            rotate: interpolate(frame, [b.at + 14, b.at + 22], [`${b.r * 2}deg`, `${b.r}deg`], clamp),
          }}
        >
          <Box size={b.size} />
        </div>
      ))}
    </AbsoluteFill>
  );
};

export const PAINS = ["Eşyalarım kırılır mı?", "Kim taşıyacak bu kadar kutuyu?", "Bir günde biter mi?"];
export const PAIN_CUES = [CUE.p1, CUE.p2, CUE.p3];

export const YPain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ ...base, padding: "0 90px", justifyContent: "center", gap: 36 }}>
      {PAINS.map((p, i) => {
        const start = PAIN_CUES[i] - 2;
        return (
          <div
            key={p}
            style={{
              alignSelf: i % 2 ? "flex-end" : "flex-start",
              maxWidth: 820,
              padding: "36px 46px",
              borderRadius: 44,
              backgroundColor: YUCE.card,
              border: `2px solid ${YUCE.line}`,
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.15,
              ...pop(frame, start, 0.6),
            }}
          >
            {p}
          </div>
        );
      })}
      <Interactive.Div name="Cevap" style={{ marginTop: 50, textAlign: "center", fontSize: 84, fontWeight: 900, letterSpacing: -2, ...rise(frame, CUE.p4 - 2) }}>
        Bu soruları <span style={serif}>bize bırakın.</span>
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const Truck: React.FC<{ frame: number }> = ({ frame }) => {
  const spin = `${(frame * 18) % 360}deg`;
  const wheel = (left: number) => (
    <div style={{ position: "absolute", bottom: -40, left, width: 90, height: 90, borderRadius: 45, backgroundColor: "#1B2433", border: "14px solid #3A4A63", rotate: spin }}>
      <div style={{ position: "absolute", left: "45%", top: 0, bottom: 0, width: "10%", backgroundColor: "#56677F" }} />
    </div>
  );
  return (
    <div style={{ position: "relative", width: 860, height: 380 }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 600, height: 340, backgroundColor: YUCE.text, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <div style={{ fontSize: 86, fontWeight: 900, color: YUCE.bg, letterSpacing: -3, lineHeight: 0.95 }}>YÜCE</div>
        <div style={{ fontSize: 52, fontWeight: 900, color: YUCE.accent, letterSpacing: 4 }}>NAKLİYAT</div>
      </div>
      <div style={{ position: "absolute", left: 615, top: 90, width: 230, height: 250, backgroundColor: YUCE.accent, borderRadius: "18px 70px 18px 18px" }}>
        <div style={{ position: "absolute", left: 30, right: 40, top: 30, height: 90, backgroundColor: "#BFD8F2", borderRadius: "10px 50px 10px 10px" }} />
      </div>
      {wheel(70)}
      {wheel(380)}
      {wheel(690)}
    </div>
  );
};

export const YBrand: React.FC = () => {
  const frame = useCurrentFrame();
  const bounce = Math.round(Math.sin(frame / 2) * 3 * 100) / 100;
  return (
    <AbsoluteFill style={{ ...base, alignItems: "center", justifyContent: "center" }}>
      <Interactive.Div
        name="Kamyon"
        style={{ translate: interpolate(frame, [0, 26], ["-1400px 0px", "0px 0px"], { ...clamp, easing: ease }) }}
      >
        <div style={{ translate: `0px ${frame < 26 ? bounce : 0}px` }}>
          <Truck frame={frame < 30 ? frame : 30} />
        </div>
      </Interactive.Div>
      <div style={{ width: 900, height: 6, backgroundColor: YUCE.line, marginTop: 40, borderRadius: 3 }} />
      <Interactive.Div name="Alt başlık" style={{ ...serif, fontSize: 96, marginTop: 70, ...rise(frame, 28, 30) }}>
        evden eve nakliyat
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const STEPS = [
  { t: "Paketleme", d: "Eşyalarınız özenle sarılır" },
  { t: "Söküm & montaj", d: "Mobilyalar sökülür, kurulur" },
  { t: "Güvenli taşıma", d: "Kapıdan kapıya" },
  { t: "Yerleştirme", d: "Yeni evinizde, yerli yerinde" },
];
export const STEP_CUES = [CUE.s1, CUE.s2, CUE.s3, CUE.s4];

export const YSteps: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ ...base, padding: "0 90px", justifyContent: "center" }}>
      <Interactive.Div name="Başlık" style={{ fontSize: 104, fontWeight: 900, letterSpacing: -3, marginBottom: 60, ...rise(frame, CUE.s0 - 8) }}>
        Her şey <span style={serif}>bizde.</span>
      </Interactive.Div>
      {STEPS.map((s, i) => {
        const start = STEP_CUES[i] - 4;
        return (
          <div
            key={s.t}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 36,
              padding: "30px 0",
              borderTop: `2px solid ${YUCE.line}`,
              opacity: interpolate(frame, [start, start + 8], [0, 1], clamp),
              translate: interpolate(frame, [start, start + 14], ["120px 0px", "0px 0px"], { ...clamp, easing: ease }),
            }}
          >
            <div
              style={{
                width: 96,
                height: 96,
                flexShrink: 0,
                borderRadius: 24,
                backgroundColor: YUCE.accent,
                color: YUCE.bg,
                fontSize: 54,
                fontWeight: 900,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {i + 1}
            </div>
            <div>
              <div style={{ fontSize: 62, fontWeight: 900, letterSpacing: -1 }}>{s.t}</div>
              <div style={{ fontSize: 44, fontWeight: 500, color: YUCE.muted }}>{s.d}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

export const YPunch: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ ...base, alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 90px" }}>
      <div style={{ fontSize: 120, fontWeight: 900, letterSpacing: -4, lineHeight: 1.05, ...pop(frame, CUE.k1 - 2) }}>Siz anahtarı alın,</div>
      <div style={{ ...serif, fontSize: 150, lineHeight: 1.1, marginTop: 20, ...pop(frame, CUE.k2 - 2) }}>gerisi bizden.</div>
    </AbsoluteFill>
  );
};

export const Y_CTA_BUTTON_AT = CUE.c2 + 6;

export const YCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame - Y_CTA_BUTTON_AT - 14;
  const pulse = t > 0 ? 1 + 0.05 * Math.max(0, Math.sin((t / 30) * Math.PI * 2)) : 1;
  return (
    <AbsoluteFill style={{ ...base, alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 90px" }}>
      <Interactive.Div name="Etiket" style={{ fontSize: 46, fontWeight: 700, letterSpacing: 6, color: YUCE.muted, ...rise(frame, 0, 30) }}>
        TAŞINMA TARİHİNİZ Mİ BELLİ?
      </Interactive.Div>
      <Interactive.Div name="Başlık" style={{ fontSize: 118, fontWeight: 900, letterSpacing: -4, lineHeight: 1.02, marginTop: 30, ...rise(frame, 6) }}>
        Ücretsiz
        <br />
        <span style={{ ...serif, fontSize: 150 }}>fiyat teklifi</span>
        <br />
        alın.
      </Interactive.Div>
      <Interactive.Div
        name="Telefon"
        style={{
          marginTop: 70,
          padding: "26px 40px",
          borderRadius: 30,
          border: `3px solid ${YUCE.line}`,
          backgroundColor: YUCE.card,
          fontSize: 62,
          fontWeight: 900,
          whiteSpace: "nowrap",
          ...rise(frame, CUE.c2 - 4, 30),
        }}
      >
        ☎ {YUCE.phone}
      </Interactive.Div>
      <Interactive.Div
        name="Buton"
        style={{
          marginTop: 50,
          padding: "34px 80px",
          borderRadius: 999,
          backgroundColor: YUCE.accent,
          color: YUCE.bg,
          fontSize: 60,
          fontWeight: 900,
          scale: (
            interpolate(frame, [Y_CTA_BUTTON_AT, Y_CTA_BUTTON_AT + 12], [0, 1], { ...clamp, easing: Easing.spring({ damping: 10 }) }) * pulse
          ).toFixed(2),
        }}
      >
        Hemen arayın →
      </Interactive.Div>
      <div style={{ marginTop: 50, fontSize: 48, fontWeight: 900, letterSpacing: 2, opacity: interpolate(frame, [Y_CTA_BUTTON_AT + 10, Y_CTA_BUTTON_AT + 20], [0, 1], clamp) }}>
        {YUCE.name.toLocaleUpperCase("tr-TR")}
      </div>
    </AbsoluteFill>
  );
};
