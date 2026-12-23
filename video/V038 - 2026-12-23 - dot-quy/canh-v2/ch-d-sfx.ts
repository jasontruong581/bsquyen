/* SFX riêng của khe D (giây TUYỆT ĐỐI, lấy từ tuKhoa). Ít SFX, âm lượng thấp; nhac-bang-day-du.ts loại SFX trong vùng NGHIÊM.
   Chạm nhẹ khi mỗi dấu chéo đỏ hiện (đúng mốc với ch-d-bang.tsx), tích nhẹ theo từng biểu tượng, chuông nhẹ khi dấu tích xanh. */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_D: Sfx[] = [
  // Chương 5: dấu chéo
  {t: k('c5-2', 'cho chảy') + 0.35, src: 'pop-01', v: 0.35},
  {t: k('c5-3', 'kể cả') + 0.35, src: 'pop-01', v: 0.35},
  {t: k('c5-4', 'uống') + 0.35, src: 'pop-01', v: 0.35},
  {t: k('c5-5', 'ngồi chờ') + 0.35, src: 'pop-01', v: 0.35},
  {t: k('c5-6', '115') + 0.5, src: 'chime-soft-01', v: 0.4},
  // Chương 6: biểu tượng lần lượt
  {t: k('c6-2', 'đái tháo'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-2', 'mỡ máu'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-2', 'bệnh tim'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-2', 'hút thuốc'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-2', 'thừa cân'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-2', 'ít vận'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-2', 'muối'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-2', 'rượu'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-4', '90'), src: 'pop-01', v: 0.35},
  {t: k('c6-5', 'đo huyết'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-5', 'không hút'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-5', 'rau'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-5', 'vận động'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-5', 'hạn chế'), src: 'tick-soft-01', v: 0.35},
  {t: k('c6-6', 'bác sĩ'), src: 'chime-soft-01', v: 0.35},
];
