/* Âm thanh của V065: giọng từng cảnh, nhạc `hazy-after-hours` (Mixkit, không ghi công) rồi `a-new-town` (CC0, không ghi công) từ s8, SFX theo mốc lời.
   Mixkit chỉ có ở public/audio-local (git bỏ qua). Chủ đề thiếu máu, không có chữ nặng nề: hiệu ứng nhẹ, thump đúng một lần ở con số chính của s4. */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'Vì') - 0.2, src: 'riser-soft-01'},
  {t: W(1, 'thiếu'), src: 'pop-01'},
  {t: W(1, 'đuối'), src: 'light-sweep-01'},
  {t: W(2, 'hồng'), src: 'pop-01'},
  {t: W(2, 'huyết'), src: 'pop-03'},
  {t: W(2, 'chở'), src: 'light-sweep-01'},
  {t: W(2, 'Sắt'), src: 'tick-core-01'},
  {t: W(3, 'Thiếu'), src: 'pop-01'},
  {t: W(3, 'ít'), src: 'pop-03'},
  {t: W(3, 'máu'), src: 'pop-01'},
  {t: W(3, 'mệt,'), src: 'tick-core-01'},
  {t: W(3, 'Nhẹ'), src: 'light-sweep-01'},
  {t: W(4, 'WHO'), src: 'hard-pop-01'},
  {t: W(4, '30%'), src: 'thump-soft-01'},
  {t: W(4, '37%'), src: 'tick-soft-01'},
  {t: W(4, '40%'), src: 'tick-soft-01'},
  {t: W(5, 'Phụ'), src: 'light-sweep-01'},
  {t: W(5, 'kinh'), src: 'pop-01'},
  {t: W(5, 'phụ', 1), src: 'pop-03'},
  {t: W(5, 'trẻ'), src: 'pop-01'},
  {t: W(5, 'mất'), src: 'pop-03'},
  {t: W(6, 'thịt'), src: 'pop-01'},
  {t: W(6, 'cá'), src: 'pop-03'},
  {t: W(6, 'trứng'), src: 'pop-01'},
  {t: W(6, 'rau'), src: 'pop-03'},
  {t: W(6, 'vitamin'), src: 'light-sweep-01'},
  {t: W(7, 'đừng'), src: 'window-open-01'},
  {t: W(7, 'Cần'), src: 'tick-core-01'},
  {t: W(7, 'Viên', 1), src: 'pop-01'},
  {t: W(8, 'tìm'), src: 'chime-soft-01'},
  {t: W(8, 'kinh'), src: 'pop-01'},
  {t: W(8, 'chảy'), src: 'pop-03'},
  {t: S(9), src: 'harp-sweep-01'},
  {t: E(9) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => (
  <MixChuong
    tl={tl}
    sfx={sfx()}
    tracks={[
      {music: 'hazy-after-hours', from: 0, to: 0},
      {music: 'a-new-town', from: S(8) - 0.3, to: 0},
    ]}
  />
);
