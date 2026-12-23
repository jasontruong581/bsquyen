/* SFX của khe A (Chương 0, 1, 7), giây TUYỆT ĐỐI lấy từ tuKhoa (theo lời nên tự khớp giọng thật). Ít SFX, âm lượng thấp.
   nhac-bang-day-du.ts loại SFX trong vùng NGHIÊM (Chương 7: tình huống cấp cứu và đoạn "chờ 5 phút"). */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_A: Sfx[] = [
  /* Chương 0 */
  {t: k('c0-1', 'đường') - 0.55, src: 'whoosh-02', v: 0.3},
  {t: k('c0-1', 'bơm'), src: 'heartbeat-soft-01', v: 0.3},
  {t: k('c0-2', 'áp'), src: 'riser-soft-01', v: 0.2},
  {t: k('c0-2', 'bình'), src: 'tick-soft-01', v: 0.3},
  {t: k('c0-2', 'kẻ'), src: 'thump-soft-01', v: 0.3},
  {t: k('c0-3', '1,4'), src: 'pop-01', v: 0.3},
  {t: k('c0-3', '600'), src: 'thump-soft-01', v: 0.35},
  {t: k('c0-4', 'nghe'), src: 'pop-03', v: 0.3},
  {t: k('c0-4', 'là gì'), src: 'tick-core-01', v: 0.3},
  {t: k('c0-4', 'máy bơm'), src: 'pop-01', v: 0.3},
  {t: k('c0-4', 'vì sao'), src: 'tick-core-01', v: 0.3},
  {t: k('c0-4', 'khi nào'), src: 'pop-03', v: 0.3},
  /* Chương 1 */
  {t: k('c1-1', 'ví dụ'), src: 'ding-01', v: 0.3},
  {t: k('c1-2', 'trên'), src: 'click-01', v: 0.3},
  {t: k('c1-2', 'trương'), src: 'tick-soft-01', v: 0.3},
  {t: k('c1-3', 'dưới'), src: 'snap-fit-01', v: 0.3},
  {t: k('c1-3', 'từ 120'), src: 'pop-01', v: 0.3},
  {t: k('c1-4', 'từ 130'), src: 'pop-03', v: 0.3},
  {t: k('c1-4', 'từ 140'), src: 'snap-fit-01', v: 0.3},
  {t: k('c1-4', 'chỉ cần'), src: 'ping-01', v: 0.3},
  {t: k('c1-5', 'tổ chức') - 0.3, src: 'swoosh-core-01', v: 0.25},
  {t: k('c1-5', 'ngưỡng nào'), src: 'chime-soft-01', v: 0.25},
  {t: k('c1-6', 'huyết áp thay'), src: 'tick-core-01', v: 0.3},
  {t: k('c1-6', 'nên'), src: 'whoosh-02', v: 0.25},
  /* Chương 7 (vùng NGHIÊM c7-3, c7-4 tự bị lọc) */
  {t: k('c7-1', 'kể cả'), src: 'click-01', v: 0.3},
  {t: k('c7-2', 'hoặc'), src: 'pop-01', v: 0.3},
  {t: k('c7-5', 'đo'), src: 'ding-01', v: 0.3},
  {t: k('c7-5', 'ghi'), src: 'click-01', v: 0.3},
  {t: k('c7-5', 'hỏi'), src: 'pop-03', v: 0.3},
  {t: k('c7-6', 'tắc'), src: 'thump-soft-01', v: 0.3},
  {t: k('c7-6', 'nếu'), src: 'pop-01', v: 0.3},
  {t: k('c7-6', 'video', 1), src: 'pop-03', v: 0.3},
];