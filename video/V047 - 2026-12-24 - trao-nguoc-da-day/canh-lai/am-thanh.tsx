/* Âm thanh của V047: giọng từng cảnh, nhạc `serenade-guitar` (CC0, không ghi công) cả video, SFX theo mốc lời.
   Đoạn nghiêm túc s7–s8 (dấu hiệu báo động, đau ngực gọi 115): nhạc hạ 2,5 dB, chỉ `tick-soft-01` và `thump-soft-01`, không pop vui, không chime. */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'Vậy') + 0.3, src: 'riser-soft-01'},
  {t: W(1, 'giữa'), src: 'pop-01'},
  {t: W(1, 'dạ'), src: 'hard-pop-01'},
  {t: W(2, 'thực'), src: 'pop-01'},
  {t: W(2, 'dạ'), src: 'hard-pop-01'},
  {t: W(3, 'vòng'), src: 'pop-01'},
  {t: E(3) - 0.1, src: 'tick-core-01'},
  {t: W(4, 'trào'), src: 'light-sweep-01'},
  {t: W(4, 'van'), src: 'hard-pop-01'},
  {t: W(5, 'Thừa'), src: 'window-open-01'},
  {t: W(5, 'mang'), src: 'window-open-01'},
  {t: W(5, 'hút'), src: 'window-open-01'},
  {t: W(5, 'thoát'), src: 'window-open-01'},
  {t: E(5) - 0.15, src: 'tick-core-01'},
  {t: W(6, 'ợ'), src: 'pop-01'},
  {t: W(6, 'nước'), src: 'pop-03'},
  {t: W(6, 'khó'), src: 'pop-01'},
  {t: W(6, '20%'), src: 'thump-soft-01'},
  {t: W(7, 'nuốt'), src: 'tick-soft-01'},
  {t: W(7, 'nôn'), src: 'tick-soft-01'},
  {t: W(7, 'sụt'), src: 'tick-soft-01'},
  {t: W(7, 'nôn', 1), src: 'tick-soft-01'},
  {t: W(7, 'đi'), src: 'tick-soft-01'},
  {t: S(8) + 0.0, src: 'thump-soft-01'},
  {t: W(8, 'gọi') - 0.1, src: 'thump-soft-01'},
  {t: C(9) + 0.05, src: 'chime-soft-01'},
  {t: W(9, 'giảm'), src: 'window-open-01'},
  {t: W(9, 'bỏ'), src: 'window-open-01'},
  {t: W(9, 'kê'), src: 'window-open-01'},
  {t: W(9, 'để'), src: 'window-open-01'},
  {t: W(9, 'Triệu'), src: 'window-open-01'},
  {t: S(10), src: 'harp-sweep-01'},
  {t: E(10) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => <MixChuong tl={tl} sfx={sfx()} tracks={[{music: 'serenade-guitar', from: 0, to: 0}]} dips={[{from: S(7), to: E(8), db: -2.5}]} />;
