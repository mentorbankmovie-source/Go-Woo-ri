import { AbsoluteFill, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/fonts";
import type { Cue } from "../compositions/SajuAd/subtitles";

// 폰트 파일을 프로젝트에 포함해 인터넷 연결 없이도 같은 모양으로 렌더링됩니다.
const fontFamily = "Noto Sans KR";
loadFont({ family: fontFamily, url: staticFile("fonts/NotoSansKR-Bold.ttf"), weight: "700" });

type Props = {
  cues: Cue[];
  fontSize: number;
  /** 화면 아래에서 자막 아래쪽까지의 거리(px) */
  bottom: number;
};

const FADE_FRAMES = 4;

// 시간 목록(cues)에 맞춰 화면 하단에 대사 자막을 표시합니다.
export const Subtitles: React.FC<Props> = ({ cues, fontSize, bottom }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cue = cues.find((c) => t >= c.start && t < c.end);
  if (!cue) return null;

  const startF = cue.start * fps;
  const endF = cue.end * fps;
  const opacity = interpolate(frame, [startF, startF + FADE_FRAMES, endF - FADE_FRAMES, endF], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stroke = Math.max(2, Math.round(fontSize * 0.06));
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", pointerEvents: "none" }}>
      <div
        style={{
          marginBottom: bottom,
          maxWidth: "88%",
          textAlign: "center",
          fontFamily,
          fontWeight: 700,
          fontSize,
          lineHeight: 1.35,
          color: "white",
          wordBreak: "keep-all",
          opacity,
          WebkitTextStroke: `${stroke}px rgba(0,0,0,0.85)`,
          paintOrder: "stroke fill",
          textShadow: `0 ${stroke}px ${stroke * 3}px rgba(0,0,0,0.6)`,
        }}
      >
        {cue.text}
      </div>
    </AbsoluteFill>
  );
};
