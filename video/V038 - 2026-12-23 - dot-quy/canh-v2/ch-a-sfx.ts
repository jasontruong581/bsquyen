/* SFX riêng của khe A (giây TUYỆT ĐỐI, lấy từ tuKhoa: SFX theo lời nên tự khớp khi có giọng thật). Video nhẹ nhàng: ít SFX, âm lượng thấp.
   nhac-bang-day-du.ts loại SFX trong vùng NGHIÊM (c0-1, c0-2, c3-2, c3-3, c7-3 ± 2 s). */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_A: Sfx[] = [
  {t: k('c0-3', 'BE-FAST'), src: 'pop-01', v: 0.4},
  {t: k('c0-4', 'sáu'), src: 'tick-soft-01', v: 0.35},
  {t: k('c1-2', 'chặn'), src: 'tick-soft-01', v: 0.4},
  {t: k('c1-2', 'chảy'), src: 'tick-soft-01', v: 0.4},
  {t: k('c1-5', 'gần'), src: 'pop-03', v: 0.35},
  {t: k('c7-1', 'ngôn'), src: 'pop-01', v: 0.3},
  {t: k('c7-4', 'gọi'), src: 'tick-soft-01', v: 0.4},
  {t: k('c7-5', 'BE-FAST'), src: 'chime-soft-01', v: 0.3},
  {t: k('c7-6', 'chia'), src: 'pop-01', v: 0.35},
];