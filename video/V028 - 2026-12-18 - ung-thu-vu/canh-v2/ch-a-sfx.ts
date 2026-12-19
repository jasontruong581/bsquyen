/* SFX riêng của khe A (giây TUYỆT ĐỐI, lấy từ tuKhoa: SFX theo lời nên tự khớp khi có giọng thật). Video nhẹ nhàng: ít SFX, âm lượng thấp.
   nhac-bang-day-du.ts loại SFX trong vùng NGHIÊM (mọi cảnh có chữ "ung thư"). */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_A: Sfx[] = [
  {t: k('c0-3', 'lành tính'), src: 'pop-01', v: 0.35},
  {t: k('c0-3', 'phát hiện'), src: 'swoosh-core-01', v: 0.3},
  {t: k('c1-1', 'ống dẫn'), src: 'tick-soft-01', v: 0.4},
  {t: k('c1-1', 'mô mỡ'), src: 'tick-soft-01', v: 0.4},
  {t: k('c1-2', 'hố nách'), src: 'pop-03', v: 0.35},
  {t: k('c1-4', 'tiểu thuỳ'), src: 'tick-soft-01', v: 0.4},
  {t: k('c8-3', 'biết vú'), src: 'tick-soft-01', v: 0.4},
  {t: k('c8-3', '40'), src: 'tick-soft-01', v: 0.4},
  {t: k('c8-3', 'đi khám'), src: 'pop-01', v: 0.35},
];
