// Đổi mili-giây sang frame và tra mốc câu. Hàm thuần, dùng lại nguyên vẹn ở nhịp B.
//
// ĐÂY là chỗ duy nhất trong renderer biết về frame. Shot component chỉ biết "đang
// đọc câu thứ mấy"; producer chỉ biết mili-giây. Giữ được ranh giới này thì đổi giọng
// máy sang giọng bác sĩ không cần sửa gì ngoài việc sinh lại timing.json.
import { VIDEO } from "../theme";

export type CauTiming = {
  id: string;
  text: string;
  startMs: number;
  endMs: number;
  words?: { text: string; startMs: number; endMs: number }[];
};

export type Timing = {
  clipId: string;
  producer: string;
  audioFile: string;
  durationMs: number;
  sentences: CauTiming[];
};

/** Khoảng lặng sau câu cuối, để khung outro kịp đọc và nút Zalo còn trên màn hình. */
export const DUOI_CLIP_MS = 1200;

export const msSangFrame = (ms: number) => Math.round((ms / 1000) * VIDEO.fps);

export const soFrameCuaClip = (timing: Timing) =>
  Math.ceil(((timing.durationMs + DUOI_CLIP_MS) / 1000) * VIDEO.fps);

/** Mốc của một shot, suy từ id câu đầu và câu cuối của shot. */
export function mocShot(timing: Timing, from: string, to: string) {
  const a = timing.sentences.find((s) => s.id === from);
  const b = timing.sentences.find((s) => s.id === to);
  if (!a || !b) {
    throw new Error(
      `Shot trỏ tới câu không có trong timing.json: from="${from}" to="${to}". ` +
        `Có thể timing.json cũ hơn script.json — chạy lại: npm run audio`
    );
  }
  const iA = timing.sentences.indexOf(a);
  const iB = timing.sentences.indexOf(b);
  return {
    startMs: a.startMs,
    endMs: b.endMs,
    sentences: timing.sentences.slice(iA, iB + 1),
  };
}

/** Câu đang được đọc tại mốc ms, tính theo chỉ số trong danh sách truyền vào. */
export function cauDangDoc(sentences: CauTiming[], ms: number) {
  for (let i = sentences.length - 1; i >= 0; i--) {
    if (ms >= sentences[i].startMs) return i;
  }
  return -1;
}
