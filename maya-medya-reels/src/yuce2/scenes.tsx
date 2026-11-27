import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Icon, Truck } from "./Icons";
import { box, clamp, drop, INFO, K, slideIn, stamp } from "./style";

const base: React.CSSProperties = { fontFamily: K.font, color: K.ink };
const h = (size: number): React.CSSProperties => ({ fontSize: size, fontWeight: 800, letterSpacing: -2, lineHeight: 0.98 });
const mark = (bg: string): React.CSSProperties => ({ backgroundColor: bg, padding: "0 14px", border: `5px solid ${K.ink}`, borderRadius: 14 });

export const Background: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: K.bg }}>
    <AbsoluteFill
      style={{
        backgroundImage: `radial-gradient(${K.ink}22 2.5px, transparent 2.5px)`,
        backgroundSize: "44px 44px",
      }}
    />
  </AbsoluteFill>
);

// 1) Kanca: kutular üst üste yığılıyor
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const boxes = [
    { x: 150, y: 1500, w: 300, c: K.yellow, at: 30, r: -3 },
    { x: 480, y: 1500, w: 300, c: K.blue, at: 36, r: 2 },
    { x: 300, y: 1260, w: 280, c: K.pink, at: 44, r: 4 },
    { x: 560, y: 1290, w: 220, c: K.green, at: 50, r: -5 },
    { x: 410, y: 1060, w: 220, c: K.orange, at: 58, r: -2 },
  ];
  return (
    <AbsoluteFill style={{ ...base, padding: "0 80px" }}>
      <div style={{ marginTop: 260 }}>
        <Interactive.Div name="Satır 1" style={{ ...h(120), ...slideIn(frame, 0) }}>
          İstanbul'da
        </Interactive.Div>
        <Interactive.Div name="Satır 2" style={{ ...h(120), marginTop: 14, ...slideIn(frame, 6) }}>
          <span style={mark(K.yellow)}>taşınıyor</span>
        </Interactive.Div>
        <Interactive.Div name="Satır 3" style={{ ...h(120), marginTop: 22, ...slideIn(frame, 12) }}>
          musunuz?
        </Interactive.Div>
      </div>
      {boxes.map((b, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: b.x,
            top: b.y,
            width: b.w,
            height: b.w * 0.75,
            ...box(b.c, 8),
            ...drop(frame, b.at, b.r),
          }}
        >
          <div style={{ position: "absolute", left: "44%", width: "12%", top: -5, bottom: -5, backgroundColor: `${K.ink}30` }} />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// 2) Marka: kamyon girer, isim damgalanır
export const Brand: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ ...base, alignItems: "center", justifyContent: "center", padding: "0 80px", textAlign: "center" }}>
      <Interactive.Div name="Kamyon" style={{ translate: interpolate(frame, [0, 22], ["-1200px 0px", "0px 0px"], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) }) }}>
        <Truck width={560} />
      </Interactive.Div>
      <Interactive.Div name="İsim" style={{ marginTop: 60, ...box(K.orange, 14), padding: "26px 50px", rotate: "-2deg", ...stamp(frame, 24) }}>
        <div style={{ ...h(130), color: K.white, WebkitTextStroke: `4px ${K.ink}`, paintOrder: "stroke fill" }}>YÜCE NAKLİYAT</div>
      </Interactive.Div>
      <Interactive.Div name="Alt" style={{ fontSize: 50, fontWeight: 600, marginTop: 56, lineHeight: 1.3, ...slideIn(frame, 38, "0px 30px") }}>
        Beylikdüzü merkezli
        <br />
        <b style={{ fontWeight: 800 }}>İstanbul içi evden eve nakliyat</b>
      </Interactive.Div>
    </AbsoluteFill>
  );
};

// 3) Harita: iki yaka, Boğaz, köprüden geçen kamyon
const AVRUPA = ["Beylikdüzü", "Esenyurt", "Avcılar", "Büyükçekmece", "Başakşehir", "Bakırköy", "Şişli", "Beşiktaş"];
const ANADOLU = ["Kadıköy", "Ataşehir", "Üsküdar", "Maltepe", "Pendik"];
const ROUTE: [number, number][] = [
  [-120, 1350],
  [720, 1350],
  [720, 560],
];
const along = (t: number) => {
  const segs = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]));
  let d = t * segs.reduce((a, b) => a + b, 0);
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      const k = Math.min(1, d / segs[i]);
      return [ROUTE[i][0] + (ROUTE[i + 1][0] - ROUTE[i][0]) * k, ROUTE[i][1] + (ROUTE[i + 1][1] - ROUTE[i][1]) * k];
    }
    d -= segs[i];
  }
  return ROUTE[ROUTE.length - 1];
};
export const MAP_TRUCK_START = 50;

