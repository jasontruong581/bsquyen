/* SFX riêng của khe A (giây TUYỆT ĐỐI, lấy từ tuKhoa: SFX theo lời nên tự khớp khi có giọng thật). nhac-bang-day-du.ts loại SFX trong vùng NGHIÊM (c0-4, c1-5, c8-2...). */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_A: Sfx[] = [
  {t: k('c0-1', 'hơn một nửa') + 0.2, src: 'swoosh-core-01', v: 0.2},
  {t: k('c0-3', 'HP'), src: 'pop-01', v: 0.5},
  {t: k('c0-3', 'dương tính'), src: 'tick-soft-01', v: 0.55},
  {t: k('c1-2', 'trung hoà'), src: 'pop-03', v: 0.45},
  {t: k('c1-2', 'bám'), src: 'snap-fit-01', v: 0.45},
  {t: k('c1-4', 'tỷ lệ'), src: 'tick-soft-01', v: 0.55},
  {t: k('c8-1', 'test'), src: 'pop-01', v: 0.5},
  {t: k('c8-1', 'thuốc'), src: 'pop-03', v: 0.5},
  {t: k('c8-1', 'nội soi'), src: 'pop-01', v: 0.5},
  {t: k('c8-4', 'tín hiệu'), src: 'ping-01', v: 0.5},
];
