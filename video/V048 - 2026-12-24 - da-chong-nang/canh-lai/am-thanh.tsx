/* Âm thanh của V048: giọng từng cảnh, nhạc chính `synthwave-421k` (CC0), bài kết `numinous-shine` (CC BY 4.0, ghi công trong post.json), SFX theo mốc lời.
   Đoạn nghiêm (s6, "ung thư da" ở 43,0 giây): nhạc hạ 3 dB, không SFX vui trong 2 giây quanh chữ "ung thư", chỉ một tiếng thump nhẹ trước đó. */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'Bằng'), src: 'pop-01'},
  {t: W(1, 'Và') - 0.2, src: 'riser-soft-01'},
  {t: W(2, 'biểu bì'), src: 'pop-01'},
  {t: W(2, 'lớp bì'), src: 'pop-01'},
  {t: W(2, 'lớp mỡ'), src: 'pop-01'},
  {t: W(3, 'UVB'), src: 'light-sweep-01'},
  {t: W(3, 'UVA'), src: 'light-sweep-01'},
  {t: W(4, 'tế bào'), src: 'pop-01'},
  {t: W(4, 'melanin'), src: 'snap-fit-01'},
  {t: W(5, 'tăng'), src: 'pop-01'},
  {t: W(5, 'rám', 1) - 0.1, src: 'thump-soft-01'},
  {t: W(6, 'DNA') - 0.1, src: 'thump-soft-01'},
  {t: S(7), src: 'chime-soft-01'},
  {t: W(7, 'Tránh'), src: 'pop-01'},
  {t: W(7, 'bóng'), src: 'pop-01'},
  {t: W(7, 'áo'), src: 'pop-01'},
  {t: W(7, 'mũ'), src: 'pop-01'},
  {t: W(7, 'kính'), src: 'pop-01'},
  {t: W(8, 'phổ'), src: 'pop-01'},
  {t: W(8, 'SPF'), src: 'pop-01'},
  {t: W(8, '97%'), src: 'thump-soft-01'},
  {t: W(8, 'phổ', 1), src: 'light-sweep-01'},
  {t: W(9, '30'), src: 'tick-core-01'},
  {t: W(9, '15'), src: 'tick-core-01'},
  {t: W(9, 'hai'), src: 'tick-core-01'},
  {t: E(9) - 0.2, src: 'chime-soft-01'},
  {t: W(10, 'Đừng'), src: 'pop-01'},
  {t: W(10, 'hãy'), src: 'pop-01'},
  {t: E(10) - 0.2, src: 'harp-sweep-01'},
  {t: E(11) - 1.6, src: 'swell-heaven-01'},
];

export const AmThanh = () => (
  <MixChuong
    tl={tl}
    sfx={sfx()}
    tracks={[
      {music: 'synthwave-421k', from: 0, to: 0},
      {music: 'numinous-shine', from: E(10) - 0.3, to: 0},
    ]}
    dips={[{from: S(6) + 1, to: E(6) + 0.3, db: -3}]}
  />
);
