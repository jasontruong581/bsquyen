/* SFX riêng của khe B (Chương 2, 4), giây TUYỆT ĐỐI trong video; id âm ở public/sfx (src/common/mix.tsx).
   Thời điểm giữ đúng bản tiếng đã duyệt (12/12/2026): khi làm lại hình, mốc SFX được chốt thành số, hình mới hiện vật đúng các mốc này (ghi chú: cảnh và giây kể từ đầu lời cảnh).
   nhac-sfx-day-du gộp bảng này vào bảng chung và tự loại SFX rơi vào vùng im và SFX vui trong cảnh mềm (nhac-bang-day-du.ts).
   Bảng chung đã có: swoosh ở ranh 0→1 và 1→2, window-open ở ranh 4→5, chuông nhẹ ở màn kết. */
import type {Sfx} from '../../src/common/mix';

export const SFX_B: Sfx[] = [
  {t: 65.599, src: 'tick-soft-01', v: 0.5}, // c2-1 +0.29 s
  {t: 67.11, src: 'snap-fit-01', v: 0.4}, // c2-1 +1.80 s
  {t: 69.016, src: 'tick-soft-01', v: 0.45}, // c2-1 +3.71 s
  {t: 71.328, src: 'tick-core-01', v: 0.4}, // c2-1 +6.02 s
  {t: 73.335, src: 'snap-fit-01', v: 0.4}, // c2-1 +8.03 s
  {t: 78.665, src: 'tick-soft-01', v: 0.45}, // c2-2 +2.94 s
  {t: 84.6, src: 'tick-soft-01', v: 0.5}, // c2-3 +3.62 s
  {t: 91.41, src: 'snap-fit-01', v: 0.4}, // c2-4 +5.72 s
  {t: 100.725, src: 'tick-soft-01', v: 0.45}, // c2-5 +4.35 s
  {t: 104.796, src: 'tick-soft-01', v: 0.45}, // c2-5 +8.43 s
  {t: 106.76, src: 'tick-soft-01', v: 0.35}, // c2-5 +10.39 s
  {t: 107.55, src: 'tick-soft-01', v: 0.5}, // c2-6 +0.10 s
  {t: 109.947, src: 'stamp-impact-01', v: 0.45}, // c2-6 +2.50 s
  {t: 110.49, src: 'stamp-impact-01', v: 0.45}, // c2-6 +3.04 s
  {t: 111.183, src: 'stamp-impact-01', v: 0.45}, // c2-6 +3.73 s
  {t: 115.325, src: 'snap-fit-01', v: 0.45}, // c2-7 +0.69 s
  {t: 116.763, src: 'snap-fit-01', v: 0.45}, // c2-7 +2.12 s
  {t: 121, src: 'stamp-impact-01', v: 0.5}, // c2-7 +6.36 s
  {t: 121.2, src: 'chime-soft-01', v: 0.3}, // c2-7 +6.56 s
  {t: 189.235, src: 'tick-soft-01', v: 0.4}, // c4-1 +1.30 s
  {t: 193.69, src: 'snap-fit-01', v: 0.4}, // c4-2 +1.33 s
  {t: 195.23, src: 'snap-fit-01', v: 0.4}, // c4-2 +2.87 s
  {t: 197.36, src: 'snap-fit-01', v: 0.4}, // c4-2 +5.00 s
  {t: 198.62, src: 'snap-fit-01', v: 0.4}, // c4-2 +6.26 s
  {t: 200.739, src: 'tick-core-01', v: 0.4}, // c4-3 +0.89 s
  {t: 202.037, src: 'tick-soft-01', v: 0.45}, // c4-3 +2.19 s
  {t: 211.93, src: 'tick-soft-01', v: 0.5}, // c4-4 +6.48 s
  {t: 212.96, src: 'tick-soft-01', v: 0.5}, // c4-4 +7.51 s
  {t: 213.82, src: 'tick-soft-01', v: 0.5}, // c4-4 +8.37 s
  {t: 214.55, src: 'tick-soft-01', v: 0.5}, // c4-4 +9.10 s
  {t: 214.93, src: 'tick-soft-01', v: 0.5}, // c4-4 +9.48 s
  {t: 218.086, src: 'snap-fit-01', v: 0.4}, // c4-4 +12.64 s
  {t: 221.51, src: 'tick-soft-01', v: 0.45}, // c4-5 +1.50 s
  {t: 227.24, src: 'tick-soft-01', v: 0.4}, // c4-6 +2.57 s
  {t: 234.656, src: 'tick-core-01', v: 0.35}, // c4-7 +4.98 s
  {t: 236.735, src: 'tick-core-01', v: 0.35}, // c4-7 +7.06 s
  {t: 238.413, src: 'snap-fit-01', v: 0.4}, // c4-7 +8.73 s
  {t: 240.79, src: 'chime-soft-01', v: 0.3}, // c4-8 +1.10 s
];
