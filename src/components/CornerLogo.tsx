import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

type Props = {
  /** 로고가 나타나기 시작하는 프레임 */
  from: number;
  /** 로고 이미지 너비(px) */
  width?: number;
  /** 화면 가장자리에서 떨어진 거리(px) */
  margin?: number;
};

// 화면 오른쪽 위에 사주천궁 로고를 띄웁니다. (바탕 없이 로고만)
// 로고 출처: 사주천궁 홈페이지 (m.46saju.com) 상단 로고
export const CornerLogo: React.FC<Props> = ({ from, width = 300, margin = 32 }) => {
  const frame = useCurrentFrame();
  if (frame < from) return null;
  const opacity = interpolate(frame, [from, from + 12], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Img
        src={staticFile("images/sajucheongung-logo.png")}
        style={{
          position: "absolute",
          top: margin,
          right: margin,
          width,
          height: "auto",
          opacity,
          // 검은 글씨가 어두운 장면에서도 읽히도록 글씨 둘레에만 얇은 흰 빛을 두릅니다.
          filter: "drop-shadow(0 0 1.5px #fff) drop-shadow(0 0 2px #fff) drop-shadow(0 0 5px rgba(255,255,255,0.85))",
        }}
      />
    </AbsoluteFill>
  );
};
