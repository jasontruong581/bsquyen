/* Âm thanh V076: giọng từng cảnh, nhạc `deep-blue-ambient-piano` (CC0, không ghi công). SFX tối giản. */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(2, '19'), src: 'tick-core-01'},
  {t: W(3, '4'), src: 'tick-soft-01'},
  {t: W(4, 'TSH'), src: 'light-sweep-01'},
  {t: W(5, '1'), src: 'tick-core-01'},
  {t: W(6, '12'), src: 'tick-soft-01'},
  {t: S(7), src: 'window-open-01'},
  {t: W(7, 'thở'), src: 'thump-soft-01'},
  {t: W(9, 'đừng'), src: 'chime-soft-01'},
  {t: E(9) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => <MixChuong tl={tl} sfx={sfx()} tracks={[{music: 'deep-blue-ambient-piano', from: 0, to: 0}]} dips={[{from: S(7), to: E(7), db: -2.5}]} />;
