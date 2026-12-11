import type {Timeline, Word} from '../timeline';
import {chiaCumTheoCum} from './the-gioi/phu-de-cum';

const MAX_CHARS = 42;
const MAX_SPAN = 4;

const stamp = (sec: number) => {
  const ms = Math.round(sec * 1000);
  const p = (n: number, w: number) => String(n).padStart(w, '0');
  return `${p(Math.floor(ms / 3600000), 2)}:${p(Math.floor(ms / 60000) % 60, 2)}:${p(Math.floor(ms / 1000) % 60, 2)},${p(ms % 1000, 3)}`;
};

/** Mọi chữ của timeline theo thứ tự đọc */
export const wordsOf = (tl: Timeline): Word[] => tl.scenes.flatMap((s) => s.words);

/**
 * Phụ đề .srt (YouTube, trợ năng). Chép từ videogeneralknowledge/scripts/lib/srt.ts, đổi sang Word {text, t0, t1} của bsquyen.
 * Gộp các chữ liền nhau thành dòng tối đa 42 ký tự và 4 giây, ngắt ở cuối câu. Mỗi dòng kết thúc trước khi dòng sau bắt đầu (không chồng giờ).
 */
export const toSrt = (words: Word[], total: number): string => {
  const cues: {text: string; start: number; end: number}[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (!cur.length) return;
    cues.push({text: cur.map((c) => c.text).join(' '), start: cur[0].t0, end: cur[cur.length - 1].t1});
    cur = [];
  };
  for (const c of words) {
    const text = [...cur, c].map((x) => x.text).join(' ');
    if (cur.length && (text.length > MAX_CHARS || c.t1 - cur[0].t0 > MAX_SPAN)) flush();
    cur.push(c);
    if (/[.!?…]$/.test(c.text)) flush();
  }
  flush();
  return cues
    .map((q, i) => {
      const next = cues[i + 1];
      const end = Math.min(total, next ? Math.min(next.start, q.end + 0.4) : q.end + 0.4);
      return `${i + 1}\n${stamp(q.start)} --> ${stamp(Math.max(end, q.end))}\n${q.text}\n`;
    })
    .join('\n');
};

/**
 * Phụ đề .srt chia theo CỤM TỪ (cùng thuật toán với phụ đề đốt cứng ở khung ngang): mỗi cue một dòng, tối đa `maxChars` ký tự (mặc định 42),
 * ngắt ở dấu câu hoặc đầu mệnh đề, không để cue kết thúc bằng từ nối. Không chồng giờ, không vượt `total`.
 */
export const toSrtTheoCum = (words: Word[], total: number, maxChars = MAX_CHARS): string => {
  const cum = chiaCumTheoCum(words, {maxChars, nghiTach: 0.45, truoc: 0.05, sau: 0.3});
  return cum
    .map((c, i) => {
      const start = Math.max(0, c.from);
      const end = Math.min(total, Math.max(c.to, start + 0.2));
      return `${i + 1}\n${stamp(start)} --> ${stamp(end)}\n${c.words.map((w) => w.text).join(' ')}\n`;
    })
    .join('\n');
};
