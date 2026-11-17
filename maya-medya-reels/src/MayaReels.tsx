import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Background } from "./scenes/Background";
import { Brand } from "./scenes/Brand";
import { CTA, CTA_BUTTON_AT } from "./scenes/CTA";
import { Hook } from "./scenes/Hook";
import { Problem } from "./scenes/Problem";
import { Punch, PUNCH_GAP, PUNCH_WORDS } from "./scenes/Punch";
import { Services, SERVICE_GAP, SERVICE_START, SERVICES } from "./scenes/Services";

const T = 10; // geçiş süresi (kare)
const timing = linearTiming({ durationInFrames: T });

// Sahne başlangıçları (geçiş örtüşmesi düşülerek)
const D = { hook: 75, problem: 90, brand: 75, services: 150, punch: 75, cta: 120 };
const S = {
  hook: 0,
  problem: D.hook - T,
  brand: D.hook + D.problem - 2 * T,
  services: D.hook + D.problem + D.brand - 3 * T,
  punch: D.hook + D.problem + D.brand + D.services - 4 * T,
  cta: D.hook + D.problem + D.brand + D.services + D.punch - 5 * T,
};
export const TOTAL = S.cta + D.cta;

const sfx: { at: number; file: string; volume: number }[] = [
  { at: 0, file: "boom", volume: 0.8 },
  { at: S.hook + 26, file: "whoosh", volume: 0.35 },
  { at: S.problem, file: "whoosh", volume: 0.5 },
  ...[1, 2, 3].map((n) => ({ at: S.problem + 20 + Math.round(((60 - 20) * n) / 3) - 6, file: "click", volume: 0.5 })),
  { at: S.brand, file: "boom", volume: 0.9 },
  { at: S.services, file: "whoosh", volume: 0.5 },
  ...SERVICES.map((_, i) => ({ at: S.services + SERVICE_START + i * SERVICE_GAP + 4, file: "pop", volume: 0.45 })),
  ...PUNCH_WORDS.map((_, i) => ({ at: S.punch + 4 + i * PUNCH_GAP, file: "boom", volume: 0.6 })),
  { at: S.cta, file: "whoosh", volume: 0.5 },
  { at: S.cta + CTA_BUTTON_AT, file: "pop", volume: 0.6 },
];

export const MayaReels: React.FC = () => (
  <AbsoluteFill>
    <Background />
    <TransitionSeries>
      <TransitionSeries.Sequence name="Kanca" durationInFrames={75}>
        <Hook />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={timing} />
      <TransitionSeries.Sequence name="Problem" durationInFrames={90}>
        <Problem />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence name="Marka" durationInFrames={75}>
        <Brand />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={timing} />
      <TransitionSeries.Sequence name="Hizmetler" durationInFrames={150}>
        <Services />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={timing} />
      <TransitionSeries.Sequence name="Vuruş" durationInFrames={75}>
        <Punch />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={timing} />
      <TransitionSeries.Sequence name="Çağrı" durationInFrames={120}>
        <CTA />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    {sfx.map((s, i) => (
      <Sequence key={i} name={`sfx-${s.file}`} from={s.at} durationInFrames={30} layout="none">
        <Audio src={staticFile(`sfx/${s.file}.wav`)} volume={s.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
