import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { PAIN_CUES, STEP_CUES, Y_CTA_BUTTON_AT, YBackground, YBrand, YCTA, YHook, YPain, YPunch, YSteps } from "./scenes";
import { CUE, DUR, SCENE_VO, VO_LEN } from "./timeline";

const T = 10;
const timing = linearTiming({ durationInFrames: T });
const S = {
  hook: 0,
  pain: DUR.hook - T,
  brand: DUR.hook + DUR.pain - 2 * T,
  steps: DUR.hook + DUR.pain + DUR.brand - 3 * T,
  punch: DUR.hook + DUR.pain + DUR.brand + DUR.steps - 4 * T,
  cta: DUR.hook + DUR.pain + DUR.brand + DUR.steps + DUR.punch - 5 * T,
};
export const Y_TOTAL = S.cta + DUR.cta;

// Seslendirme altında efektler daha kısık
const sfx = [
  { at: 0, file: "whoosh", volume: 0.35 },
  ...[30, 36, 42].map((f) => ({ at: S.hook + f + 14, file: "boom", volume: 0.35 })),
  ...PAIN_CUES.map((c) => ({ at: S.pain + c - 2, file: "pop", volume: 0.3 })),
  { at: S.brand, file: "whoosh", volume: 0.5 },
  { at: S.brand + 26, file: "boom", volume: 0.45 },
  ...STEP_CUES.map((c) => ({ at: S.steps + c - 4, file: "click", volume: 0.4 })),
  { at: S.punch + CUE.k1 - 2, file: "boom", volume: 0.35 },
  { at: S.punch + CUE.k2 - 2, file: "boom", volume: 0.35 },
  { at: S.cta, file: "whoosh", volume: 0.35 },
  { at: S.cta + Y_CTA_BUTTON_AT, file: "pop", volume: 0.4 },
];

const voice = (Object.keys(SCENE_VO) as (keyof typeof SCENE_VO)[]).flatMap((scene) =>
  SCENE_VO[scene].map((id) => ({ id, at: S[scene] + CUE[id] })),
);

export const YuceReels: React.FC = () => (
  <AbsoluteFill>
    <YBackground />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Kanca" durationInFrames={DUR.hook}>
        <YHook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={timing} />
      <TransitionSeries.Sequence name="Dertler" durationInFrames={DUR.pain}>
        <YPain />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence name="Marka" durationInFrames={DUR.brand}>
        <YBrand />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={timing} />
      <TransitionSeries.Sequence name="Adımlar" durationInFrames={DUR.steps}>
        <YSteps />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence name="Vuruş" durationInFrames={DUR.punch}>
        <YPunch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={timing} />
      <TransitionSeries.Sequence name="Çağrı" durationInFrames={DUR.cta}>
        <YCTA />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {voice.map((v) => (
      <Sequence key={v.id} name={`ses-${v.id}`} from={v.at} durationInFrames={VO_LEN[v.id] + 6} layout="none">
        <Audio src={staticFile(`vo/yuce/${v.id}.wav`)} volume={1} />
      </Sequence>
    ))}
    {sfx.map((s, i) => (
      <Sequence key={i} name={`sfx-${s.file}`} from={s.at} durationInFrames={30} layout="none">
        <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
