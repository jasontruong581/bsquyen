/* SFX riêng của khe A (Chương 0, 1, 8), giây TUYỆT ĐỐI trong video; id âm ở public/sfx (src/common/mix.tsx).
   Thời điểm giữ đúng bản tiếng đã duyệt (12/12/2026): khi làm lại hình, mốc SFX được chốt thành số, hình mới hiện vật đúng các mốc này (ghi chú: cảnh và giây kể từ đầu lời cảnh).
   nhac-sfx-day-du gộp bảng này vào bảng chung và tự loại SFX rơi vào vùng im và SFX vui trong cảnh mềm (nhac-bang-day-du.ts).
   Bảng chung đã có: swoosh ở ranh 0→1 và 1→2, chuông nhẹ ở màn kết. */
import type {Sfx} from '../../src/common/mix';

export const SFX_A: Sfx[] = [
  {t: 2.148, src: 'snap-fit-01', v: 0.45}, // c0-1 +2.15 s "bốn"
  {t: 3.431, src: 'tick-soft-01', v: 0.45}, // c0-1 +3.43 s "ít nhất"
  {t: 9.27, src: 'snap-fit-01', v: 0.5}, // c0-2 +2.80 s "phát hiện"
  {t: 11.38, src: 'snap-fit-01', v: 0.5}, // c0-2 +4.91 s "chăm sóc"
  {t: 34.11, src: 'tick-soft-01', v: 0.5}, // c1-2 +2.44 s "Nếu có"
  {t: 39.21, src: 'snap-fit-01', v: 0.5}, // c1-3 +0.85 s "tên mới"
  {t: 46.08, src: 'tick-soft-01', v: 0.5}, // c1-3 +7.72 s "NAFLD"
  {t: 52.392, src: 'tick-soft-01', v: 0.55}, // c1-4 +2.04 s số liệu
  {t: 59.326, src: 'snap-fit-01', v: 0.5}, // c1-5 +0.39 s
  {t: 60.27, src: 'tick-soft-01', v: 0.5}, // c1-5 +1.33 s
  {t: 61.45, src: 'snap-fit-01', v: 0.5}, // c1-5 +2.51 s
  {t: 437.649, src: 'tick-soft-01', v: 0.55}, // c8-1 +6.01 s
  {t: 441.374, src: 'tick-soft-01', v: 0.5}, // c8-1 +9.73 s
  {t: 441.93, src: 'snap-fit-01', v: 0.5}, // c8-1 +10.29 s
  {t: 446.2, src: 'tick-soft-01', v: 0.45}, // c8-2 +3.50 s
  {t: 446.7, src: 'snap-fit-01', v: 0.45}, // c8-2 +4.00 s
  {t: 447.2, src: 'tick-soft-01', v: 0.45}, // c8-2 +4.50 s
  {t: 447.95, src: 'snap-fit-01', v: 0.45}, // c8-2 +5.25 s
  {t: 453.226, src: 'tick-soft-01', v: 0.5}, // c8-3 +2.04 s
  {t: 454.32, src: 'snap-fit-01', v: 0.5}, // c8-3 +3.13 s
  {t: 462.342, src: 'chime-soft-01', v: 0.4}, // c8-4 +4.55 s
];
