/* Âm thanh của V051: giọng từng cảnh, nhạc `november-snow` (CC0, không ghi công) cả video, SFX theo mốc lời.
   s9 (không tiểu được, đau dữ dội: cấp cứu): nhạc hạ 2,5 dB, chỉ `tick-soft-01`/`thump-soft-01`, không pop vui, không chime. */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'Bàng'), src: 'pop-01'},
  {t: W(1, 'Và'), src: 'light-sweep-01'},
  {t: W(2, 'Bàng'), src: 'pop-01'},
  {t: W(2, 'thận'), src: 'pop-03'},
  {t: W(2, 'ống'), src: 'click-01'},
  {t: W(3, 'Bước'), src: 'window-open-01'},
  {t: W(3, 'Cơ') + 0.1, src: 'swoosh-core-01', v: 0.5},
  {t: W(3, 'Một', 1), src: 'window-open-01'},
  {t: W(4, 'tín'), src: 'light-sweep-01'},
  {t: W(4, 'não'), src: 'ping-01'},
  {t: W(5, 'cơ'), src: 'snap-fit-01'},
  {t: W(5, 'Chúng'), src: 'tick-core-01'},
  {t: W(6, 'cánh'), src: 'tick-soft-01'},
  {t: W(6, 'và'), src: 'tick-soft-01'},
  {t: W(7, 'não'), src: 'tick-core-01'},
  {t: W(7, 'ép'), src: 'swoosh-core-01'},
  {t: E(7) - 0.1, src: 'chime-soft-01'},
  {t: W(8, 'thận'), src: 'pop-03'},
  {t: W(8, 'nhịn'), src: 'thump-soft-01'},
  {t: W(8, 'Buồn'), src: 'tick-soft-01'},
  {t: W(9, 'Không'), src: 'thump-soft-01'},
  {t: W(9, 'hoặc'), src: 'tick-soft-01'},
  {t: W(10, 'buốt'), src: 'pop-01'},
  {t: W(10, 'ra'), src: 'hard-pop-01'},
  {t: W(10, 'mãi'), src: 'click-01'},
  {t: W(10, 'nhiều'), src: 'pop-03'},
  {t: S(11), src: 'harp-sweep-01'},
  {t: E(11) - 0.4, src: 'swell-heaven-01'},
];

export const AmThanh = () => <MixChuong tl={tl} sfx={sfx()} tracks={[{music: 'november-snow', from: 0, to: 0}]} dips={[{from: S(9), to: E(9), db: -2.5}]} />;
void C;
