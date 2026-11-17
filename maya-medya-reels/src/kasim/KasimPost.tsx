import { AbsoluteFill } from "remotion";
import { BRAND, FONT } from "../theme";

// Maya Medya — Kasım kampanyası Instagram postu (1080x1350)
const C = {
  bg: "#0E0B09",
  card: "#1A1511",
  line: "#3A2F27",
  accent: BRAND.accent, // #F4D6B0
  text: "#FAF4EC",
  muted: "#B9AA9A",
};

const PACKAGES = [
  {
    name: "Temel Paket",
    price: "20.000",
    items: [
      "4 Adet Reels Çekimi",
      "8 Adet Post Paylaşımı",
      "Meta Reklam Yönetimi",
      "Paylaşım Planlaması",
      "Rapor Sunumu",
    ],
  },
  {
    name: "Kapsamlı Paket",
    price: "30.000",
    badge: "EN KAPSAMLI",
    items: [
      "8 Adet Reels Çekimi",
      "16 Adet Post Paylaşımı",
      "30 Adet Story Paylaşımı",
      "Meta Reklam Yönetimi",
      "Paylaşım Planlaması",
      "Rapor Sunumu",
    ],
  },
];

const stroke = {
  fill: "none",
  stroke: C.accent,
  strokeWidth: 2.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
const ICONS: { label: string; svg: React.ReactNode }[] = [
  {
    label: "Profesyonel\nVideo Çekimi",
    svg: (
      <>
        <rect x="6" y="16" width="34" height="26" rx="5" {...stroke} />
        <path d="M40 25 L54 17 V41 L40 33 Z" {...stroke} />
      </>
    ),
  },
  {
    label: "Profesyonel\nFotoğraf Çekimi",
    svg: (
      <>
        <path d="M8 20 H20 L24 13 H36 L40 20 H52 V46 H8 Z" {...stroke} />
        <circle cx="30" cy="32" r="9" {...stroke} />
      </>
    ),
  },
  {
    label: "Drone\nÇekimi",
    svg: (
      <>
        <rect x="22" y="26" width="16" height="10" rx="3" {...stroke} />
        <path
          d="M22 30 H10 M38 30 H50 M10 30 V24 M50 30 V24 M4 22 H16 M44 22 H56"
          {...stroke}
        />
        <circle cx="30" cy="41" r="4" {...stroke} />
      </>
    ),
  },
  {
    label: "Kurgu ve Post\nProdüksiyon",
    svg: (
      <>
        <rect x="6" y="12" width="48" height="32" rx="4" {...stroke} />
        <path d="M26 21 L36 28 L26 35 Z" {...stroke} />
        <path d="M22 52 H38 M30 44 V52" {...stroke} />
      </>
    ),
  },
];

const Leaf: React.FC<{
  x: number;
  y: number;
  size: number;
  rotate: number;
  color: string;
  opacity?: number;
}> = ({ x, y, size, rotate, color, opacity = 1 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    style={{
      position: "absolute",
      left: x,
      top: y,
      rotate: `${rotate}deg`,
      opacity,
    }}
  >
    <path
      d="M50 4 L58 26 L78 14 L72 38 L96 40 L76 56 L88 72 L62 68 L54 96 L50 74 L46 96 L38 68 L12 72 L24 56 L4 40 L28 38 L22 14 L42 26 Z"
      fill={color}
    />
    <path d="M50 30 V96" stroke="#00000033" strokeWidth={3} />
  </svg>
);

const Check = () => (
  <svg width={26} height={26} viewBox="0 0 26 26" style={{ flexShrink: 0 }}>
    <path
      d="M4 14 L10 20 L22 6"
      fill="none"
      stroke={C.accent}
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const KasimPost: React.FC<{ story?: boolean }> = ({ story = false }) => {
  // Hikâye (1080x1920): üstte ve altta Instagram arayüzü için boşluk bırak
  const H = story ? 1920 : 1350;
  const gap = story ? 1.35 : 1; // dikey boşluk çarpanı
  return (
    <AbsoluteFill
      lang="tr"
      style={{
        backgroundColor: C.bg,
        fontFamily: FONT.sans,
        color: C.text,
        overflow: "hidden",
      }}
    >
      {/* arka plan ışıkları */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 18%, ${C.accent}26 0%, transparent 50%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 105%, ${C.accent}1A 0%, transparent 45%)`,
        }}
      />

      {/* yapraklar */}
      <Leaf
        x={-40}
        y={-30}
        size={190}
        rotate={-20}
        color={C.accent}
        opacity={0.9}
      />
      <Leaf
        x={90}
        y={-60}
        size={120}
        rotate={25}
        color={C.accent}
        opacity={0.45}
      />
      <Leaf
        x={20}
        y={130}
        size={80}
        rotate={60}
        color={C.accent}
        opacity={0.7}
      />
      <Leaf
        x={900}
        y={-40}
        size={200}
        rotate={15}
        color={C.accent}
        opacity={0.5}
      />
      <Leaf
        x={850}
        y={110}
        size={110}
        rotate={-35}
        color={C.accent}
        opacity={0.85}
      />
      <Leaf
        x={990}
        y={H - 100}
        size={130}
        rotate={40}
        color={C.accent}
        opacity={0.6}
      />
      <Leaf
        x={-50}
        y={H - 90}
        size={120}
        rotate={-50}
        color={C.accent}
        opacity={0.4}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: story ? "250px 64px 280px" : "46px 64px 40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* üst başlık */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 22,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: 6,
          }}
        >
          <div style={{ width: 70, height: 2, backgroundColor: C.accent }} />
          MAYA MEDYA
          <div style={{ width: 70, height: 2, backgroundColor: C.accent }} />
        </div>
        <div
          style={{
            fontSize: story ? 170 : 150,
            fontWeight: 900,
            letterSpacing: -6,
            lineHeight: 0.95,
            marginTop: 10 * gap,
          }}
        >
          Kasım
        </div>
        <div style={{ position: "relative", marginTop: -14 }}>
          <div
            style={{
              position: "absolute",
              left: -30,
              right: -30,
              top: 34,
              bottom: 8,
              backgroundColor: C.accent,
              borderRadius: 999,
              rotate: "-3deg",
            }}
          />
          <div
            style={{
              position: "relative",
              fontFamily: FONT.serif,
              fontStyle: "italic",
              fontSize: story ? 120 : 108,
              lineHeight: 1.05,
              color: C.bg,
              rotate: "-3deg",
              padding: "0 10px",
            }}
          >
            Kampanyası
          </div>
        </div>

        {/* hedef kitle */}
        <div
          style={{
            marginTop: 22 * gap,
            padding: "12px 34px",
            border: `2px solid ${C.accent}`,
            borderRadius: 999,
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          İşletme ve Marka Sahiplerine{" "}
          <span style={{ color: C.accent }}>Özel</span>
        </div>
        <div
          style={{
            marginTop: 18 * gap,
            fontSize: 25,
            lineHeight: 1.4,
            textAlign: "center",
            color: C.text,
          }}
        >
          Markanızın dijitalde büyümesi için sosyal medya yönetimi ve
          prodüksiyon
          <br />
          paketlerimiz{" "}
          <span
            style={{
              backgroundColor: C.accent,
              color: C.bg,
              fontWeight: 700,
              padding: "1px 10px",
              borderRadius: 6,
            }}
          >
            Kasım ayına özel
          </span>{" "}
          avantajlarla!
        </div>

        {/* paketler */}
        <div
          style={{
            display: "flex",
            gap: 26,
            marginTop: 30 * gap,
            width: "100%",
          }}
        >
          {PACKAGES.map((p, i) => (
            <div
              key={p.name}
              style={{
                flex: 1,
                position: "relative",
                display: "flex",
                flexDirection: "column",
                backgroundColor: C.card,
                border: `2px solid ${i ? C.accent : C.line}`,
                borderRadius: 30,
                padding: "26px 26px 22px",
                boxShadow: i ? `0 0 50px ${C.accent}30` : "none",
              }}
            >
              {p.badge ? (
                <div
                  style={{
                    position: "absolute",
                    top: -17,
                    right: 24,
                    backgroundColor: C.accent,
                    color: C.bg,
                    fontSize: 18,
                    fontWeight: 900,
                    letterSpacing: 2,
                    padding: "6px 14px",
                    borderRadius: 999,
                  }}
                >
                  ★ {p.badge}
                </div>
              ) : null}
              <div
                style={{
                  fontFamily: FONT.serif,
                  fontStyle: "italic",
                  fontSize: 50,
                  color: C.accent,
                  lineHeight: 1,
                }}
              >
                {p.name}
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 7 * gap,
                  marginTop: 16 * gap,
                  flex: 1,
                }}
              >
                {p.items.map((it) => (
                  <div
                    key={it}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      fontSize: 25,
                      fontWeight: 500,
                    }}
                  >
                    <Check />
                    {it}
                  </div>
                ))}
              </div>
              <div
                style={{
                  marginTop: 18,
                  borderRadius: 20,
                  padding: "14px 0 12px",
                  textAlign: "center",
                  backgroundColor: i ? C.accent : "transparent",
                  border: `3px solid ${C.accent}`,
                  color: i ? C.bg : C.accent,
                }}
              >
                <div
                  style={{
                    fontSize: 58,
                    fontWeight: 900,
                    letterSpacing: -2,
                    lineHeight: 1,
                  }}
                >
                  {p.price} <span style={{ fontSize: 34 }}>TL</span>
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>
                  +KDV / Aylık
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* dahil olanlar */}
        <div
          style={{
            marginTop: 26 * gap,
            width: "100%",
            padding: "14px 24px",
            borderRadius: 999,
            border: `2px solid ${C.line}`,
            backgroundColor: C.card,
            textAlign: "center",
            fontSize: 25,
            fontWeight: 700,
          }}
        >
          Profesyonel ekipmanlarla tüm çekim ve prodüksiyon süreci{" "}
          <span style={{ color: C.accent }}>dahil!</span>
        </div>
        <div style={{ display: "flex", width: "100%", marginTop: 20 * gap }}>
          {ICONS.map((ic, i) => (
            <div
              key={ic.label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                borderLeft: i ? `2px solid ${C.line}` : "none",
              }}
            >
              <svg width={56} height={56} viewBox="0 0 60 60">
                {ic.svg}
              </svg>
              <div
                style={{
                  fontSize: 20,
                  lineHeight: 1.25,
                  textAlign: "center",
                  whiteSpace: "pre-line",
                  color: C.muted,
                }}
              >
                {ic.label}
              </div>
            </div>
          ))}
        </div>

        {/* iletişim */}
        <div
          style={{
            marginTop: "auto",
            paddingTop: 22,
            display: "flex",
            alignItems: "center",
            gap: 26,
          }}
        >
          <div style={{ fontSize: 32, fontWeight: 700 }}>{BRAND.website}</div>
          <div
            style={{
              padding: "16px 38px",
              borderRadius: 999,
              backgroundColor: C.accent,
              color: C.bg,
              fontSize: 30,
              fontWeight: 900,
            }}
          >
            DM'den yazın →
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
