import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import {
  Background,
  Brand,
  CTA_PHONE_AT,
  CTAScene,
  Hook,
  MAP_TRUCK_START,
  MapScene,
  SERVICE_GAP,
  SERVICE_START,
  ServicesScene,
  STEP_GAP,
  STEP_START,
  StepsScene,
} from "./scenes";

const T = 10;
const timing = linearTiming({ durationInFrames: T });
const D = { hook: 95, brand: 85, map: 175, services: 160, steps: 190, cta: 170 };
const order = ["hook", "brand", "map", "services", "steps", "cta"] as const;
const S = Object.fromEntries(order.map((k, i) => [k, order.slice(0, i).reduce((a, p) => a + D[p], 0) - i * T])) as Record<(typeof order)[number], number>;
export const Y2_TOTAL = S.cta + D.cta;

const sfx = [
  ...[30, 36, 44, 50, 58].map((f) => ({ at: S.hook + f + 12, file: "boom", volume: 0.45 })),
  { at: S.brand, file: "whoosh", volume: 0.6 },
  { at: S.brand + 24, file: "boom", volume: 0.7 },
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ at: S.map + 12 + i * 3, file: "click", volume: 0.3 })),
  { at: S.map + MAP_TRUCK_START, file: "whoosh", volume: 0.45 },
  { at: S.map + MAP_TRUCK_START + 66, file: "pop", volume: 0.5 },
  ...[0, 1, 2, 3, 4].map((i) => ({ at: S.services + SERVICE_START + i * SERVICE_GAP + 12, file: "boom", volume: 0.4 })),
  ...[0, 1, 2].map((i) => ({ at: S.steps + STEP_START + i * STEP_GAP, file: "whoosh", volume: 0.35 })),
  { at: S.steps + STEP_START + 3 * STEP_GAP + 6, file: "pop", volume: 0.5 },
  { at: S.cta + CTA_PHONE_AT, file: "boom", volume: 0.6 },
  { at: S.cta + CTA_PHONE_AT + 14, file: "pop", volume: 0.5 },
];

export const Yuce2Reels: React.FC = () => (
  <AbsoluteFill lang="tr">
    <Background />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Kanca" durationInFrames={D.hook}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-left" })} timing={timing} />
      <TransitionSeries.Sequence name="Marka" durationInFrames={D.brand}>
        <Brand />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={timing} />
      <TransitionSeries.Sequence name="Harita" durationInFrames={D.map}>
        <MapScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-right" })} timing={timing} />
      <TransitionSeries.Sequence name="Hizmetler" durationInFrames={D.services}>
        <ServicesScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={timing} />
      <TransitionSeries.Sequence name="Adımlar" durationInFrames={D.steps}>
        <StepsScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom" })} timing={timing} />
      <TransitionSeries.Sequence name="Çağrı" durationInFrames={D.cta}>
        <CTAScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {sfx.map((s, i) => (
      <Sequence key={i} name={`sfx-${s.file}`} from={s.at} durationInFrames={30} layout="none">
        <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
