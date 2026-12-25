/* Âm thanh của V060: giọng từng cảnh, nhạc chính `down-the-river` (Mixkit, chỉ cục bộ), bài kết `mountains` (Mixkit) vào đầu s8, SFX theo mốc lời.
   Vùng nghiêm s5 và s7 (dấu hiệu nặng, cấp cứu): chỉ thump/tick nhẹ, không SFX vui; SFX vui (harp, chime) chỉ ở phần việc nên làm (s8) và đóng. */
import {Mix, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: 2.1, src: 'tick-soft-01'},
  {t: W(1, 'Thủ') - 0.05, src: 'pop-01'},
  {t: W(2, 'cao') - 0.1, src: 'pop-01'},
  {t: W(2, 'mười'), src: 'tick-soft-01'},
  {t: W(2, 'Hầu') - 0.05, src: 'tick-soft-01'},
  {t: W(3, 'Đường'), src: 'pop-03'},
  {t: W(3, 'viêm', 1) - 0.1, src: 'snap-fit-01'},
  {t: W(3, 'bít') - 0.1, src: 'snap-fit-01'},
  {t: W(4, 'dưới'), src: 'pop-03'},
  {t: W(4, 'sinh'), src: 'click-01'},
  {t: W(4, 'tim'), src: 'pop-03'},
  {t: W(4, 'phổi'), src: 'click-01'},
  {t: W(5, 'Cần') - 0.1, src: 'window-open-01'},
  {t: W(5, 'thở'), src: 'tick-soft-01'},
  {t: W(5, 'lõm'), src: 'tick-soft-01'},
  {t: W(5, 'li'), src: 'tick-soft-01'},
  {t: W(6, 'dưới'), src: 'tick-core-01'},
  {t: W(6, 'hai', 1), src: 'tick-core-01'},
  {t: W(6, 'một', 2), src: 'tick-core-01'},
  {t: W(7, 'Tím') - 0.1, src: 'thump-soft-01'},
  {t: W(7, 'ngừng'), src: 'tick-soft-01'},
  {t: W(7, 'rên'), src: 'tick-soft-01'},
  {t: S(8) - 0.05, src: 'harp-sweep-01'},
  {t: W(8, 'cho'), src: 'tick-soft-01'},
  {t: W(8, 'nhỏ'), src: 'tick-core-01'},
  {t: W(8, 'dùng'), src: 'tick-soft-01'},
  {t: W(9, 'kháng') - 0.05, src: 'hard-pop-01'},
  {t: W(9, 'bệnh') - 0.3, src: 'light-sweep-01'},
  {t: W(10, 'rửa'), src: 'pop-01'},
  {t: W(10, 'lau'), src: 'pop-03'},
  {t: W(10, 'tránh'), src: 'pop-01'},
  {t: W(11, 'đi') - 0.05, src: 'chime-soft-01'},
  {t: E(11) - 0.35, src: 'swell-heaven-01'},
];

export const AmThanh = () => <Mix tl={tl} sfx={sfx()} music="down-the-river" musicEnd="mountains" musicEndAt={C(8)} />;
