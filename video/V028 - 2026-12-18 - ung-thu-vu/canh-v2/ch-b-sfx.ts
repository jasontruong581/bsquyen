/* SFX riêng của khe B (giây TUYỆT ĐỐI, theo lời). Chương 2: tiếng nhẹ ở mốc năm; Chương 4: tick khi hiện từng dấu hiệu.
   nhac-bang-day-du.ts loại SFX trong vùng NGHIÊM (c2-5, c2-7, c4-1, c4-6). */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_B: Sfx[] = [
  {t: k('c2-1', '1894'), src: 'tick-core-01', v: 0.4},
  {t: k('c2-1', 'đoạn nhũ'), src: 'stamp-impact-01', v: 0.3},
  {t: k('c2-2', 'thế kỷ'), src: 'swoosh-core-01', v: 0.3},
  {t: k('c2-3', '1963'), src: 'tick-core-01', v: 0.4},
  {t: k('c2-3', 'hai nhóm'), src: 'pop-01', v: 0.35},
  {t: k('c2-4', '1976'), src: 'tick-core-01', v: 0.4},
  {t: k('c2-6', 'bảo tồn'), src: 'pop-03', v: 0.35},
  {t: k('c4-2', 'một khối'), src: 'tick-soft-01', v: 0.4},
  {t: k('c4-3', 'lõm'), src: 'tick-soft-01', v: 0.4},
  {t: k('c4-3', 'dày'), src: 'tick-soft-01', v: 0.4},
  {t: k('c4-3', 'đỏ'), src: 'tick-soft-01', v: 0.4},
  {t: k('c4-4', 'tụt'), src: 'tick-soft-01', v: 0.4},
  {t: k('c4-4', 'đóng vảy'), src: 'tick-soft-01', v: 0.4},
  {t: k('c4-4', 'dịch tự'), src: 'tick-soft-01', v: 0.4},
  {t: k('c4-5', 'hạch'), src: 'pop-01', v: 0.35},
];
