/* SFX riêng của khe A (giây TUYỆT ĐỐI, lấy từ tuKhoa: SFX theo lời nên tự khớp khi có giọng thật). nhac-bang-day-du.ts loại SFX trong vùng NGHIÊM (c0-1, c0-3, c1-1, c1-3…c1-5, c8-2, c8-3). */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_A: Sfx[] = [
  {t: k('c0-2', 'polyp'), src: 'pop-01', v: 0.5},
  {t: k('c0-4', 'polyp là'), src: 'tick-soft-01', v: 0.45},
  {t: k('c0-4', 'khi nào'), src: 'tick-soft-01', v: 0.45},
  {t: k('c1-2', '30%'), src: 'tick-core-01', v: 0.5},
  {t: k('c8-1', 'xét nghiệm phân'), src: 'pop-01', v: 0.5},
  {t: k('c8-1', 'nội soi'), src: 'pop-03', v: 0.5},
  {t: k('c8-4', 'thay đổi'), src: 'ping-01', v: 0.5},
];
