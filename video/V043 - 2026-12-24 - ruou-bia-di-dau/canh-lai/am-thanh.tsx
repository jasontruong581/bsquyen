/* Âm thanh của V043: giọng từng cảnh, nhạc chính `vaporware` (CC0), bài kết `a-new-town` (CC0), SFX theo mốc lời.
   Không SFX vui trong 2 giây quanh chữ "ung thư" (59,67 và 63,61 giây): đoạn s7–s9 chỉ có một tiếng thump nhẹ ở đầu s7. */
import {Mix, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'Nhưng') - 0.2, src: 'riser-soft-01'},
  {t: W(2, 'Chặng'), src: 'window-open-01'},
  {t: W(2, 'dạ'), src: 'pop-01'},
  {t: W(2, 'ruột'), src: 'hard-pop-01'},
  {t: W(2, 'máu'), src: 'pop-01'},
  {t: C(3) + 0.05, src: 'tick-core-01'},
  {t: W(3, 'não'), src: 'pop-01'},
  {t: W(4, 'Chặng'), src: 'window-open-01'},
  {t: W(4, 'gan'), src: 'pop-01'},
  {t: W(4, 'ADH') - 0.3, src: 'hard-pop-01'},
  {t: W(5, 'Acetaldehyde'), src: 'pop-01'},
  {t: W(5, 'acetate'), src: 'hard-pop-01'},
  {t: W(5, 'nước'), src: 'pop-01'},
  {t: E(5) - 0.3, src: 'tick-core-01'},
  {t: W(6, 'nhỏ') - 0.2, src: 'light-sweep-01'},
  {t: S(7) - 0.05, src: 'thump-soft-01'},
  {t: S(8), src: 'chime-soft-01'},
  {t: W(10, 'Uống'), src: 'window-open-01'},
  {t: W(10, 'thưa'), src: 'window-open-01'},
  {t: W(10, 'hãy') - 0.2, src: 'window-open-01'},
  {t: S(11), src: 'harp-sweep-01'},
  {t: E(11) - 0.4, src: 'bell-low-01'},
];

export const AmThanh = () => <Mix tl={tl} sfx={sfx()} music="vaporware" musicEnd="a-new-town" musicEndAt={E(9) - 0.1} />;
