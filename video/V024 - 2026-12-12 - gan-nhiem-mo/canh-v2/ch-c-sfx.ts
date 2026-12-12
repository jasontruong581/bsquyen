/* SFX riêng của khe C (giây TUYỆT ĐỐI trong video, lấy từ tuKhoa qua ch-c-moc.ts; id âm ở public/sfx, xem src/common/mix.tsx; mỗi tiếng nhỏ, v 0,5).
   nhac-sfx-day-du gộp bảng này vào bảng chung và tự loại SFX rơi vào vùng im (VUNG_IM_SFX: c3-5 tới hết c3-6 + đệm, tức 153,07 đến 164,53 s, và cả Chương 7 cộng 2 giây trước và sau) và SFX vui trong c2-4, c5-7, c6-6.
   Chương 3: tick/snap khi thanh bốn mức hiện và khi mỗi ô sáng (ô 1 đến 3, đều trước 153,07 s), tick lịch ở c3-6 sau vùng im, chime nhẹ ở tin tốt c3-7 (sau vùng im), tick từng biểu tượng và một tiếng chime nhẹ khi sợi chỉ sáng ở c3-8.
   KHÔNG tiếng ở ô 4 (c3-5), không SFX vui trước 164,53 s, không riser/splash (gợi dầu mỡ, đe doạ), không tiếng nước. Chương 7: không SFX nào. */
import type {Sfx} from '../../src/common/mix';
import {T3} from './ch-c-moc';

const V = 0.5;
export const SFX_C: Sfx[] = [
  {t: T3.dau + 0.55, src: 'snap-fit-01', v: V}, // thanh bốn mức hiện
  {t: T3.muc1, src: 'tick-soft-01', v: V}, // ô 1 sáng
  {t: T3.muc2, src: 'tick-soft-01', v: V}, // ô 2 sáng
  {t: T3.muc3, src: 'tick-soft-01', v: V}, // ô 3 sáng (trước vùng im c3-5)
  {t: T3.nhieuNam, src: 'tick-soft-01', v: V}, // lịch lật (c3-6, sau vùng im)
  {t: T3.hangChuc, src: 'tick-soft-01', v: V},
  {t: T3.giamCan, src: 'chime-soft-01', v: V}, // tin tốt: viêm về mức mỡ
  {t: T3.duong, src: 'tick-soft-01', v: V}, // c3-8: bốn biểu tượng
  {t: T3.huyetAp, src: 'tick-soft-01', v: V},
  {t: T3.moMau, src: 'tick-soft-01', v: V},
  {t: T3.tim, src: 'tick-soft-01', v: V},
  {t: T3.cham + 0.5, src: 'chime-soft-01', v: V}, // sợi chỉ sáng: chăm sóc cả cơ thể
];
