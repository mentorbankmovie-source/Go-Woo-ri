import { Composition } from "remotion";
import { Main, mainDefaultProps, MAIN_DURATION } from "./compositions/Main/Main";
import { SajuAd, sajuDuration, SAJU_FPS } from "./compositions/SajuAd/SajuAd";
import { SajuAdV2, SAJU_V2_DURATION, SAJU_V2_FPS } from "./compositions/SajuAd/SajuAdV2";
import { SajuBrandAd, BRAND_AD_DURATION, BRAND_AD_FPS } from "./compositions/SajuBrandAd/SajuBrandAd";
import { Shorts, shortsDefaultProps, SHORTS_DURATION } from "./compositions/Shorts/Shorts";

export const FPS = 30;

// 여기에 등록된 Composition이 Remotion Studio 왼쪽 목록에 표시됩니다.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 가로형 (유튜브 등) 1920x1080 */}
      <Composition
        id="Main"
        component={Main}
        durationInFrames={MAIN_DURATION}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={mainDefaultProps}
      />
      {/* 세로형 (쇼츠/릴스) 1080x1920 */}
      <Composition
        id="Shorts"
        component={Shorts}
        durationInFrames={SHORTS_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={shortsDefaultProps}
      />
      {/* 사주천궁 광고 + 엔딩 — 가로형 */}
      <Composition
        id="SajuAd"
        component={SajuAd}
        durationInFrames={sajuDuration("landscape")}
        fps={SAJU_FPS}
        width={1920}
        height={1080}
        defaultProps={{ orientation: "landscape" as const }}
      />
      {/* 사주천궁 광고 + 엔딩 — 세로형 (쇼츠/릴스) */}
      <Composition
        id="SajuAdVertical"
        component={SajuAd}
        durationInFrames={sajuDuration("portrait")}
        fps={SAJU_FPS}
        width={1080}
        height={1920}
        defaultProps={{ orientation: "portrait" as const }}
      />
      {/* 사주천궁 광고 v2 (20초 본편 + 클로징 안내카드) — 가로형 */}
      <Composition
        id="SajuAdV2"
        component={SajuAdV2}
        durationInFrames={SAJU_V2_DURATION}
        fps={SAJU_V2_FPS}
        width={1920}
        height={1080}
        defaultProps={{
          dialogue: "audio/saju-v2-dialogue.wav",
          mainVideo: "videos/saju-main-v2-clean.mp4",
        }}
      />
      {/* v3: 8초대 대사를 "사람향이 나는 전화상담 알고 있는데"로 바꾼 버전 */}
      <Composition
        id="SajuAdV3"
        component={SajuAdV2}
        durationInFrames={SAJU_V2_DURATION}
        fps={SAJU_V2_FPS}
        width={1920}
        height={1080}
        defaultProps={{
          dialogue: "audio/saju-v3-dialogue.wav",
          mainVideo: "videos/saju-main-v3-clean.mp4",
        }}
      />
      {/* 사주천궁 브랜드 광고 — 세로형 원본 해상도, 상담사 첫 대사 교체본 */}
      <Composition
        id="SajuBrandAd"
        component={SajuBrandAd}
        durationInFrames={BRAND_AD_DURATION}
        fps={BRAND_AD_FPS}
        width={406}
        height={720}
      />
    </>
  );
};
