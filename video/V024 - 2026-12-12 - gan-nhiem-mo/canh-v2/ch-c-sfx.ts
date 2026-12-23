/* SFX riêng của khe C (Chương 3, 7), giây TUYỆT ĐỐI trong video; id âm ở public/sfx (src/common/mix.tsx).
   Thời điểm giữ đúng bản tiếng đã duyệt (12/12/2026): khi làm lại hình, mốc SFX được chốt thành số, hình mới hiện vật đúng các mốc này (ghi chú: cảnh và giây kể từ đầu lời cảnh).
   nhac-sfx-day-du gộp bảng này vào bảng chung và tự loại SFX rơi vào vùng im (c3-5 tới hết c3-6 cộng đệm, và cả Chương 7) và SFX vui trong cảnh mềm.
   Chương 3: không tiếng ở mức 4 (c3-5); Chương 7: không SFX nào. */
import type {Sfx} from '../../src/common/mix';

export const SFX_C: Sfx[] = [
  {t: 130.86, src: 'snap-fit-01', v: 0.5}, // c3-1 +0.55 s: thang bốn mức hiện
  {t: 135.35, src: 'tick-soft-01', v: 0.5}, // c3-2 +0.30 s: mức 1
  {t: 141.955, src: 'tick-soft-01', v: 0.5}, // c3-3 +0.36 s: mức 2
  {t: 150.325, src: 'tick-soft-01', v: 0.5}, // c3-4 +0.34 s: mức 3
  {t: 166.876, src: 'tick-soft-01', v: 0.5}, // c3-6 +4.35 s: "nhiều năm"
  {t: 168.048, src: 'tick-soft-01', v: 0.5}, // c3-6 +5.52 s: "hàng chục năm"
  {t: 171.41, src: 'chime-soft-01', v: 0.5}, // c3-7 +0.82 s: "giảm cân"
  {t: 178.548, src: 'tick-soft-01', v: 0.5}, // c3-8 +3.02 s: tiểu đường
  {t: 179.65, src: 'tick-soft-01', v: 0.5}, // c3-8 +4.12 s: huyết áp
  {t: 180.57, src: 'tick-soft-01', v: 0.5}, // c3-8 +5.04 s: mỡ máu
  {t: 181.884, src: 'tick-soft-01', v: 0.5}, // c3-8 +6.35 s: tim mạch
  {t: 183.21, src: 'chime-soft-01', v: 0.5}, // c3-8 +7.68 s: "chăm sóc"
];
