import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { FitWithBlur } from "../../components/FitWithBlur";
import { Subtitles } from "../../components/Subtitles";
import { sajuSubtitles } from "./subtitles";

// 사주천궁 광고: 본편(가로 30초) + 엔딩(안내카드)
export const SAJU_FPS = 24;

// 본편: public/videos/saju-main.mp4 (1280x720, 30.04초)
export const MAIN_FRAMES = 721;
export const CROSSFADE_FRAMES = 12; // 0.5초

// 엔딩은 화면 방향별로 다른 원본을 씁니다.
export const ENDINGS = {
  // 가로형: 가로 안내카드 영상(1920x1080, 32.3초)의 17.29초부터 끝까지 (15초)
  // cardStart: 엔딩 안에서 안내카드가 시작되는 프레임
  landscape: { file: "videos/saju-ending-landscape-source.mp4", startFrame: 415, frames: 360, cardStart: 0 },
  // 세로형: 세로 엔딩 영상(720x1280, 44.94초)의 26.96초(사주천궁 로고)부터 끝까지 (약 18초)
  portrait: { file: "videos/saju-ending-source.mp4", startFrame: 647, frames: 431, cardStart: 71 },
} as const;

// 안내카드 내레이션: public/audio/saju-card-narration.wav (약 14초)
const NARRATION_DELAY = 10; // 안내카드가 뜨고 약 0.4초 뒤에 시작
const BGM_VOLUME_UNDER_NARRATION = 0.3; // 내레이션이 나오는 동안 배경음악 크기

export const sajuDuration = (orientation: keyof typeof ENDINGS) =>
  MAIN_FRAMES + ENDINGS[orientation].frames - CROSSFADE_FRAMES;

export type SajuAdProps = {
  orientation: "landscape" | "portrait";
  showSubtitles?: boolean;
  showNarration?: boolean;
};

export const SajuAd: React.FC<SajuAdProps> = ({ orientation, showSubtitles = true, showNarration = true }) => {
  const mainSrc = staticFile("videos/saju-main.mp4");
  const ending = ENDINGS[orientation];
  const endingSrc = staticFile(ending.file);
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
          {showSubtitles ? (
            orientation === "landscape" ? (
              <Subtitles cues={sajuSubtitles} fontSize={54} bottom={80} />
            ) : (
              // 세로형: 가운데 영상(높이 약 607px) 바로 아래에 표시
              <Subtitles cues={sajuSubtitles} fontSize={58} bottom={440} />
            )
          ) : null}
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: CROSSFADE_FRAMES })} />
        <TransitionSeries.Sequence durationInFrames={ending.frames}>
          <OffthreadVideo
            src={endingSrc}
            trimBefore={ending.startFrame}
            style={fullscreen}
            volume={(f) =>
              showNarration
                ? interpolate(f, [ending.cardStart, ending.cardStart + NARRATION_DELAY], [1, BGM_VOLUME_UNDER_NARRATION], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 1
            }
          />
          {showNarration ? (
            <Sequence from={ending.cardStart + NARRATION_DELAY} layout="none">
              <Audio src={staticFile("audio/saju-card-narration.wav")} />
            </Sequence>
          ) : null}
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
