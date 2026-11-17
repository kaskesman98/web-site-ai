import vo from "./vo.json";

// Seslendirmeye göre zamanlama (kare). vo.json her cümlenin süresini tutar.
export type VoId = keyof typeof vo;
const G = 4; // cümleler arası boşluk

const chain = (start: number, ids: VoId[]) => {
  const at: Partial<Record<VoId, number>> = {};
  let t = start;
  for (const id of ids) {
    at[id] = t;
    t += vo[id] + G;
  }
  return { at: at as Record<VoId, number>, end: t - G };
};

const hook = chain(6, ["h1"]);
const pain = chain(10, ["p1", "p2", "p3", "p4"]);
const brand = chain(22, ["b1"]);
const steps = chain(10, ["s0", "s1", "s2", "s3", "s4"]);
const punch = chain(6, ["k1", "k2"]);
const cta = chain(10, ["c1", "c2"]);

export const CUE = { ...hook.at, ...pain.at, ...brand.at, ...steps.at, ...punch.at, ...cta.at };
export const VO_LEN = vo;

export const DUR = {
  hook: Math.max(75, hook.end + 14),
  pain: pain.end + 16,
  brand: Math.max(85, brand.end + 14),
  steps: steps.end + 20,
  punch: punch.end + 18,
  cta: cta.end + 40,
};

export const SCENE_VO: Record<keyof typeof DUR, VoId[]> = {
  hook: ["h1"],
  pain: ["p1", "p2", "p3", "p4"],
  brand: ["b1"],
  steps: ["s0", "s1", "s2", "s3", "s4"],
  punch: ["k1", "k2"],
  cta: ["c1", "c2"],
};
