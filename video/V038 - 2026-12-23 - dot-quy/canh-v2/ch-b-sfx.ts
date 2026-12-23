/* SFX riêng của khe B (giây TUYỆT ĐỐI, lấy từ tuKhoa: SFX theo lời nên tự khớp khi có giọng thật). Nhẹ, ít: mỗi chữ cái hiện có một tiếng nhỏ.
   Chương 2 không nằm trong vùng im của nhac-bang-day-du.ts. */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

const LOAI = ['pop-01', 'tick-soft-01', 'window-open-01'];

export const SFX_B: Sfx[] = [
  // c2-1: sáu huy hiệu hiện lần lượt, mỗi 0,3 s kể từ "sáu"
  ...[0, 1, 2, 3, 4, 5].map((i) => ({t: k('c2-1', 'sáu') + i * 0.3, src: LOAI[i % 3], v: 0.35})),
  // c2-2 … c2-7: tiếng nhỏ khi chữ cái hiện
  {t: k('c2-2', 0), src: 'pop-01', v: 0.4},
  {t: k('c2-3', 0), src: 'tick-soft-01', v: 0.4},
  {t: k('c2-4', 0), src: 'window-open-01', v: 0.35},
  {t: k('c2-5', 0), src: 'pop-01', v: 0.4},
  {t: k('c2-6', 0), src: 'tick-soft-01', v: 0.4},
  {t: k('c2-7', 0), src: 'window-open-01', v: 0.35},
  // c2-8: hai chữ thêm vào BE-FAST
  {t: k('c2-8', 'thăng'), src: 'pop-01', v: 0.35},
  {t: k('c2-8', 'mắt'), src: 'tick-soft-01', v: 0.35},
  // c2-9
  {t: k('c2-9', 'đau đầu'), src: 'chime-soft-01', v: 0.3},
];
