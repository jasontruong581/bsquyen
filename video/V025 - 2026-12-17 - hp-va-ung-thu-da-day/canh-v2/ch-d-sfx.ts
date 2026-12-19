/* SFX riêng của khe D (giây TUYỆT ĐỐI, theo lời). Vùng NGHIÊM c5-7, c6-6, c6-7 bị loại tự động. */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_D: Sfx[] = [
  {t: k('c5-2', 'thổi'), src: 'pop-01', v: 0.45},
  {t: k('c5-3', 'kháng nguyên'), src: 'tick-soft-01', v: 0.5},
  {t: k('c6-1', '14'), src: 'tick-soft-01', v: 0.55},
  {t: k('c6-5', 'xét nghiệm lại'), src: 'pop-03', v: 0.45},
  {t: k('c6-9', 'xét nghiệm'), src: 'pop-01', v: 0.45},
  {t: k('c6-9', 'điều trị'), src: 'pop-03', v: 0.45},
  {t: k('c6-9', 'kiểm tra'), src: 'ding-01', v: 0.45},
];
