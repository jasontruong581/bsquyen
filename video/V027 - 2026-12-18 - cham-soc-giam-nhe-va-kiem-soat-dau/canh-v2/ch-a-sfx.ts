/* SFX riêng của khe A (giây TUYỆT ĐỐI, lấy từ tuKhoa: SFX theo lời nên tự khớp khi có giọng thật). Video nhẹ nhàng: ít SFX, âm lượng thấp.
   nhac-bang-day-du.ts loại SFX trong vùng NGHIÊM (c0-1, c0-3, c1-1, c1-4, c1-5, c8-3). */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_A: Sfx[] = [
  {t: k('c0-2', 'bắt đầu'), src: 'swoosh-core-01', v: 0.35},
  {t: k('c0-4', 'là gì'), src: 'tick-soft-01', v: 0.4},
  {t: k('c0-4', 'gọi bác'), src: 'tick-soft-01', v: 0.4},
  {t: k('c1-2', 'tinh thần'), src: 'pop-01', v: 0.4},
  {t: k('c1-3', 'chăm sóc'), src: 'pop-03', v: 0.4},
  {t: k('c8-1', 'đến nay'), src: 'swoosh-core-01', v: 0.35},
  {t: k('c8-4', 'chặt'), src: 'chime-soft-01', v: 0.45},
];
