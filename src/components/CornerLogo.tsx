import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

type Props = {
  /** 로고가 나타나기 시작하는 프레임 */
  from: number;
  /** 로고 이미지 너비(px) */
  width?: number;
  /** 화면 가장자리에서 떨어진 거리(px) */
  margin?: number;
};

// 화면 오른쪽 위에 사주천궁 로고를 띄웁니다.
// 로고가 검은 글씨라 어두운 장면에서도 보이도록 흰 바탕 위에 올립니다.
// 로고 출처: 사주천궁 홈페이지 (m.46saju.com) 상단 로고
export const CornerLogo: React.FC<Props> = ({ from, width = 230, margin = 28 }) => {
  const frame = useCurrentFrame();
  if (frame < from) return null;
  const opacity = interpolate(frame, [from, from + 12], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: margin,
          right: margin,
          padding: "12px 18px",
          borderRadius: 16,
          backgroundColor: "rgba(255,255,255,0.92)",
          boxShadow: "0 4px 16px rgba(0,0,0,0.18)",
          opacity,
          display: "flex",
        }}
      >
        <Img src={staticFile("images/sajucheongung-logo.png")} style={{ width, height: "auto" }} />
      </div>
    </AbsoluteFill>
  );
};
