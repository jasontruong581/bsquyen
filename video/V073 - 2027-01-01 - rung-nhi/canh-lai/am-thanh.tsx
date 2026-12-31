/* Âm thanh V073: giọng từng cảnh, nhạc `budding-of-consciousness` (CC0, không ghi công) cả video, hạ 2,5 dB ở đoạn đột quỵ và cấp cứu.
   SFX tối giản; không hiệu ứng vui quanh "đột quỵ". */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(2, 'hai'), src: 'light-sweep-01'},
  {t: W(3, 'đông'), src: 'thump-soft-01'},
  {t: W(4, '5'), src: 'tick-core-01'},
  {t: W(4, '7'), src: 'tick-soft-01'},
  {t: W(5, 'không'), src: 'tick-core-01'},
  {t: S(6), src: 'window-open-01'},
  {t: W(6, '60'), src: 'tick-core-01'},
  {t: W(6, 'điện'), src: 'tick-soft-01'},
  {t: W(7, '65'), src: 'light-sweep-01'},
  {t: W(8, 'chống'), src: 'chime-soft-01'},
  {t: W(9, '115'), src: 'thump-soft-01'},
  {t: E(9) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => (
  <MixChuong
    tl={tl}
    sfx={sfx()}
    tracks={[{music: 'budding-of-consciousness', from: 0, to: 0}]}
    dips={[
      {from: S(3), to: E(4), db: -2.5},
      {from: S(9), to: W(9, 'Follow'), db: -2.5},
    ]}
  />
);
