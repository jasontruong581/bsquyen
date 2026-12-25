/* Âm thanh của V064: giọng từng cảnh, nhạc `vastness` (Mixkit, không ghi công) rồi `icy-realm` (CC0, không ghi công) từ s8, SFX theo mốc lời.
   Mixkit chỉ có ở public/audio-local (git bỏ qua). s6 (dấu hiệu nguy hiểm, cấp cứu): nhạc hạ 2,5 dB, chỉ window-open và thump nhẹ, không pop vui. */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'sợ'), src: 'pop-01'},
  {t: W(1, 'buồn'), src: 'pop-03'},
  {t: W(1, 'Đó') - 0.2, src: 'riser-soft-01'},
  {t: W(1, 'nửa'), src: 'light-sweep-01'},
  {t: W(1, 'migraine'), src: 'hard-pop-01'},
  {t: W(2, 'dây'), src: 'pop-01'},
  {t: W(2, 'mạch'), src: 'pop-03'},
  {t: W(2, 'Cơn'), src: 'light-sweep-01'},
  {t: W(3, 'buồn'), src: 'pop-01'},
  {t: W(3, 'sợ'), src: 'pop-03'},
  {t: W(3, 'tiếng'), src: 'pop-01'},
  {t: W(3, 'Một'), src: 'light-sweep-01'},
  {t: W(3, 'nên'), src: 'tick-core-01'},
  {t: W(4, 'aura'), src: 'hard-pop-01'},
  {t: W(4, 'dấu'), src: 'light-sweep-01'},
  {t: W(4, 'chớp'), src: 'pop-01'},
  {t: W(4, 'vệt'), src: 'pop-03'},
  {t: W(4, 'tê'), src: 'pop-01'},
  {t: W(4, 'nói'), src: 'pop-03'},
  {t: W(4, 'Thường'), src: 'tick-core-01'},
  {t: W(5, 'Yếu'), src: 'light-sweep-01'},
  {t: W(5, 'căng'), src: 'pop-01'},
  {t: W(5, 'mệt'), src: 'pop-03'},
  {t: W(5, 'bỏ'), src: 'pop-01'},
  {t: W(5, 'nhiều'), src: 'pop-03'},
  {t: W(5, 'kỳ'), src: 'pop-01'},
  {t: W(5, 'ít'), src: 'pop-03'},
  {t: W(5, 'Ghi'), src: 'tick-core-01'},
  {t: W(6, 'Đi'), src: 'window-open-01'},
  {t: W(6, 'đột'), src: 'thump-soft-01'},
  {t: W(7, 'Còn'), src: 'light-sweep-01'},
  {t: W(7, 'Y'), src: 'tick-soft-01'},
  {t: W(8, 'điều'), src: 'chime-soft-01'},
  {t: W(8, 'Cơn'), src: 'light-sweep-01'},
  {t: S(9), src: 'harp-sweep-01'},
  {t: E(9) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => (
  <MixChuong
    tl={tl}
    sfx={sfx()}
    tracks={[
      {music: 'vastness', from: 0, to: 0},
      {music: 'icy-realm', from: S(8) - 0.3, to: 0},
    ]}
    dips={[{from: S(6), to: E(6), db: -2.5}]}
  />
);
void C;
