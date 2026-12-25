/* Âm thanh của V059: giọng từng cảnh, nhạc chính `hazy-after-hours` (Mixkit, chỉ cục bộ), bài kết `digital-clouds` (Mixkit) vào đầu s8, SFX theo mốc lời.
   Quanh "tử vong" (s7 ở 53,0 giây; s8 ở 58,9 giây), cách 2 giây: chỉ thump nhẹ hoặc im; SFX vui chỉ từ "đã có vắc xin" trở đi. */
import {Mix, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'Đó') - 0.3, src: 'riser-soft-01'},
  {t: 2.1, src: 'tick-soft-01'},
  {t: W(2, 'mũi') - 0.1, src: 'pop-01'},
  {t: W(2, 'Khoảng') - 0.1, src: 'tick-soft-01'},
  {t: W(2, 'Nó') - 0.05, src: 'tick-soft-01'},
  {t: W(3, 'máu') - 0.1, src: 'pop-03'},
  {t: W(3, 'màng'), src: 'pop-01'},
  {t: W(3, 'chỉ') - 0.1, src: 'thump-soft-01'},
  {t: W(4, 'sốt') - 0.2, src: 'click-01'},
  {t: W(4, 'cứng'), src: 'click-01'},
  {t: W(4, 'Tay') - 0.3, src: 'tick-soft-01'},
  {t: W(4, 'ban') - 0.05, src: 'tick-soft-01'},
  {t: W(5, 'Vết') - 0.1, src: 'window-open-01'},
  {t: W(5, 'Da') - 0.3, src: 'pop-03'},
  {t: W(5, 'lòng'), src: 'pop-01'},
  {t: W(6, 'Ban') - 0.1, src: 'tick-soft-01'},
  {t: W(6, 'bỏ'), src: 'tick-soft-01'},
  {t: W(6, 'mềm'), src: 'tick-soft-01'},
  {t: W(6, 'thóp'), src: 'tick-soft-01'},
  {t: W(7, 'Dù') - 0.1, src: 'thump-soft-01'},
  {t: C(8) + 0.05, src: 'harp-sweep-01'},
  {t: W(8, 'đã') - 0.05, src: 'chime-soft-01'},
  {t: W(8, 'Ở') - 0.05, src: 'pop-01'},
  {t: W(8, 'mỗi') - 0.05, src: 'tick-core-01'},
  {t: W(9, 'Hỏi') - 0.05, src: 'tick-core-01'},
  {t: S(10), src: 'tick-soft-01'},
  {t: W(11, 'sốt') - 0.1, src: 'tick-core-01'},
  {t: W(11, 'đi') - 0.1, src: 'window-open-01'},
  {t: E(11) - 0.35, src: 'swell-heaven-01'},
];

export const AmThanh = () => <Mix tl={tl} sfx={sfx()} music="hazy-after-hours" musicEnd="digital-clouds" musicEndAt={C(8)} />;
