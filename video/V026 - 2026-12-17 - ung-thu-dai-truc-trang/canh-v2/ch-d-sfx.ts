/* SFX riêng của khe D (Chương 5, 6). c5-1, c5-5 (có chữ "ung thư") nằm trong vùng NGHIÊM nên bị loại khi dựng. */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_D: Sfx[] = [
  {t: k('c5-2', '45'), src: 'tick-soft-01', v: 0.5},
  {t: k('c5-4', 'FIT'), src: 'pop-01', v: 0.5},
  {t: k('c5-6', '10'), src: 'tick-core-01', v: 0.5},
  {t: k('c5-7', 'cách tốt nhất'), src: 'chime-soft-01', v: 0.45},
  {t: k('c6-2', 'ít chất xơ'), src: 'pop-01', v: 0.45},
  {t: k('c6-2', 'ngày cuối'), src: 'pop-03', v: 0.45},
  {t: k('c6-2', 'thuốc làm sạch'), src: 'pop-01', v: 0.45},
  {t: k('c6-4', 'cắt luôn'), src: 'snap-fit-01', v: 0.45},
  {t: k('c6-6', 'giữ đúng'), src: 'tick-core-01', v: 0.5},
];
