/* Âm thanh của V062: giọng từng cảnh, nhạc `sci-fi-game` (Mixkit, không ghi công) rồi `digital-clouds` (Mixkit) từ s9, SFX theo mốc lời.
   Mixkit chỉ có ở public/audio-local (git bỏ qua). Chủ đề mù và tử vong: quanh chữ "tử vong" (s1) và từ s5 đến s7 chỉ dùng thump/tick nhẹ hoặc im,
   không riser, không pop vui; nhạc hạ 2,5 dB ở s5 và s6. */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'Tết'), src: 'pop-01'},
  {t: W(2, 'ethanol'), src: 'pop-01'},
  {t: W(2, 'methanol'), src: 'hard-pop-01'},
  {t: W(2, 'cồn'), src: 'light-sweep-01'},
  {t: W(2, 'nước'), src: 'pop-03'},
  {t: W(2, 'Nó'), src: 'pop-01'},
  {t: W(2, 'Rượu', 1), src: 'light-sweep-01'},
  {t: W(3, 'gan,'), src: 'pop-01'},
  {t: W(3, 'formaldehyde'), src: 'pop-03'},
  {t: W(3, 'axit'), src: 'pop-01'},
  {t: W(3, 'Chính'), src: 'light-sweep-01'},
  {t: W(3, 'dây'), src: 'pop-01'},
  {t: W(4, 'im'), src: 'tick-core-01'},
  {t: W(4, 'Lúc'), src: 'pop-01'},
  {t: W(5, 'nhìn'), src: 'thump-soft-01'},
  {t: W(5, 'Chỉ'), src: 'tick-soft-01'},
  {t: W(6, 'đến'), src: 'window-open-01'},
  {t: W(6, 'Nói'), src: 'tick-soft-01'},
  {t: W(7, 'Đừng'), src: 'window-open-01'},
  {t: W(7, 'thuốc'), src: 'chime-soft-01'},
  {t: W(8, 'chọn'), src: 'light-sweep-01'},
  {t: W(8, 'Dè'), src: 'tick-core-01'},
  {t: S(9), src: 'harp-sweep-01'},
  {t: E(9) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => (
  <MixChuong
    tl={tl}
    sfx={sfx()}
    tracks={[
      {music: 'sci-fi-game', from: 0, to: 0},
      {music: 'digital-clouds', from: S(9) - 0.3, to: 0},
    ]}
    dips={[{from: S(5), to: E(6), db: -2.5}]}
  />
);
void C;
