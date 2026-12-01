import { AbsoluteFill, OffthreadVideo } from "remotion";

type Props = {
  src: string;
  trimBefore?: number;
  muted?: boolean;
};

// 화면 비율이 다른 영상을 가운데에 맞추고, 남는 여백은 같은 영상을 흐리게 확대해서 채웁니다.
export const FitWithBlur: React.FC<Props> = ({ src, trimBefore, muted }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <AbsoluteFill style={{ filter: "blur(40px) brightness(0.6)", transform: "scale(1.2)" }}>
        <OffthreadVideo src={src} trimBefore={trimBefore} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      <AbsoluteFill>
        <OffthreadVideo src={src} trimBefore={trimBefore} muted={muted} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
