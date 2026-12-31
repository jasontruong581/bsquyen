/* Âm thanh V075: giọng từng cảnh, nhạc `another-august` (CC0, không ghi công). SFX tối giản. */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(2, 'Tuyến'), src: 'light-sweep-01'},
  {t: W(3, '29'), src: 'tick-core-01'},
  {t: W(3, 'không'), src: 'chime-soft-01'},
  {t: W(6, 'ba'), src: 'tick-soft-01'},
  {t: S(7), src: 'window-open-01'},
  {t: W(7, '50'), src: 'tick-core-01'},
  {t: W(8, 'ngay'), src: 'thump-soft-01'},
  {t: E(9) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => <MixChuong tl={tl} sfx={sfx()} tracks={[{music: 'another-august', from: 0, to: 0}]} dips={[{from: S(8), to: E(8), db: -2.5}]} />;
