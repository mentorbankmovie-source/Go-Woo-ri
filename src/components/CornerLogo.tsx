import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";

type Props = {
  /** 로고가 나타나기 시작하는 프레임 */
  from: number;
  /** 배경이 어두워서 흰 글씨 로고로 바꿔 보여줄 구간 [시작 프레임, 끝 프레임] */
  darkRanges?: [number, number][];
  /** 로고 이미지 너비(px) */
  width?: number;
  /** 화면 가장자리에서 떨어진 거리(px) */
  margin?: number;
};

const SWAP_FRAMES = 4; // 검은 로고 ↔ 흰 로고 교체에 걸리는 프레임 수

// 화면 오른쪽 위에 사주천궁 로고를 띄웁니다. (바탕 없이 로고만)
// 밝은 장면에서는 원래의 검은 글씨 로고, 어두운 장면에서는 글씨만 흰색으로 바꾼 로고를 씁니다.
// 로고 출처: 사주천궁 홈페이지 (m.46saju.com) 상단 로고
export const CornerLogo: React.FC<Props> = ({ from, darkRanges = [], width = 300, margin = 32 }) => {
  const frame = useCurrentFrame();
  if (frame < from) return null;
  const appear = interpolate(frame, [from, from + 12], [0, 1], { extrapolateRight: "clamp" });

  // 어두운 구간 안에서 1, 밖에서 0, 경계에서는 부드럽게 바뀝니다.
  const white = Math.max(
    0,
    ...darkRanges.map(([start, end]) =>
      interpolate(frame, [start - SWAP_FRAMES / 2, start + SWAP_FRAMES / 2, end - SWAP_FRAMES / 2, end + SWAP_FRAMES / 2], [0, 1, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    ),
  );

  const base = { position: "absolute" as const, top: margin, right: margin, width, height: "auto" as const };
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Img
        src={staticFile("images/sajucheongung-logo.png")}
        style={{
          ...base,
          opacity: appear * (1 - white),
          filter: "drop-shadow(0 0 1.5px #fff) drop-shadow(0 0 3px rgba(255,255,255,0.8))",
        }}
      />
      <Img
        src={staticFile("images/sajucheongung-logo-white.png")}
        style={{
          ...base,
          opacity: appear * white,
          filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.9)) drop-shadow(0 0 6px rgba(0,0,0,0.6))",
        }}
      />
    </AbsoluteFill>
  );
};
