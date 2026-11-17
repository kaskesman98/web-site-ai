import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import {
  ICE_CTA_BUTTON_AT,
  IceBackground,
  IceBrand,
  IceCTA,
  IceHook,
  IcePain,
  IcePunch,
  IceSteps,
  PAIN_CUES,
  STEP_CUES,
} from "./scenes";
import { CUE, DUR } from "./timeline";
import { Brand, BrandProvider, BUZUN_KARTALLARI, ICE_ROCKETS } from "./brand";

const T = 10;
const timing = linearTiming({ durationInFrames: T });
const order = ["hook", "pain", "brand", "steps", "punch", "cta"] as const;
const S = Object.fromEntries(
  order.map((k, i) => [
    k,
    order.slice(0, i).reduce((a, p) => a + DUR[p], 0) - i * T,
  ]),
) as Record<(typeof order)[number], number>;
export const ICE_TOTAL = S.cta + DUR.cta;

const sfx = [
  { at: 2, file: "whoosh", volume: 0.52 },
  { at: S.hook + CUE.h2 - 6, file: "whoosh", volume: 0.52 },
  ...PAIN_CUES.map((c) => ({ at: S.pain + c - 2, file: "pop", volume: 0.45 })),
  { at: S.brand, file: "whoosh", volume: 0.75 },
  { at: S.brand + 20, file: "boom", volume: 0.75 },
  ...STEP_CUES.map((c) => ({
    at: S.steps + c - 4,
    file: "click",
    volume: 0.6,
  })),
  { at: S.punch + CUE.k1 - 2, file: "whoosh", volume: 0.52 },
  { at: S.punch + CUE.k2 - 2, file: "whoosh", volume: 0.6 },
  { at: S.cta + ICE_CTA_BUTTON_AT, file: "pop", volume: 0.6 },
];

const RinkReels: React.FC<{ brand: Brand }> = ({ brand }) => (
  <BrandProvider value={brand}>
    <AbsoluteFill lang="tr">
      <IceBackground />
      <TransitionSeries>
        <TransitionSeries.Sequence name="Kanca" durationInFrames={DUR.hook}>
          <IceHook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={timing}
        />
        <TransitionSeries.Sequence name="Korkular" durationInFrames={DUR.pain}>
          <IcePain />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={timing} />
        <TransitionSeries.Sequence name="Logo" durationInFrames={DUR.brand}>
          <IceBrand />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={timing}
        />
        <TransitionSeries.Sequence name="Eğitim" durationInFrames={DUR.steps}>
          <IceSteps />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={timing} />
        <TransitionSeries.Sequence name="Vuruş" durationInFrames={DUR.punch}>
          <IcePunch />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={timing}
        />
        <TransitionSeries.Sequence name="Çağrı" durationInFrames={DUR.cta}>
          <IceCTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      {sfx.map((s, i) => (
        <Sequence
          key={i}
          name={`sfx-${s.file}`}
          from={s.at}
          durationInFrames={30}
          layout="none"
        >
          <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  </BrandProvider>
);

export const IceReels: React.FC = () => <RinkReels brand={ICE_ROCKETS} />;
export const KartallarReels: React.FC = () => (
  <RinkReels brand={BUZUN_KARTALLARI} />
);
