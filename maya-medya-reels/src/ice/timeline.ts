import vo from "./vo.json";

// Zamanlama (kare). vo.json her cümlenin okunma süresini tutar; videoda ses yok,
// süreler sadece yazıların ekranda kalma ritmi için kullanılıyor.
export type VoId = keyof typeof vo;
const G = 4;

const chain = (start: number, ids: VoId[]) => {
  const at: Partial<Record<VoId, number>> = {};
  let t = start;
  for (const id of ids) {
    at[id] = t;
    t += vo[id] + G;
  }
  return { at: at as Record<VoId, number>, end: t - G };
};

export const SCENE_VO = {
  hook: ["h1", "h2"],
  pain: ["p1", "p2", "p3"],
  brand: ["b1"],
  steps: ["s0", "s1", "s2", "s3", "s4"],
  punch: ["k1", "k2"],
  cta: ["c1", "c2"],
} satisfies Record<string, VoId[]>;

const starts = { hook: 8, pain: 10, brand: 24, steps: 10, punch: 6, cta: 14 };
const parts = Object.fromEntries(
  (Object.keys(SCENE_VO) as (keyof typeof SCENE_VO)[]).map((k) => [k, chain(starts[k], SCENE_VO[k])]),
) as Record<keyof typeof SCENE_VO, ReturnType<typeof chain>>;

export const CUE = Object.assign({}, ...Object.values(parts).map((p) => p.at)) as Record<VoId, number>;
export const VO_LEN = vo;

export const DUR = {
  hook: parts.hook.end + 16,
  pain: parts.pain.end + 16,
  brand: parts.brand.end + 16,
  steps: parts.steps.end + 22,
  punch: parts.punch.end + 18,
  cta: parts.cta.end + 60,
};
