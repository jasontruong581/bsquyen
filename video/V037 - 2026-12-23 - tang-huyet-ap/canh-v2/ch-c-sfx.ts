/* SFX của khe C (Chương 3 và Chương 6), giây TUYỆT ĐỐI lấy từ tuKhoa. Chương 3 là vùng NGHIÊM (c3-1 đến c3-5 im SFX, tự bị lọc); chỉ đoạn "hạ một chút cũng giúp" có tiếng chuông nhẹ. */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_C: Sfx[] = [
  /* Chương 3 (đoạn cuối, sau vùng nghiêm) */
  {t: k('c3-6', 'hạ'), src: 'chime-soft-01', v: 0.3},
  {t: k('c3-6', 'không cần'), src: 'ding-01', v: 0.3},
  /* Chương 6 */
  {t: k('c6-1', 'ăn nhạt'), src: 'pop-01', v: 0.3},
  {t: k('c6-1', 'giảm cân'), src: 'pop-03', v: 0.3},
  {t: k('c6-1', 'vận động'), src: 'pop-01', v: 0.3},
  {t: k('c6-1', 'bỏ thuốc'), src: 'pop-03', v: 0.3},
  {t: k('c6-2', 'nước chấm') - 0.4, src: 'whoosh-02', v: 0.25},
  {t: k('c6-2', 'thường'), src: 'tick-core-01', v: 0.3},
  {t: k('c6-2', 'chế độ'), src: 'snap-fit-01', v: 0.3},
  {t: k('c6-3', 'ít'), src: 'ping-01', v: 0.3},
  {t: k('c6-3', 'bơi'), src: 'splash-01', v: 0.25},
  {t: k('c6-4', 'rượu'), src: 'click-01', v: 0.3},
  {t: k('c6-4', 'ngủ'), src: 'tick-soft-01', v: 0.3},
  {t: k('c6-5', 'có người'), src: 'pop-01', v: 0.3},
  {t: k('c6-5', 'có người', 1), src: 'pop-03', v: 0.3},
  {t: k('c6-6', 'uống'), src: 'ding-01', v: 0.3},
  {t: k('c6-6', 'đừng tự ngừng'), src: 'click-01', v: 0.3},
  {t: k('c6-6', 'đừng tự đổi'), src: 'tick-core-01', v: 0.3},
  {t: k('c6-6', 'đừng dùng'), src: 'click-01', v: 0.3},
];