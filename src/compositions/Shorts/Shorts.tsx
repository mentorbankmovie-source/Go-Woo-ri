import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Title } from "../../components/Title";

export type ShortsProps = {
  headline: string;
  caption: string;
  accent: string;
};

export const shortsDefaultProps: ShortsProps = {
  headline: "세로형 쇼츠",
  caption: "1080 x 1920 · 30fps",
  accent: "#f97316",
};

export const SHORTS_DURATION = 150; // 5초

export const Shorts: React.FC<ShortsProps> = ({ headline, caption, accent }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  // 하단 진행 바
  const progress = interpolate(frame, [0, durationInFrames], [0, 100]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a", justifyContent: "center", alignItems: "center" }}>
      <Title text={headline} subtitle={caption} color="#ffffff" />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 16,
          width: `${progress}%`,
          backgroundColor: accent,
        }}
      />
    </AbsoluteFill>
  );
};
