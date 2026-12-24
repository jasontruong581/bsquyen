/* Âm thanh của V044: giọng từng cảnh, nhạc chính `lifewave-2k` (CC0), bài kết `icy-realm` (CC0) từ cảnh phòng sỏi, SFX theo mốc lời.
   Đoạn cảnh báo s7 (đi khám ngay): nhạc hạ 2,5 dB, chỉ một tiếng thump nhẹ, không pop vui, không chime. */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'Nó') - 0.2, src: 'riser-soft-01'},
  {t: W(2, 'Bước'), src: 'window-open-01'},
  {t: W(2, 'thận'), src: 'pop-01'},
  {t: W(2, 'khoáng'), src: 'hard-pop-01'},
  {t: W(2, 'canxi'), src: 'pop-01'},
  {t: W(2, 'oxalate'), src: 'pop-03'},
  {t: W(2, 'phosphorus'), src: 'pop-01'},
  {t: E(2) - 0.1, src: 'tick-core-01'},
  {t: W(3, 'Bước'), src: 'window-open-01'},
  {t: W(3, 'chúng'), src: 'pop-01'},
  {t: W(3, 'hạt'), src: 'hard-pop-01'},
  {t: E(3) - 0.1, src: 'tick-core-01'},
  {t: W(4, 'Bước'), src: 'window-open-01'},
  {t: W(4, 'cát'), src: 'pop-01'},
  {t: W(4, 'đậu'), src: 'hard-pop-01'},
  {t: W(4, 'golf'), src: 'pop-01'},
  {t: W(5, 'canxi'), src: 'window-open-01'},
  {t: W(5, 'axit'), src: 'pop-01'},
  {t: W(5, 'struvite'), src: 'pop-03'},
  {t: W(5, 'cystine'), src: 'pop-01'},
  {t: W(5, 'Phổ'), src: 'hard-pop-01'},
  {t: W(5, 'nhưng') - 0.1, src: 'window-open-01'},
  {t: W(6, 'Bước'), src: 'window-open-01'},
  {t: W(6, 'đường'), src: 'pop-01'},
  {t: W(6, 'mắc'), src: 'hard-pop-01'},
  {t: S(7) + 0.05, src: 'thump-soft-01'},
  {t: C(8) + 0.05, src: 'chime-soft-01'},
  {t: W(8, 'mặn'), src: 'window-open-01'},
  {t: W(8, 'đạm'), src: 'window-open-01'},
  {t: W(8, 'Muốn') - 0.1, src: 'window-open-01'},
  {t: W(9, '11%'), src: 'pop-01'},
  {t: W(9, '6%'), src: 'pop-01'},
  {t: W(9, 'Follow'), src: 'harp-sweep-01'},
  {t: E(9) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => (
  <MixChuong
    tl={tl}
    sfx={sfx()}
    tracks={[
      {music: 'lifewave-2k', from: 0, to: 0},
      {music: 'icy-realm', from: C(8) - 0.4, to: 0},
    ]}
    dips={[{from: S(7), to: E(7), db: -2.5}]}
  />
);
