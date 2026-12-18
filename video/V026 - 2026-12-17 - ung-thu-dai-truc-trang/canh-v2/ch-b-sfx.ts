/* SFX riêng của khe B: chỉ Chương 2 (Lịch sử). c2-5 (tử vong) nằm trong vùng NGHIÊM; Chương 4 (dấu hiệu) không có SFX. */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_B: Sfx[] = [
  {t: k('c2-1', 'dài'), src: 'swoosh-core-01', v: 0.2},
  {t: k('c2-2', '1969'), src: 'tick-core-01', v: 0.5},
  {t: k('c2-3', 'cắt polyp') + 0.8, src: 'snap-fit-01', v: 0.45},
  {t: k('c2-4', '1973'), src: 'tick-soft-01', v: 0.5},
  {t: k('c2-6', 'củng cố'), src: 'chime-soft-01', v: 0.45},
];
