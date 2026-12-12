/* SFX riêng của khe D (giây TUYỆT ĐỐI trong video, lấy từ tuKhoa; id âm ở public/sfx, xem src/common/mix.tsx).
   nhac-sfx-day-du gộp bảng này vào bảng chung và tự loại mọi SFX rơi vào vùng NGHIÊM (c6-6, c6-8, c6-9, cả Chương 7, cộng 2 giây trước và sau); bảng này cũng tự tránh vùng đó để test bắt được lỗi.
   Chương 5 và đầu Chương 6 chỉ có tiếng trung tính, nhỏ (pop, tick, snap); âm vui (chime) chỉ từ c6-10, khi ba nhà cùng sáng đèn. */
import type {Sfx} from '../../src/common/mix';
import {CUA_SO, KHACH_CONG, T5, T6} from './ch-d-moc';

export const SFX_D: Sfx[] = [
  // Chương 5
  {t: CUA_SO.tu, src: 'window-open-01', v: 0.3},
  {t: T5.hbsag, src: 'pop-01', v: 0.3},
  {t: T5.baoVe, src: 'snap-fit-01', v: 0.3},
  {t: T5.tung - 0.05, src: 'stamp-impact-01', v: 0.3},
  ...KHACH_CONG.map((k): Sfx => ({t: k.tu, src: 'tick-soft-01', v: 0.2})),
  {t: T5.hbv, src: 'pop-01', v: 0.25},
  {t: T5.thuMen, src: 'pop-01', v: 0.25},
  {t: T5.sieuAm, src: 'pop-03', v: 0.25},
  {t: T5.tu18 + 0.25, src: 'pop-03', v: 0.25},
  {t: T5.thai, src: 'pop-03', v: 0.25},
  {t: T5.tiem8, src: 'pop-01', v: 0.25},
  // Chương 6
  {t: T6.vacxin1, src: 'pop-01', v: 0.3},
  {t: T6.du, src: 'snap-fit-01', v: 0.3},
  {t: T6.mui + 0.6, src: 'snap-fit-01', v: 0.3},
  {t: T6.baoVe1 - 0.1, src: 'snap-fit-01', v: 0.3},
  {t: T6.dayDu, src: 'snap-fit-01', v: 0.3},
  {t: T6.soSinh, src: 'pop-03', v: 0.25},
  {t: T6.tiem3, src: 'snap-fit-01', v: 0.25},
  {t: T6.hai, src: 'snap-fit-01', v: 0.25},
  {t: T6.ba3, src: 'snap-fit-01', v: 0.25},
  {t: T6.ngan + 0.05, src: 'swoosh-core-01', v: 0.2},
  {t: T6.c64 + 0.1, src: 'pop-01', v: 0.25},
  {t: T6.baoVeBe + 0.3, src: 'swoosh-core-01', v: 0.2},
  {t: T6.thuocMe, src: 'pop-03', v: 0.25},
  {t: T6.tu19 - 0.2, src: 'pop-01', v: 0.25},
  {t: T6.khongNen, src: 'pop-01', v: 0.2},
  // c6-10: vui nhẹ, sau vùng NGHIÊM
  {t: T6.mau10 + 0.5, src: 'snap-fit-01', v: 0.3},
  {t: T6.mau10 + 0.9, src: 'chime-soft-01', v: 0.35},
  {t: T6.aiThuoc + 0.3, src: 'ding-01', v: 0.25},
];
