import {Easing, interpolate} from 'remotion';

export type Word = {text: string; t0: number; t1: number};
export type Scene = {id: string; start: number; dur: number; audio: string; words: Word[]; labels: {text: string; t: number}[]};
export type Timeline = {total: number; scenes: Scene[]};
export const FPS = 30;

const norm = (s: string) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '');

/** Gói timeline của một video (đọc từ public/<slug>/timeline.json) thành các hàm tra mốc thời gian. */
export const makeTimeline = (data: unknown) => {
  const timeline = data as Timeline;
  /** Cảnh theo số thứ tự (đánh số từ 1 như trong script.json) hoặc theo mã ("c5-2") */
  const scene = (n: number | string) => {
    const s = typeof n === 'string' ? timeline.scenes.find((x) => x.id === n) : timeline.scenes[n - 1];
    if (!s) throw new Error(`Không có cảnh ${n}`);
    return s;
  };
  /** Mốc bắt đầu cảnh n */
  const S = (n: number | string) => scene(n).start;
  /** Mốc kết thúc lời đọc của cảnh n */
  const E = (n: number | string) => scene(n).start + scene(n).dur;
  /** Mốc chữ đầu tiên bắt đầu bằng `prefix` trong cảnh n (lần xuất hiện thứ `nth`). `prefix` nhiều chữ ("ung thư") khớp các chữ liền nhau; chữ cuối khớp theo đầu chữ. */
  const W = (n: number | string, prefix: string, nth = 0) => {
    const words = scene(n).words;
    const keys = prefix.split(/\s+/).filter(Boolean).map(norm);
    const hits = words.filter((_, i) => keys.every((k, j) => words[i + j] && (j === keys.length - 1 ? norm(words[i + j].text).startsWith(k) : norm(words[i + j].text) === k)));
    if (!hits[nth]) throw new Error(`Cảnh ${n}: không có chữ "${prefix}"`);
    return hits[nth].t0;
  };
  /** Mốc kết thúc của chữ (hoặc cụm) như W, tính đến hết chữ cuối cụm */
  const WE = (n: number | string, prefix: string, nth = 0) => {
    const words = scene(n).words;
    const keys = prefix.split(/\s+/).filter(Boolean).map(norm);
    const idx = words.map((_, i) => i).filter((i) => keys.every((k, j) => words[i + j] && (j === keys.length - 1 ? norm(words[i + j].text).startsWith(k) : norm(words[i + j].text) === k)));
    if (idx[nth] === undefined) throw new Error(`Cảnh ${n}: không có chữ "${prefix}"`);
    return words[idx[nth] + keys.length - 1].t1;
  };
  return {timeline, S, E, W, WE};
};

const ease = Easing.bezier(0.45, 0, 0.2, 1);
/** Tiến độ 0..1 từ mốc a, kéo dài d giây, có làm mượt */
export const P = (t: number, a: number, d: number, easing = ease) =>
  interpolate(t, [a, a + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
