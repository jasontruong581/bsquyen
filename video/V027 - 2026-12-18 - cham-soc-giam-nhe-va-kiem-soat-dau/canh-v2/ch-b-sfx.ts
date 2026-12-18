/* SFX riêng của khe B (giây TUYỆT ĐỐI, theo lời). Chương 2: tiếng nhẹ ở các mốc năm ngoài vùng NGHIÊM; Chương 4: vài tiếng tích nhẹ.
   nhac-bang-day-du.ts loại SFX trong vùng NGHIÊM (c2-5, c2-6, c4-1, c4-2). */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_B: Sfx[] = [
  {t: k('c2-1', 'trở thành'), src: 'tick-soft-01', v: 0.4},
  {t: k('c2-2', 'nỗi đau toàn'), src: 'chime-soft-01', v: 0.4},
  {t: k('c2-3', '1967'), src: 'tick-core-01', v: 0.45},
  {t: k('c2-4', 'palliative'), src: 'pop-01', v: 0.4},
  {t: k('c4-3', 'Đau nhẹ'), src: 'tick-soft-01', v: 0.4},
  {t: k('c4-3', 'Đau vừa'), src: 'tick-soft-01', v: 0.4},
  {t: k('c4-3', 'Đau nặng'), src: 'tick-soft-01', v: 0.4},
  {t: k('c4-4', 'chọn ngay'), src: 'swoosh-core-01', v: 0.35},
  {t: k('c4-6', 'chấm'), src: 'tick-core-01', v: 0.4},
];
