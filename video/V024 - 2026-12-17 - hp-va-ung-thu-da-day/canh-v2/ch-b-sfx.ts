/* SFX riêng của khe B (giây TUYỆT ĐỐI, theo lời). Vùng NGHIÊM c2-6 bị loại tự động. */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_B: Sfx[] = [
  {t: k('c2-2', '1982'), src: 'tick-soft-01', v: 0.55},
  {t: k('c2-4', 'cố ý'), src: 'pop-03', v: 0.45},
  {t: k('c2-7', '2005'), src: 'tick-soft-01', v: 0.55},
  {t: k('c2-7', 'Nobel') + 0.1, src: 'ding-01', v: 0.45},
  {t: k('c4-3', 'rửa tay'), src: 'pop-01', v: 0.45},
  {t: k('c4-3', 'ăn chín'), src: 'pop-03', v: 0.45},
];