export const MapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [MAP_TRUCK_START, MAP_TRUCK_START + 70], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const [tx, ty] = along(t);
  const wave = Array.from({ length: 12 }, (_, i) => `${i % 2 ? 610 : 570} ${430 + i * 90}`).join(" L ");
  return (
    <AbsoluteFill style={{ ...base }}>
      <Interactive.Div name="Başlık" style={{ position: "absolute", top: 200, left: 80, right: 80, ...h(84), ...slideIn(frame, 0) }}>
        İstanbul'un <span style={mark(K.green)}>iki yakası</span>
      </Interactive.Div>
      {/* Boğaz */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M ${wave}`} fill="none" stroke={K.blue} strokeWidth={90} strokeLinejoin="round" opacity={interpolate(frame, [4, 14], [0, 1], clamp)} />
        <path d={`M ${wave}`} fill="none" stroke={K.ink} strokeWidth={6} strokeDasharray="4 26" strokeLinecap="round" opacity={0.25} />
        {/* güzergâh */}
        <polyline
          points={ROUTE.map((p) => p.join(",")).join(" ")}
          fill="none"
          stroke={K.ink}
          strokeWidth={8}
          strokeDasharray="22 18"
          strokeLinecap="round"
          opacity={interpolate(frame, [MAP_TRUCK_START - 10, MAP_TRUCK_START], [0, 0.6], clamp)}
        />
        {/* köprü */}
        <g opacity={interpolate(frame, [20, 30], [0, 1], clamp)}>
          <rect x={470} y={1318} width={240} height={30} fill={K.yellow} stroke={K.ink} strokeWidth={6} />
          <path d="M500 1318 V1230 M680 1318 V1230 M500 1240 Q590 1320 680 1240" fill="none" stroke={K.ink} strokeWidth={6} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 60, top: 420, fontSize: 34, fontWeight: 800, ...stamp(frame, 6) }}>AVRUPA</div>
      <div style={{ position: "absolute", right: 60, top: 420, fontSize: 34, fontWeight: 800, ...stamp(frame, 10) }}>ANADOLU</div>
      {AVRUPA.map((n, i) => (
        <div
          key={n}
          style={{
            position: "absolute",
            left: 60,
            top: 490 + i * 96,
            padding: "10px 24px",
            fontSize: 40,
            fontWeight: 800,
            ...box(i === 0 ? K.orange : K.white, 6),
            borderRadius: 999,
            color: i === 0 ? K.white : K.ink,
            ...stamp(frame, 12 + i * 3),
          }}
        >
          {i === 0 ? "★ " : ""}
          {n}
        </div>
      ))}
      {ANADOLU.map((n, i) => (
        <div
          key={n}
          style={{
            position: "absolute",
            right: 60,
            top: 650 + i * 96,
            padding: "10px 24px",
            fontSize: 40,
            fontWeight: 800,
            ...box(K.white, 6),
            borderRadius: 999,
            ...stamp(frame, 20 + i * 3),
          }}
        >
          {n}
        </div>
      ))}
      <div style={{ position: "absolute", left: Math.round(tx - 65), top: Math.round(ty - 60) }}>
        <Truck width={130} />
      </div>
      <Interactive.Div
        name="Not"
        style={{ position: "absolute", left: 80, right: 80, top: 1460, textAlign: "center", fontSize: 46, fontWeight: 800, padding: "26px 30px", ...box(K.yellow, 10), ...slideIn(frame, MAP_TRUCK_START + 66) }}
      >
        İki yaka arası taşıma da İstanbul içi sayılır.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

// 4) Hizmetler
const SERVICES = [
  { t: "Evden Eve Nakliyat", i: "ev", c: K.orange },
  { t: "Ofis ve İşyeri Taşıma", i: "ofis", c: K.blue },
  { t: "Asansörlü Taşıma", i: "asansor", c: K.green },
  { t: "Parça Eşya Taşıma", i: "koltuk", c: K.pink },
  { t: "Paketleme ve Ambalaj", i: "koli", c: K.yellow },
];
export const SERVICE_START = 18;
export const SERVICE_GAP = 12;

export const ServicesScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ ...base, padding: "0 70px", justifyContent: "center" }}>
      <Interactive.Div name="Başlık" style={{ ...h(96), marginBottom: 56, ...slideIn(frame, 0) }}>
        Ne <span style={mark(K.orange)}>taşıyoruz?</span>
      </Interactive.Div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 34 }}>
        {SERVICES.map((sv, i) => (
          <div
            key={sv.t}
            style={{
              gridColumn: i === 4 ? "1 / span 2" : undefined,
              display: "flex",
              flexDirection: i === 4 ? "row" : "column",
              alignItems: i === 4 ? "center" : "flex-start",
              gap: 18,
              padding: "28px 30px",
              ...box(K.white, 10),
              ...drop(frame, SERVICE_START + i * SERVICE_GAP, [-2, 2, -1, 3, -1][i]),
            }}
          >
            <div style={{ ...box(sv.c, 5), borderRadius: 18, padding: 10, display: "flex" }}>
              <Icon name={sv.i} size={84} />
            </div>
            <div style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1 }}>{sv.t}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// 5) Nasıl çalışıyoruz
const STEPS = [
  { n: "1", t: "Bizi arayın", d: "Eşya miktarı, kat ve adresleri konuşalım.", c: K.yellow },
  { n: "2", t: "Fiyatınızı alın", d: "Fiyat bu bilgilere göre verilir.", c: K.blue },
  { n: "3", t: "Ekip kapınızda", d: "Taşınma günü ekip adresinize gelir.", c: K.green },
];
export const STEP_START = 20;
export const STEP_GAP = 26;

export const StepsScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ ...base, padding: "0 70px", justifyContent: "center" }}>
      <Interactive.Div name="Başlık" style={{ ...h(96), marginBottom: 56, ...slideIn(frame, 0) }}>
        3 adımda <span style={mark(K.green)}>taşının</span>
      </Interactive.Div>
      {STEPS.map((st, i) => (
        <div
          key={st.n}
          style={{ display: "flex", alignItems: "center", gap: 30, marginBottom: 34, padding: "26px 30px", ...box(K.white, 10), ...slideIn(frame, STEP_START + i * STEP_GAP, "-140px 0px") }}
        >
          <div style={{ ...box(st.c, 6), width: 120, height: 120, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 76, fontWeight: 800, borderRadius: 999 }}>
            {st.n}
          </div>
          <div>
            <div style={{ fontSize: 54, fontWeight: 800, letterSpacing: -1 }}>{st.t}</div>
            <div style={{ fontSize: 36, fontWeight: 600, lineHeight: 1.25, marginTop: 4 }}>{st.d}</div>
          </div>
        </div>
      ))}
      <Interactive.Div
        name="Uyarı"
        style={{ marginTop: 26, padding: "24px 30px", ...box(K.pink, 10), rotate: "-1.5deg", fontSize: 38, fontWeight: 800, lineHeight: 1.25, ...stamp(frame, STEP_START + 3 * STEP_GAP + 6) }}
      >
        ⚠ Ay sonu, ay başı ve hafta sonları yoğun! 1–2 hafta önceden arayın.
      </Interactive.Div>
    </AbsoluteFill>
  );
};

// 6) Çağrı
export const CTA_PHONE_AT = 22;

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame - CTA_PHONE_AT - 20;
  const wiggle = t > 0 ? Math.round(Math.sin(t / 3) * Math.max(0, Math.sin((t / 45) * Math.PI)) * 300) / 100 : 0;
  return (
    <AbsoluteFill style={{ ...base, alignItems: "center", justifyContent: "center", padding: "0 70px", textAlign: "center" }}>
      <Interactive.Div name="Başlık" style={{ ...h(124), ...slideIn(frame, 0) }}>
        Hemen
        <br />
        <span style={mark(K.yellow)}>fiyat alın!</span>
      </Interactive.Div>
      <Interactive.Div
        name="Telefon"
        style={{
          marginTop: 70,
          display: "flex",
          alignItems: "center",
          gap: 22,
          padding: "26px 40px",
          ...box(K.orange, 14),
          color: K.white,
          fontSize: 66,
          fontWeight: 800,
          whiteSpace: "nowrap",
          rotate: `${wiggle}deg`,
          ...stamp(frame, CTA_PHONE_AT),
        }}
      >
        <div style={{ ...box(K.white, 0), borderRadius: 999, padding: 8, display: "flex" }}>
          <Icon name="tel" size={60} />
        </div>
        {INFO.phone}
      </Interactive.Div>
      <Interactive.Div
        name="WhatsApp"
        style={{ marginTop: 40, display: "flex", alignItems: "center", gap: 18, padding: "18px 34px", ...box(K.green, 10), fontSize: 46, fontWeight: 800, ...stamp(frame, CTA_PHONE_AT + 14) }}
      >
        <Icon name="wa" size={58} />
        WhatsApp'tan yazın
      </Interactive.Div>
      <Interactive.Div name="Site" style={{ marginTop: 60, fontSize: 52, fontWeight: 800, ...slideIn(frame, CTA_PHONE_AT + 26, "0px 30px") }}>
        {INFO.web}
      </Interactive.Div>
      <div style={{ marginTop: 14, fontSize: 36, fontWeight: 600, ...slideIn(frame, CTA_PHONE_AT + 32, "0px 30px") }}>
        Beylikdüzü · Yalnızca İstanbul içi
      </div>
    </AbsoluteFill>
  );
};
