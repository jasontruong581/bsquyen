/* SFX riêng của khe C: Chương 3 chỉ vài tiếng nhẹ ngoài vùng NGHIÊM (c3-2, c3-3); Chương 7 (nghiêm) không có SFX. */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_C: Sfx[] = [
  {t: k('c3-1', 'sớm'), src: 'tick-soft-01', v: 0.4},
  {t: k('c3-4', '14%'), src: 'tick-core-01', v: 0.4},
  {t: k('c3-5', 'hỏi bác'), src: 'chime-soft-01', v: 0.4},
];
