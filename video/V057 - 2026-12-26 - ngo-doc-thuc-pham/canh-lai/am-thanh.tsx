/* Âm thanh của V057: giọng từng cảnh, nhạc chính `lifewave-2k` (CC0), bài kết `icy-realm` (CC0) vào đầu s7, SFX theo mốc lời.
   Quanh "mất nước", "viện": chỉ tick/thump nhẹ, không SFX vui; SFX vui (chime, harp) chỉ ở phần cơ chế (s2) và phần việc nên làm (s7, s11, s12). */
import {Mix, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'Vào') - 0.3, src: 'riser-soft-01'},
  {t: W(1, 'ngộ') - 0.1, src: 'tick-soft-01'},
  {t: W(2, 'khách'), src: 'chime-soft-01'},
  {t: W(2, 'Salmonella'), src: 'pop-01'},
  {t: W(2, 'E.'), src: 'pop-03'},
  {t: W(2, 'tụ'), src: 'pop-01'},
  {t: W(3, 'nhiễm') - 0.1, src: 'snap-fit-01'},
  {t: W(3, 'ruột'), src: 'pop-03'},
  {t: W(4, 'độc') - 0.1, src: 'snap-fit-01'},
  {t: W(4, 'Nấu') - 0.25, src: 'light-sweep-01'},
  {t: W(4, 'độc', 2), src: 'tick-soft-01'},
  {t: W(5, 'buồn'), src: 'tick-soft-01'},
  {t: W(5, 'đau'), src: 'tick-soft-01'},
  {t: W(5, 'tiêu'), src: 'tick-soft-01'},
  {t: W(6, 'Nguy') - 0.05, src: 'thump-soft-01'},
  {t: W(6, 'Khô'), src: 'tick-soft-01'},
  {t: W(6, 'tiểu'), src: 'tick-soft-01'},
  {t: W(6, 'chóng'), src: 'tick-soft-01'},
  {t: S(7) - 0.05, src: 'harp-sweep-01'},
  {t: W(7, 'Có'), src: 'tick-core-01'},
  {t: W(7, 'Nôn'), src: 'tick-core-01'},
  {t: W(8, 'Đi') - 0.05, src: 'window-open-01'},
  {t: W(8, 'tiêu'), src: 'tick-core-01'},
  {t: W(8, 'sốt'), src: 'tick-soft-01'},
  {t: W(8, 'nôn'), src: 'tick-core-01'},
  {t: W(8, 'quá'), src: 'tick-soft-01'},
  {t: W(8, 'mất'), src: 'tick-core-01'},
  {t: W(8, 'Trẻ'), src: 'tick-soft-01'},
  {t: W(9, 'Đừng'), src: 'hard-pop-01'},
  {t: W(9, 'Hãy'), src: 'tick-core-01'},
  {t: W(10, 'giữ'), src: 'pop-01'},
  {t: W(10, 'tách'), src: 'pop-03'},
  {t: W(10, 'nấu'), src: 'pop-01'},
  {t: W(10, 'giữ', 1), src: 'pop-03'},
  {t: W(10, 'dùng'), src: 'pop-01'},
  {t: W(11, 'cất'), src: 'chime-soft-01'},
  {t: W(11, 'Nghi'), src: 'tick-core-01'},
  {t: E(12) - 0.35, src: 'swell-heaven-01'},
];

export const AmThanh = () => <Mix tl={tl} sfx={sfx()} music="lifewave-2k" musicEnd="icy-realm" musicEndAt={C(7)} />;
