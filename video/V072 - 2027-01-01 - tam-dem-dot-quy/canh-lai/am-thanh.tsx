/* Âm thanh V072: giọng từng cảnh, nhạc `lifewave-2k` (CC0, không ghi công). SFX tối giản. */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {E, S, tl} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: S(3), src: 'light-sweep-01'},
  {t: S(8), src: 'thump-soft-01'},
  {t: E(9) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => <MixChuong tl={tl} sfx={sfx()} tracks={[{music: 'lifewave-2k', from: 0, to: 0}]} dips={[{from: S(8), to: E(8), db: -2.5}]} />;
