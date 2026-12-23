/* SFX của khe B (Chương 2 và Chương 4), giây TUYỆT ĐỐI lấy từ tuKhoa. Ít SFX, âm lượng thấp. */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_B: Sfx[] = [
  /* Chương 2 */
  {t: k('c2-1', 'mỗi'), src: 'heartbeat-soft-01', v: 0.3},
  {t: k('c2-1', 'hệ'), src: 'pop-01', v: 0.3},
  {t: k('c2-2', 'lực'), src: 'thump-soft-01', v: 0.3},
  {t: k('c2-3', 'nhưng'), src: 'tick-core-01', v: 0.3},
  {t: k('c2-4', 'cứng'), src: 'snap-fit-01', v: 0.3},
  {t: k('c2-5', 'còn'), src: 'riser-soft-01', v: 0.2},
  {t: k('c2-6', 'trong khi'), src: 'thump-soft-01', v: 0.3},
  /* Chương 4 */
  {t: k('c4-1', 'tuổi'), src: 'pop-01', v: 0.3},
  {t: k('c4-1', 'trong nhà'), src: 'pop-03', v: 0.3},
  {t: k('c4-1', 'hoặc'), src: 'pop-01', v: 0.3},
  {t: k('c4-2', 'ăn') - 0.4, src: 'whoosh-02', v: 0.25},
  {t: k('c4-2', 'ăn'), src: 'tick-soft-01', v: 0.3},
  {t: k('c4-2', 'thừa'), src: 'click-01', v: 0.3},
  {t: k('c4-2', 'ít vận'), src: 'tick-soft-01', v: 0.3},
  {t: k('c4-2', 'uống'), src: 'click-01', v: 0.3},
  {t: k('c4-2', 'hút'), src: 'tick-soft-01', v: 0.3},
  {t: k('c4-3', 'muối'), src: 'pop-03', v: 0.3},
  {t: k('c4-3', 'di truyền'), src: 'snap-fit-01', v: 0.3},
  {t: k('c4-4', 'căng'), src: 'pop-01', v: 0.3},
  {t: k('c4-4', 'ngủ'), src: 'tick-soft-01', v: 0.3},
  {t: k('c4-5', 'và'), src: 'chime-soft-01', v: 0.3},
];