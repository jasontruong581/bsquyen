/* SFX riêng của khe C: Chương 3 chỉ vài tiếng nhẹ ngoài vùng NGHIÊM (c3-1, c3-3, c3-4); Chương 7 (nghiêm) không có SFX. */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_C: Sfx[] = [
  {t: k('c3-2', 'kinh sớm'), src: 'tick-soft-01', v: 0.4},
  {t: k('c3-2', 'không cho'), src: 'tick-soft-01', v: 0.4},
  {t: k('c3-5', 'đáng mừng'), src: 'pop-01', v: 0.35},
  {t: k('c3-6', 'cân nặng'), src: 'tick-soft-01', v: 0.4},
  {t: k('c3-6', 'vận động'), src: 'tick-soft-01', v: 0.4},
  {t: k('c3-6', 'thuốc lá'), src: 'pop-03', v: 0.35},
];
