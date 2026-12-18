/* SFX riêng của khe C: Chương 3 chỉ vài tiếng nhẹ ngoài vùng NGHIÊM (c3-2, c3-3); Chương 7 (nghiêm) không có SFX. */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_C: Sfx[] = [
  {t: k('c3-1', '93%'), src: 'tick-soft-01', v: 0.5},
  {t: k('c3-5', 'cân bằng'), src: 'pop-03', v: 0.45},
  {t: k('c3-6', 'nói chuyện'), src: 'chime-soft-01', v: 0.45},
];
