import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { PAIN_GAP, PAIN_START, PAINS, STEP_GAP, STEP_START, STEPS, Y_CTA_BUTTON_AT, YBackground, YBrand, YCTA, YHook, YPain, YPunch, YSteps } from "./scenes";

const T = 10;
const timing = linearTiming({ durationInFrames: T });
export const Y_D = { hook: 75, pain: 110, brand: 85, steps: 150, punch: 70, cta: 150 };
const S = {
  hook: 0,
  pain: Y_D.hook - T,
  brand: Y_D.hook + Y_D.pain - 2 * T,
  steps: Y_D.hook + Y_D.pain + Y_D.brand - 3 * T,
  punch: Y_D.hook + Y_D.pain + Y_D.brand + Y_D.steps - 4 * T,
  cta: Y_D.hook + Y_D.pain + Y_D.brand + Y_D.steps + Y_D.punch - 5 * T,
};
export const Y_TOTAL = S.cta + Y_D.cta;

const sfx = [
  { at: 0, file: "whoosh", volume: 0.5 },
  ...[30, 36, 42].map((f) => ({ at: S.hook + f + 14, file: "boom", volume: 0.55 })),
  ...PAINS.map((_, i) => ({ at: S.pain + PAIN_START + i * PAIN_GAP, file: "pop", volume: 0.45 })),
  { at: S.pain + 76, file: "whoosh", volume: 0.4 },
  { at: S.brand, file: "whoosh", volume: 0.7 },
  { at: S.brand + 26, file: "boom", volume: 0.7 },
  ...STEPS.map((_, i) => ({ at: S.steps + STEP_START + i * STEP_GAP + 2, file: "click", volume: 0.55 })),
  { at: S.punch + 4, file: "boom", volume: 0.6 },
  { at: S.punch + 26, file: "boom", volume: 0.6 },
  { at: S.cta, file: "whoosh", volume: 0.5 },
  { at: S.cta + Y_CTA_BUTTON_AT, file: "pop", volume: 0.6 },
];

export const YuceReels: React.FC = () => (
  <AbsoluteFill>
    <YBackground />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Kanca" durationInFrames={75}>
        <YHook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={timing} />
      <TransitionSeries.Sequence name="Dertler" durationInFrames={110}>
        <YPain />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence name="Marka" durationInFrames={85}>
        <YBrand />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={timing} />
      <TransitionSeries.Sequence name="Adımlar" durationInFrames={150}>
        <YSteps />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence name="Vuruş" durationInFrames={70}>
        <YPunch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={timing} />
      <TransitionSeries.Sequence name="Çağrı" durationInFrames={150}>
        <YCTA />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {sfx.map((s, i) => (
      <Sequence key={i} name={`sfx-${s.file}`} from={s.at} durationInFrames={30} layout="none">
        <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
