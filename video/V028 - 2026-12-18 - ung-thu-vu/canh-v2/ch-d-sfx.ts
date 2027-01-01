/* SFX riêng của khe D: Chương 5 (tự khám) và Chương 6 (tầm soát) không có chữ "ung thư", nên dùng vài tiếng nhẹ theo từng bước. */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_D: Sfx[] = [
  {t: k('c5-1', 'biết vú'), src: 'chime-soft-01', v: 0.35},
  {t: k('c5-2', 'mỗi tháng'), src: 'pop-01', v: 0.35},
  {t: k('c5-3', 'buông'), src: 'tick-soft-01', v: 0.4},
  {t: k('c5-3', 'chống hông'), src: 'tick-soft-01', v: 0.4},
  {t: k('c5-3', 'giơ cao'), src: 'tick-soft-01', v: 0.4},
  {t: k('c5-4', 'nhẹ'), src: 'tick-soft-01', v: 0.35},
  {t: k('c5-4', 'vừa'), src: 'tick-soft-01', v: 0.35},
  {t: k('c5-4', 'mạnh'), src: 'tick-soft-01', v: 0.35},
  {t: k('c5-5', 'không thay'), src: 'thump-soft-01', v: 0.35},
  {t: k('c6-2', 'vôi hoá'), src: 'ping-01', v: 0.3},
  {t: k('c6-3', '25'), src: 'tick-core-01', v: 0.4},
  {t: k('c6-3', '39'), src: 'tick-core-01', v: 0.4},
  {t: k('c6-4', '40'), src: 'tick-core-01', v: 0.4},
  {t: k('c6-4', '70'), src: 'tick-core-01', v: 0.4},
  {t: k('c6-5', 'ép nhẹ'), src: 'snap-fit-01', v: 0.3},
  {t: k('c6-6', 'bổ sung'), src: 'pop-03', v: 0.35},
  {t: k('c6-7', 'tầm soát'), src: 'chime-soft-01', v: 0.35},
];
