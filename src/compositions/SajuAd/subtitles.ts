// 사주천궁 본편 대사 자막 (시간 단위: 초, 본편 영상 기준)
// 음성 인식(Whisper) 결과를 문맥에 맞게 다듬었습니다. 문구나 타이밍은 여기서 고치면 됩니다.
export type Cue = { start: number; end: number; text: string };

export const sajuSubtitles: Cue[] = [
  { start: 1.4, end: 4.7, text: "AI로 신점 받는데 위로가 안 됐어." },
  { start: 7.0, end: 12.0, text: "나도 해봤는데 뭔가 사람 냄새가 안 나." },
  { start: 13.0, end: 18.4, text: "역시 사주천궁은 사람 향이 나는 상담사들이 많아." },
  { start: 18.4, end: 20.5, text: "그래서 믿고 상담해." },
  { start: 20.8, end: 24.9, text: "그래? 너 표정 편안해 보인다?" },
];
