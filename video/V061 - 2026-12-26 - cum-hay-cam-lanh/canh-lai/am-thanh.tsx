/* Âm thanh của V061: giọng từng cảnh, nhạc chính `serenade-guitar` (CC0), bài kết `lifewave-2k` (CC0) vào đầu s9, SFX theo mốc lời.
   Vùng nghiêm s4–s6 (biến chứng, nhóm nguy cơ, dấu hiệu nặng): chỉ thump/tick nhẹ, không SFX vui; SFX vui (harp, chime) chỉ ở phần việc nên làm (s8) và đóng. */
import {Mix, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: 2.1, src: 'tick-soft-01'},
  {t: W(1, 'Hai') - 0.05, src: 'pop-01'},
  {t: W(2, 'Cảm') - 0.05, src: 'pop-03'},
  {t: W(2, 'Cúm') - 0.1, src: 'window-open-01'},
  {t: W(3, 'đau'), src: 'snap-fit-01'},
  {t: S(3) + 0.05, src: 'tick-soft-01'},
  {t: W(4, 'Cúm') - 0.1, src: 'thump-soft-01'},
  {t: W(4, 'viêm'), src: 'tick-soft-01'},
  {t: W(5, 'người'), src: 'tick-soft-01'},
  {t: W(5, 'trẻ'), src: 'tick-soft-01'},
  {t: W(5, 'phụ'), src: 'tick-soft-01'},
  {t: W(5, 'người', 1), src: 'tick-soft-01'},
  {t: W(5, 'suy'), src: 'tick-soft-01'},
  {t: S(6) - 0.05, src: 'thump-soft-01'},
  {t: W(6, 'tức'), src: 'tick-soft-01'},
  {t: W(6, 'lú'), src: 'tick-soft-01'},
  {t: W(7, 'kháng') - 0.05, src: 'hard-pop-01'},
  {t: W(7, 'kháng', 1) - 0.3, src: 'pop-01'},
  {t: W(7, 'hiệu') - 0.05, src: 'tick-core-01'},
  {t: W(7, 'hai'), src: 'tick-core-01'},
  {t: S(8) - 0.05, src: 'harp-sweep-01'},
  {t: W(8, 'nghỉ'), src: 'tick-soft-01'},
  {t: W(8, 'uống'), src: 'tick-core-01'},
  {t: W(8, 'hạ'), src: 'tick-soft-01'},
  {t: W(9, 'tiêm') - 0.1, src: 'pop-03'},
  {t: W(9, 'bốn') - 0.2, src: 'light-sweep-01'},
  {t: W(10, 'Cục'), src: 'pop-01'},
  {t: W(10, 'dịp') - 0.05, src: 'pop-03'},
  {t: W(11, 'che'), src: 'pop-01'},
  {t: W(11, 'rửa'), src: 'pop-03'},
  {t: W(11, 'đeo'), src: 'pop-01'},
  {t: W(11, 'đừng'), src: 'pop-03'},
  {t: W(12, 'nghĩ') - 0.05, src: 'chime-soft-01'},
  {t: E(12) - 0.35, src: 'swell-heaven-01'},
];

export const AmThanh = () => <Mix tl={tl} sfx={sfx()} music="serenade-guitar" musicEnd="lifewave-2k" musicEndAt={C(9)} />;
