import { AbsoluteFill, Audio, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/fonts";

// 사주천궁 브랜드 광고 (세로 406x720, 24fps, 74.6초)
// 원본의 38~41초 상담사 대사 "여보세요~ 이 시간까지 안 잤어요?"를
// "안녕하세요. 266번 보현입니다."로 바꾼 버전이다.
//  - 영상: public/videos/saju-brand-ad-clean.mp4 (scripts/remove-brand-ad-subtitle.py로 원래 자막을 지운 것)
//  - 소리: public/audio/saju-brand-ad-audio.wav (원래 대사를 지우고 Seed Audio 1.5로 만든 새 대사를 넣은 전체 음성)
//  - 새 대사 생성 프롬프트: docs/prompts/saju-brand-ad-counselor-line.txt
export const BRAND_AD_FPS = 24;
export const BRAND_AD_DURATION = 1790;

// 새 자막: 새 대사가 시작되는 37.6초부터, 원래 자막이 사라지던 프레임까지
const SUBTITLE_TEXT = "안녕하세요. 266번 보현입니다.";
const SUBTITLE_FROM = 902;
const SUBTITLE_TO = 986;

const subtitleFont = "Noto Sans KR Regular";
loadFont({ family: subtitleFont, url: staticFile("fonts/NotoSansKR-Regular.ttf"), weight: "400" });

export const SajuBrandAd: React.FC = () => {
  const frame = useCurrentFrame();
  const showSubtitle = frame >= SUBTITLE_FROM && frame <= SUBTITLE_TO;
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <OffthreadVideo src={staticFile("videos/saju-brand-ad-clean.mp4")} muted style={{ width: "100%", height: "100%" }} />
      <Audio src={staticFile("audio/saju-brand-ad-audio.wav")} />
      {showSubtitle ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 512,
            transform: "translateY(-50%)",
            textAlign: "center",
            fontFamily: subtitleFont,
            fontWeight: 400,
            fontSize: 20,
            color: "white",
            whiteSpace: "nowrap",
            // 원본 자막처럼 얇은 어두운 테두리
            textShadow: "0 0 2px rgba(0,0,0,0.9), 0 0 3px rgba(0,0,0,0.6)",
          }}
        >
          {SUBTITLE_TEXT}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
