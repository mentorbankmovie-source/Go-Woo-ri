import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { FitWithBlur } from "../../components/FitWithBlur";

// 사주천궁 광고: 본편(가로 30초) + 엔딩(세로 영상 뒷부분 약 18초)
export const SAJU_FPS = 24;

// 본편: public/videos/saju-main.mp4 (1280x720, 30.04초)
export const MAIN_FRAMES = 721;
// 엔딩 원본: public/videos/saju-ending-source.mp4 (720x1280, 44.94초)
// 26.96초(사주천궁 로고 등장)부터 끝까지 사용
export const ENDING_START_FRAME = 647; // 26.96초 × 24fps
export const ENDING_FRAMES = 431; // 약 17.96초
export const CROSSFADE_FRAMES = 12; // 0.5초

export const SAJU_DURATION = MAIN_FRAMES + ENDING_FRAMES - CROSSFADE_FRAMES;

export type SajuAdProps = {
  orientation: "landscape" | "portrait";
};

export const SajuAd: React.FC<SajuAdProps> = ({ orientation }) => {
  const mainSrc = staticFile("videos/saju-main.mp4");
  const endingSrc = staticFile("videos/saju-ending-source.mp4");
  const fullscreen = { width: "100%", height: "100%", objectFit: "cover" as const };

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={MAIN_FRAMES}>
          {orientation === "landscape" ? (
            <OffthreadVideo src={mainSrc} style={fullscreen} />
          ) : (
            <FitWithBlur src={mainSrc} />
          )}
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: CROSSFADE_FRAMES })} />
        <TransitionSeries.Sequence durationInFrames={ENDING_FRAMES}>
          {orientation === "landscape" ? (
            <FitWithBlur src={endingSrc} trimBefore={ENDING_START_FRAME} />
          ) : (
            <OffthreadVideo src={endingSrc} trimBefore={ENDING_START_FRAME} style={fullscreen} />
          )}
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
