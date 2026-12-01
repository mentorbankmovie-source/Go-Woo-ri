# 고우리 (Go-Woo-ri)

[Remotion](https://www.remotion.dev)으로 React 코드를 작성해 영상을 편집·제작하는 프로젝트입니다.

## 시작하기

Node.js 18 이상이 필요합니다.

```bash
npm install
npm run dev        # Remotion Studio 실행 (브라우저에서 미리보기·편집)
```

## 렌더링

| 명령 | 결과물 |
| --- | --- |
| `npm run render` | `out/main.mp4` (가로형 1920×1080) |
| `npm run render:shorts` | `out/shorts.mp4` (세로형 1080×1920) |
| `npm run still` | `out/thumbnail.png` (썸네일용 한 장면) |

props를 바꿔서 렌더링할 수도 있습니다.

```bash
npx remotion render Shorts out/my.mp4 --props='{"headline":"새 제목","caption":"설명","accent":"#22c55e"}'
```

## 사주천궁 광고 (SajuAd)

본편 광고(가로 30초)가 끝나면 0.5초 크로스페이드로 엔딩(약 18초)이 이어지는 47.5초 영상입니다.

| Composition | 해상도 | 렌더링 명령 |
| --- | --- | --- |
| `SajuAd` | 1920×1080 가로 | `npx remotion render SajuAd out/saju-ad.mp4` |
| `SajuAdVertical` | 1080×1920 세로 | `npx remotion render SajuAdVertical out/saju-ad-vertical.mp4` |

원본 영상은 git에 포함하지 않으므로 아래 이름으로 `public/videos/`에 넣어야 합니다.

- `saju-main.mp4` — 본편 광고 (1280×720)
- `saju-ending-source.mp4` — 엔딩이 들어 있는 세로 영상 (720×1280). 26.96초부터 끝까지만 사용합니다.

### 자막

- 대사 자막은 `src/compositions/SajuAd/subtitles.ts`에서 문구와 시간(초)을 고칩니다.
- 자막 없이 렌더링: `npx remotion render SajuAd out/saju-ad-nosub.mp4 --props='{"orientation":"landscape","showSubtitles":false}'`
- SRT 파일 내보내기 (유튜브 등에 따로 올릴 때): `npm run srt` → `out/saju-ad.srt`
- 자막 폰트는 `public/fonts/NotoSansKR-Bold.ttf`(SIL Open Font License)를 사용합니다.

엔딩 시작 지점과 크로스페이드 길이는 `src/compositions/SajuAd/SajuAd.tsx` 위쪽의 상수에서 바꿀 수 있습니다.

## 폴더 구조

```
src/
├── index.ts              # 진입점 (registerRoot)
├── Root.tsx              # Composition 등록 (해상도·fps·길이)
├── components/           # 재사용 컴포넌트 (제목, 페이드 등)
└── compositions/
    ├── Main/             # 가로형 영상 — 장면 배열로 구성
    └── Shorts/           # 세로형 쇼츠
public/                   # 영상·이미지·음악·폰트 소스
├── videos/  images/  audio/  fonts/
out/                      # 렌더링 결과 (git에서 제외)
```

## 소스 파일 사용하기

`public/` 폴더에 넣은 파일은 `staticFile()`로 불러옵니다.

```tsx
import { OffthreadVideo, Img, Audio, staticFile } from "remotion";

<OffthreadVideo src={staticFile("videos/clip01.mp4")} />
<Img src={staticFile("images/logo.png")} />
<Audio src={staticFile("audio/bgm.mp3")} volume={0.5} />
```

> 큰 원본 영상 파일은 GitHub 용량 제한(파일당 100MB)이 있으므로 Git LFS를 쓰거나 저장소 밖에 보관하세요.

## 기본 설정

- 프레임레이트: 30fps (`src/Root.tsx`의 `FPS`)
- 코덱: H.264 (`remotion.config.ts`)

## 참고

- 공식 문서: https://www.remotion.dev/docs
- 라이선스: Remotion은 개인이나 소규모 팀(직원 3명 이하)은 무료이며, 그보다 큰 회사는 회사 라이선스가 필요합니다. 자세한 내용은 https://www.remotion.dev/license 를 확인하세요.
