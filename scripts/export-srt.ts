// 자막 데이터를 SRT 파일로 내보냅니다. 실행: npm run srt
// 본편 자막은 영상 맨 앞부터 시작하므로 최종 영상에서도 시간이 같습니다.
import { writeFileSync, mkdirSync } from "node:fs";
import { sajuSubtitles } from "../src/compositions/SajuAd/subtitles.ts";

const ts = (sec: number) => {
  const ms = Math.round(sec * 1000);
  const p = (n: number, w = 2) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};

const srt = sajuSubtitles.map((c, i) => `${i + 1}\n${ts(c.start)} --> ${ts(c.end)}\n${c.text}\n`).join("\n");
mkdirSync("out", { recursive: true });
writeFileSync("out/saju-ad.srt", srt);
console.log(srt);
