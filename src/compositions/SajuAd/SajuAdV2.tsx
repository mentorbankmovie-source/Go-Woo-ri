import { AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { CornerLogo } from "../../components/CornerLogo";

// 사주천궁 광고 v2: 본편(20초, 대사를 새로 생성한 음성으로 교체) + 클로징 안내카드(15초, 내레이션)
export const SAJU_V2_FPS = 25;

// 본편: public/videos/saju-main-v2.mp4 (1920x1080, 25fps, 20.24초) — 원본 소리는 끄고
// public/audio/saju-v2-dialogue.wav (Seed Audio 1.5로 입 모양에 맞춰 생성한 대사)로 교체한다.
// 생성 프롬프트: docs/prompts/saju-v2-dialogue.txt
const MAIN_FRAMES = 506;
const CROSSFADE_FRAMES = 12; // 약 0.5초

// 클로징: 가로 안내카드 영상의 17.32초부터 15초
const CARD_FILE = "videos/saju-ending-landscape-source.mp4";
const CARD_START_FRAME = 433;
const CARD_FRAMES = 374;
const NARRATION_DELAY = 10; // 안내카드가 뜨고 0.4초 뒤 내레이션 시작
const BGM_VOLUME_UNDER_NARRATION = 0.3;

export const SAJU_V2_DURATION = MAIN_FRAMES + CARD_FRAMES - CROSSFADE_FRAMES;

const LOGO_FROM_FRAME = 10 * SAJU_V2_FPS; // 10초부터 끝까지 오른쪽 위에 로고 표시
// 로고 자리의 배경이 어두운 구간 (약 11.9초~16.0초, 남색 셔츠 인물의 카페 안쪽 장면)
const LOGO_DARK_RANGES: [number, number][] = [[299, 399]];

const fullscreen = { width: "100%", height: "100%", objectFit: "cover" as const };

export const SajuAdV2: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={MAIN_FRAMES}>
          <OffthreadVideo src={staticFile("videos/saju-main-v2.mp4")} muted style={fullscreen} />
          <Audio src={staticFile("audio/saju-v2-dialogue.wav")} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: CROSSFADE_FRAMES })} />
        <TransitionSeries.Sequence durationInFrames={CARD_FRAMES}>
          <OffthreadVideo
            src={staticFile(CARD_FILE)}
            trimBefore={CARD_START_FRAME}
            style={fullscreen}
            volume={(f) =>
              interpolate(f, [0, NARRATION_DELAY], [1, BGM_VOLUME_UNDER_NARRATION], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            }
          />
          <Sequence from={NARRATION_DELAY} layout="none">
            <Audio src={staticFile("audio/saju-card-narration.wav")} />
          </Sequence>
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <CornerLogo from={LOGO_FROM_FRAME} darkRanges={LOGO_DARK_RANGES} />
    </AbsoluteFill>
  );
};
