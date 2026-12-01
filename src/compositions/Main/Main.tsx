import { AbsoluteFill, Series } from "remotion";
import { FadeInOut } from "../../components/FadeInOut";
import { Title } from "../../components/Title";

export type Scene = {
  title: string;
  subtitle?: string;
  background: string;
  durationInFrames: number;
};

export type MainProps = {
  scenes: Scene[];
};

// 장면 목록 — 이 배열만 수정해도 영상 구성이 바뀝니다.
export const mainDefaultProps: MainProps = {
  scenes: [
    { title: "고우리", subtitle: "Remotion으로 만드는 영상", background: "#111827", durationInFrames: 90 },
    { title: "장면 2", subtitle: "src/compositions/Main/Main.tsx 를 수정하세요", background: "#1e3a8a", durationInFrames: 90 },
    { title: "끝", subtitle: "감사합니다", background: "#000000", durationInFrames: 60 },
  ],
};

export const MAIN_DURATION = mainDefaultProps.scenes.reduce((sum, s) => sum + s.durationInFrames, 0);

export const Main: React.FC<MainProps> = ({ scenes }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Series>
        {scenes.map((scene, i) => (
          <Series.Sequence key={i} durationInFrames={scene.durationInFrames}>
            <FadeInOut>
              <AbsoluteFill
                style={{ backgroundColor: scene.background, justifyContent: "center", alignItems: "center" }}
              >
                <Title text={scene.title} subtitle={scene.subtitle} />
              </AbsoluteFill>
            </FadeInOut>
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};
