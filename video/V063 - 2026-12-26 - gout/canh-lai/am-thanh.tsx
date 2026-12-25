/* Âm thanh của V063: giọng từng cảnh, nhạc `pop-06` (Mixkit, không ghi công) rồi `just-keep-walking` (Mixkit) từ s8, SFX theo mốc lời.
   Mixkit chỉ có ở public/audio-local (git bỏ qua). s6 (nhiễm trùng khớp, đi khám): nhạc hạ 2,5 dB, chỉ window-open nhẹ, không pop vui. */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'ngón'), src: 'pop-01'},
  {t: W(1, 'gout'), src: 'hard-pop-01'},
  {t: W(1, 'Cùng') - 0.2, src: 'riser-soft-01'},
  {t: W(2, 'axit'), src: 'pop-01'},
  {t: W(2, 'kết'), src: 'pop-03'},
  {t: W(2, 'urat'), src: 'hard-pop-01'},
  {t: W(2, 'lắng'), src: 'light-sweep-01'},
  {t: W(3, 'Hệ'), src: 'pop-01'},
  {t: W(3, 'lao'), src: 'hard-pop-01'},
  {t: W(3, 'viêm'), src: 'light-sweep-01'},
  {t: W(3, 'nóng'), src: 'pop-01'},
  {t: W(3, 'đỏ'), src: 'pop-03'},
  {t: W(3, 'sưng'), src: 'pop-01'},
  {t: W(3, 'đau'), src: 'pop-03'},
  {t: W(4, 'bia'), src: 'pop-01'},
  {t: W(4, 'nội'), src: 'pop-03'},
  {t: W(4, 'hải'), src: 'pop-01'},
  {t: W(4, 'nước'), src: 'pop-03'},
  {t: W(4, 'Mùa'), src: 'light-sweep-01'},
  {t: W(5, 'gia'), src: 'pop-01'},
  {t: W(5, 'nam'), src: 'pop-03'},
  {t: W(5, 'thừa'), src: 'pop-01'},
  {t: W(5, 'bệnh', 1), src: 'pop-03'},
  {t: W(5, 'thuốc'), src: 'pop-01'},
  {t: E(5) - 0.1, src: 'tick-core-01'},
  {t: W(6, 'đi'), src: 'window-open-01'},
  {t: W(7, 'Tin'), src: 'chime-soft-01'},
  {t: W(7, 'Cơn'), src: 'light-sweep-01'},
  {t: W(7, 'Để'), src: 'pop-01'},
  {t: W(7, 'Thuốc', 2), src: 'tick-soft-01'},
  {t: W(8, 'Mỗi'), src: 'light-sweep-01'},
  {t: W(8, 'bớt'), src: 'pop-01'},
  {t: W(8, 'giữ'), src: 'pop-03'},
  {t: S(9), src: 'harp-sweep-01'},
  {t: E(9) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => (
  <MixChuong
    tl={tl}
    sfx={sfx()}
    tracks={[
      {music: 'pop-06', from: 0, to: 0},
      {music: 'just-keep-walking', from: S(8) - 0.3, to: 0},
    ]}
    dips={[{from: S(6), to: E(6), db: -2.5}]}
  />
);
void C;
