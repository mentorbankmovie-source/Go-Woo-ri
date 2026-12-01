import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

// 장면의 시작/끝에서 자동으로 페이드 인·아웃
export const FadeInOut: React.FC<{ children: React.ReactNode; frames?: number }> = ({
  children,
  frames = 15,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opacity = interpolate(
    frame,
    [0, frames, durationInFrames - frames, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};
