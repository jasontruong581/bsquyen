/* SFX riêng của khe C (giây TUYỆT ĐỐI, lấy từ tuKhoa). Rất ít, nhẹ. c3-2, c3-3 và hai giây quanh chúng là vùng im: không đặt SFX ở đó
   (nhac-bang-day-du.ts loại SFX trong vùng NGHIÊM). */
import type {Sfx} from '../../src/common/mix';
import {tuKhoa as k} from './moc-day-du';

export const SFX_C: Sfx[] = [
  {t: k('c3-1', 'bị tắc'), src: 'thump-soft-01', v: 0.35},
  {t: k('c3-4', 'nhận ra'), src: 'tick-soft-01', v: 0.35},
  {t: k('c3-5', 'khoảng'), src: 'tick-soft-01', v: 0.35},
  {t: k('c3-6', '4,5'), src: 'tick-soft-01', v: 0.4},
  {t: k('c3-7', '24'), src: 'tick-soft-01', v: 0.4},
  {t: k('c3-8', 'đến sớm'), src: 'chime-soft-01', v: 0.35},
  {t: k('c3-9', 'ghi lại'), src: 'tick-soft-01', v: 0.35},
  {t: k('c4-1', 'gọi'), src: 'pop-01', v: 0.4},
  {t: k('c4-2', 'xe cấp'), src: 'tick-soft-01', v: 0.35},
  {t: k('c4-3', 'nghi'), src: 'tick-soft-01', v: 0.3},
  {t: k('c4-3', 'địa chỉ'), src: 'tick-soft-01', v: 0.3},
  {t: k('c4-4', 'ghi lại'), src: 'tick-soft-01', v: 0.35},
];
