/* Âm thanh của V046: giọng từng cảnh, nhạc `another-august` (CC0, không ghi công) cả video, SFX theo mốc lời.
   Video không có chữ "ung thư"; lời dặn ở s8 giữ SFX tối thiểu. */
import {Mix, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'Tuyến', 1) - 0.2, src: 'riser-soft-01'},
  {t: W(1, 'tuyến'), src: 'pop-01'},
  {t: W(1, 'trước'), src: 'hard-pop-01'},
  {t: W(2, 'Nó'), src: 'pop-01'},
  {t: W(2, 'khí'), src: 'hard-pop-01'},
  {t: W(2, 'hoóc'), src: 'light-sweep-01'},
  {t: W(2, 'nhịp'), src: 'pop-01'},
  {t: W(2, 'nhiệt'), src: 'pop-03'},
  {t: W(2, 'cách'), src: 'pop-01'},
  {t: W(3, 'nút'), src: 'light-sweep-01'},
  {t: E(3) - 0.1, src: 'tick-core-01'},
  {t: W(4, 'cường'), src: 'light-sweep-01'},
  {t: W(4, 'tim'), src: 'pop-01'},
  {t: W(4, 'ra'), src: 'pop-03'},
  {t: W(5, 'suy'), src: 'light-sweep-01'},
  {t: E(5) - 0.1, src: 'tick-core-01'},
  {t: W(6, 'suy'), src: 'pop-01'},
  {t: W(6, '5%'), src: 'thump-soft-01'},
  {t: W(6, 'Cường'), src: 'pop-01'},
  {t: W(7, 'sưng'), src: 'pop-01'},
  {t: W(7, 'khám'), src: 'window-open-01'},
  {t: W(8, 'đừng'), src: 'window-open-01'},
  {t: W(8, 'Thừa'), src: 'window-open-01'},
  {t: W(8, 'Đang'), src: 'window-open-01'},
  {t: W(8, 'hỏi'), src: 'window-open-01'},
  {t: S(9), src: 'harp-sweep-01'},
  {t: E(9) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => <Mix tl={tl} sfx={sfx()} music="another-august" />;
void C;
