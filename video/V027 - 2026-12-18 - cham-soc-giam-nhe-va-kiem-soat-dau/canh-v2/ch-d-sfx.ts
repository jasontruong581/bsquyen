/* SFX riêng của khe D (giây TUYỆT ĐỐI, theo lời). Ít và nhẹ. nhac-bang-day-du.ts loại SFX trong vùng NGHIÊM (c5-2, c6-1, c6-6). */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_D: Sfx[] = [
  {t: k('c5-3', 'thay đổi'), src: 'pop-03', v: 0.4},
  {t: k('c5-4', 'nhuận'), src: 'pop-01', v: 0.4},
  {t: k('c5-6', 'mức đau'), src: 'tick-soft-01', v: 0.4},
  {t: k('c6-2', 'giờ uống'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-2', 'đi tiêu'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-3', '115'), src: 'pop-01', v: 0.4},
  {t: k('c6-4', 'lắng'), src: 'chime-soft-01', v: 0.4},
];
