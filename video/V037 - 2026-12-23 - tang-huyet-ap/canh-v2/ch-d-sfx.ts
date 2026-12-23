/* SFX của khe D (Chương 5 "Đo huyết áp tại nhà"), giây TUYỆT ĐỐI lấy từ tuKhoa. Ít SFX, âm lượng thấp. */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_D: Sfx[] = [
  {t: k('c5-1', 'đo'), src: 'ping-01', v: 0.3},
  {t: k('c5-1', 'đây'), src: 'ding-01', v: 0.25},
  {t: k('c5-2', 'có thể'), src: 'pop-01', v: 0.3},
  {t: k('c5-2', 'ở ngoài'), src: 'pop-03', v: 0.3},
  {t: k('c5-2', 'hội chứng'), src: 'tick-core-01', v: 0.3},
  {t: k('c5-3', 'hãy'), src: 'ding-01', v: 0.3},
  {t: k('c5-3', 'rồi'), src: 'snap-fit-01', v: 0.3},
  {t: k('c5-4', 'trước'), src: 'tick-core-01', v: 0.3},
  {t: k('c5-4', 'không'), src: 'click-01', v: 0.25},
  {t: k('c5-4', 'không', 1), src: 'tick-soft-01', v: 0.25},
  {t: k('c5-4', 'không', 2), src: 'click-01', v: 0.25},
  {t: k('c5-4', 'không', 3), src: 'tick-soft-01', v: 0.25},
  {t: k('c5-5', 'ngồi'), src: 'tick-core-01', v: 0.3},
  {t: k('c5-5', 'không'), src: 'click-01', v: 0.25},
  {t: k('c5-6', 'đặt'), src: 'tick-core-01', v: 0.3},
  {t: k('c5-6', 'quấn'), src: 'snap-fit-01', v: 0.3},
  {t: k('c5-6', 'đừng'), src: 'click-01', v: 0.25},
  {t: k('c5-7', 'đo'), src: 'tick-core-01', v: 0.3},
  {t: k('c5-7', 'ghi'), src: 'pop-01', v: 0.3},
  {t: k('c5-8', 'thấp hơn'), src: 'swoosh-core-01', v: 0.25},
  {t: k('c5-8', 'vì vậy'), src: 'chime-soft-01', v: 0.3},
];