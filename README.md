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

본편 광고(가로 30초)가 끝나면 0.5초 크로스페이드로 엔딩이 이어집니다.
가로형은 가로 안내카드(15초, 총 44.5초), 세로형은 세로 엔딩(로고+안내카드 약 18초, 총 47.5초)을 씁니다.

| Composition | 해상도 | 렌더링 명령 |
| --- | --- | --- |
| `SajuAd` | 1920×1080 가로 | `npx remotion render SajuAd out/saju-ad.mp4` |
| `SajuAdVertical` | 1080×1920 세로 | `npx remotion render SajuAdVertical out/saju-ad-vertical.mp4` |

원본 영상은 git에 포함하지 않으므로 아래 이름으로 `public/videos/`에 넣어야 합니다.

- `saju-main.mp4` — 본편 광고 (1280×720)
- `saju-ending-landscape-source.mp4` — 가로 안내카드가 들어 있는 영상 (1920×1080). 17.29초부터 끝까지 사용 (가로형 엔딩)
- `saju-ending-source.mp4` — 세로 엔딩이 들어 있는 영상 (720×1280). 26.96초부터 끝까지 사용 (세로형 엔딩)

### 자막

- 대사 자막은 `src/compositions/SajuAd/subtitles.ts`에서 문구와 시간(초)을 고칩니다.
- 자막 없이 렌더링: `npx remotion render SajuAd out/saju-ad-nosub.mp4 --props='{"orientation":"landscape","showSubtitles":false}'`
- SRT 파일 내보내기 (유튜브 등에 따로 올릴 때): `npm run srt` → `out/saju-ad.srt`
- 자막 폰트는 `public/fonts/NotoSansKR-Bold.ttf`(SIL Open Font License)를 사용합니다.

### 안내카드 내레이션

- `public/audio/saju-card-narration.wav` — 영상에 들어가는 내레이션 (약 14초). 안내카드가 뜨고 0.4초 뒤 시작하며, 그동안 배경음악은 30%로 줄어듭니다.
- `public/audio/saju-card-narration-raw.wav` — Higgsfield `seed_audio_1_5`로 생성한 원본 (16초). 위 파일은 이 원본의 문장 사이 쉼을 줄이고 속도를 5% 올린 것입니다.
- 내레이션 없이 렌더링: `--props='{"orientation":"landscape","showNarration":false}'`

엔딩 원본·시작 지점(`ENDINGS`)과 크로스페이드 길이는 `src/compositions/SajuAd/SajuAd.tsx` 위쪽의 상수에서 바꿀 수 있습니다.

## 사주천궁 광고 v2 (SajuAdV2)

20초 본편 + 클로징 안내카드(15초, 내레이션) = 34.7초, 1920×1080, 25fps.

- 렌더링: `npx remotion render SajuAdV2 out/saju-ad-v2.mp4`
- 본편 원본 `public/videos/saju-main-v2.mp4`의 소리는 끄고, Seed Audio 1.5로 입 모양에 맞춰 새로 생성한 대사 `public/audio/saju-v2-dialogue.wav`를 씁니다.
- 대사 생성 프롬프트: `docs/prompts/saju-v2-dialogue.txt`
- 영상에 쓰는 본편은 `public/videos/saju-main-v2-clean.mp4`입니다. 원본 끝부분에 새겨진 "사주천궁에서 상담받아 보세요" 글자를 `scripts/remove-burned-text.py`로 지운 것이고, 그 자리에 `SajuAdV2.tsx`의 `CTA_TEXT` 문구를 다시 올립니다.
- 10초부터 오른쪽 위에 로고가 표시됩니다 (`src/components/CornerLogo.tsx`).

### v3 (SajuAdV3)

v2와 같은 영상에서 8초대 대사만 "사람향이 나는 전화상담 알고 있는데"로 바꾼 버전입니다.

- 렌더링: `npx remotion render SajuAdV3 out/saju-ad-v3.mp4`
- 대사 트랙: `public/audio/saju-v3-dialogue.wav` (v2 트랙의 8.15~12.7초만 새 음성으로 교체)
- 본편 영상: `public/videos/saju-main-v3-clean.mp4` — 8.0~12.5초 장면을 새 대사에 입 모양을 맞춘 장면으로 바꾼 것. Higgsfield Intone(`higgsfield generate create intone --video 장면.mp4 --audio-references 새대사.wav --resolution 1080p`, 80크레딧)으로 만든 `saju-v3-lipsync-shot.mp4`를 `scripts/insert-lipsync-shot.sh`로 끼워 넣습니다.
- 새 대사는 Seed Audio 1.5에 그 구간의 소리 없는 영상과 같은 인물의 기존 대사를 참고로 넣어 만들었습니다. 프롬프트: `docs/prompts/saju-v3-line3.txt`

## 사주천궁 브랜드 광고 (SajuBrandAd)

세로 406×720, 24fps, 74.6초. 원본의 38~41초 상담사 대사 "여보세요~ 이 시간까지 안 잤어요?"를 "안녕하세요. 266번 보현입니다."로 바꾼 버전입니다.

- 렌더링: `npx remotion render SajuBrandAd out/saju-brand-ad.mp4 --crf=16`
- 원본 `public/videos/saju-brand-ad.mp4`에서 `scripts/remove-brand-ad-subtitle.py`로 원래 자막을 지운 `saju-brand-ad-clean.mp4`를 씁니다.
- 소리는 `public/audio/saju-brand-ad-audio.wav` 전체 트랙입니다. 원래 대사 구간을 방 공기 소리로 덮고, Seed Audio 1.5로 원래 상담사 목소리를 참고해 만든 새 대사를 37.6초에 넣었습니다.
- 새 대사 생성 프롬프트: `docs/prompts/saju-brand-ad-counselor-line.txt`
- 자막 문구와 표시 구간은 `src/compositions/SajuBrandAd/SajuBrandAd.tsx`에서 고칩니다.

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
