# Go-Woo-ri 작업 규칙

Remotion으로 영상을 편집·제작하는 저장소다. 사용자에게는 한국어로 답한다.

## 음성 제작 규칙 (항상 적용)

음성(캐릭터 대사, 내레이션, 목소리 교체)을 만들 때는 항상 Higgsfield CLI의 **Seed Audio 1.5** (`seed_audio_1_5`)를 쓰고,
`docs/seed-audio-1.5-guide.md`의 규칙을 따른다. 음성 작업을 시작하기 전에 그 문서를 먼저 읽는다.

핵심 규칙 요약:

- 만들 것에 따라 방법을 고른다.
  - 화면 속 인물이 말하는 대사(입 모양 맞춤) → 방법 A: 소리를 뺀 영상을 `--video-references`로 넣고 `[화자]`/`[타임라인]` 형식 프롬프트로 생성
  - 화면에 말하는 사람이 없는 내레이션 → 방법 B: `목소리 설명: "읽을 문장"` 형식
  - 연기는 두고 목소리만 교체 → 방법 C: `voice_change` 워크플로
  - 배경음악 → 방법 D: Seed Audio가 아니라 음악 모델(`elevenlabs_music_v2_5`)
- 대본 전체를 한 번에 생성한다. 줄마다 따로 만들지 않는다.
- 실행 전에 `higgsfield generate cost <모델> <같은 옵션>`으로 비용을 확인한다.
- 내레이션은 길이를 조절할 수 없으므로 두 번 생성해 화면 길이에 맞는 쪽을 고른다.
- 목소리 설명은 무난하게 쓰지 말고 질감(허스키 등)과 캐릭터 유형을 구체적으로 적는다.
- 기본 옵션: `--format wav --sample_rate 48000`.
- 생성 후에는 음성 인식으로 대사 내용·시작 시간, 길이, 음량을 점검한다. 연기의 맛·발음·자연스러움은 사람이 듣고 판단해야 하므로 반드시 확인을 요청한다.
- 클라우드 세션마다 CLI 설치(`npm i -g @higgsfield/cli`)와 로그인이 필요하다. 절차와 허용 호스트 목록은 문서 1장에 있다.

## 렌더링

- 이 클라우드 환경에서는 Remotion이 자체 브라우저를 받지 못하므로 `--browser-executable=/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell`을 붙여 렌더링한다.
- 원본 영상(`public/videos/*.mp4`)과 결과물(`out/`, `deliverables/`)은 git에 넣지 않는다.
