import { Composition, Folder, Still } from "remotion";
import { KasimPost } from "./kasim/KasimPost";
import { MayaReels, TOTAL } from "./MayaReels";
import { Hook } from "./scenes/Hook";
import { Problem } from "./scenes/Problem";
import { Brand } from "./scenes/Brand";
import { Services } from "./scenes/Services";
import { Punch } from "./scenes/Punch";
import { CTA } from "./scenes/CTA";
import { YuceReels, Y_TOTAL } from "./yuce/YuceReels";
import { Yuce2Reels, Y2_TOTAL } from "./yuce2/Yuce2Reels";
import { IceReels, ICE_TOTAL, KartallarReels } from "./ice/IceReels";

const base = { width: 1080, height: 1920, fps: 30 };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="MayaMedyaReels" component={MayaReels} durationInFrames={TOTAL} {...base} />
    <Composition id="YuceNakliyatReels" component={YuceReels} durationInFrames={Y_TOTAL} {...base} />
    <Composition id="YuceNakliyatReels2" component={Yuce2Reels} durationInFrames={Y2_TOTAL} {...base} />
    <Composition id="IceRocketsReels" component={IceReels} durationInFrames={ICE_TOTAL} {...base} />
    <Composition id="BuzunKartallariReels" component={KartallarReels} durationInFrames={ICE_TOTAL} {...base} />
    <Still id="MayaKasimPost" component={KasimPost} width={1080} height={1350} />
    <Still id="MayaKasimStory" component={KasimPost} width={1080} height={1920} defaultProps={{ story: true }} />
    <Folder name="Sahneler">
      <Composition id="Kanca" component={Hook} durationInFrames={75} {...base} />
      <Composition id="Problem" component={Problem} durationInFrames={90} {...base} />
      <Composition id="Marka" component={Brand} durationInFrames={75} {...base} />
      <Composition id="Hizmetler" component={Services} durationInFrames={150} {...base} />
      <Composition id="Vurus" component={Punch} durationInFrames={75} {...base} />
      <Composition id="Cagri" component={CTA} durationInFrames={120} {...base} />
    </Folder>
  </>
);
