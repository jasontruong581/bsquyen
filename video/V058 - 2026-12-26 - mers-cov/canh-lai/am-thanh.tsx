/* Âm thanh của V058: giọng từng cảnh, nhạc chính `vastness` (Mixkit, chỉ cục bộ), bài kết `just-keep-walking` (Mixkit) vào đầu s8, SFX theo mốc lời.
   Quanh "tử vong" (s2 ở 11,2 giây; s6 ở 42,3 giây), cách 2 giây: chỉ thump nhẹ hoặc im, không SFX vui. */
import {Mix, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: 2.1, src: 'tick-soft-01'},
  {t: W(2, 'Tân'), src: 'tick-soft-01'},
  {t: W(2, 'Việt') - 0.15, src: 'thump-soft-01'},
  {t: W(3, 'lạc'), src: 'pop-01'},
  {t: W(3, 'năm'), src: 'tick-soft-01'},
  {t: W(4, 'hạn') - 0.2, src: 'tick-soft-01'},
  {t: W(4, 'Chưa') - 0.05, src: 'tick-core-01'},
  {t: W(5, 'sốt'), src: 'pop-03'},
  {t: W(5, 'ho'), src: 'click-01'},
  {t: W(5, 'khó'), src: 'pop-03'},
  {t: W(5, 'Thường'), src: 'tick-soft-01'},
  {t: W(6, 'nặng') - 0.1, src: 'thump-soft-01'},
  {t: W(7, 'Bình') - 0.1, src: 'light-sweep-01'},
  {t: W(7, 'cửa') - 0.2, src: 'pop-01'},
  {t: S(8) - 0.05, src: 'window-open-01'},
  {t: C(8) + 0.1, src: 'harp-sweep-01'},
  {t: W(8, 'Nên') - 0.05, src: 'tick-core-01'},
  {t: W(9, 'rửa'), src: 'pop-01'},
  {t: W(9, 'đeo') - 0.3, src: 'pop-03'},
  {t: W(9, 'không') - 0.05, src: 'hard-pop-01'},
  {t: W(10, 'Theo') - 0.1, src: 'tick-soft-01'},
  {t: W(10, 'đeo'), src: 'tick-core-01'},
  {t: W(10, 'gọi'), src: 'tick-soft-01'},
  {t: W(10, 'khai'), src: 'tick-core-01'},
  {t: W(11, 'Không') - 0.1, src: 'window-open-01'},
  {t: E(11) - 0.35, src: 'swell-heaven-01'},
];

export const AmThanh = () => <Mix tl={tl} sfx={sfx()} music="vastness" musicEnd="just-keep-walking" musicEndAt={C(8)} />;
