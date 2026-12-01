import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  text: string;
  subtitle?: string;
  color?: string;
};

// 스프링 애니메이션으로 등장하는 제목
export const Title: React.FC<Props> = ({ text, subtitle, color = "#ffffff" }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 200 } });
  const translateY = interpolate(enter, [0, 1], [60, 0]);
  const subOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ textAlign: "center", color, fontFamily: "Pretendard, 'Noto Sans KR', sans-serif" }}>
      <h1
        style={{
          fontSize: width * 0.06,
          fontWeight: 800,
          margin: 0,
          opacity: enter,
          transform: `translateY(${translateY}px)`,
        }}
      >
        {text}
      </h1>
      {subtitle ? (
        <p style={{ fontSize: width * 0.025, marginTop: 24, opacity: subOpacity }}>{subtitle}</p>
      ) : null}
    </div>
  );
};
