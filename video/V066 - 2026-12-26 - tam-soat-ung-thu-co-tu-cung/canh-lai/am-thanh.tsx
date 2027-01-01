/* Âm thanh của V066: giọng từng cảnh, nhạc `handel-la-paix` (CC0, không ghi công) cả video, hạ nhẹ 1,5 dB cho giọng trấn an.
   Đề tài ung thư: SFX tối giản. Không hiệu ứng vui trong 2 giây quanh chữ "ung thư" / "tiền ung thư" (s1, s2 đầu, s3 giữa, s7); tin tốt ở s7 dùng chime nhẹ ở "bác sĩ sẽ theo dõi". */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(2, 'HPV'), src: 'tick-core-01'},
  {t: W(2, 'lây'), src: 'light-sweep-01'},
  {t: W(2, 'Nhưng'), src: 'light-sweep-01'},
  {t: W(3, 'cơ'), src: 'light-sweep-01'},
  {t: W(4, 'Pap,'), src: 'pop-01'},
  {t: W(4, 'HPV'), src: 'pop-03'},
  {t: W(4, 'Cả'), src: 'tick-core-01'},
  {t: W(5, 'HIV'), src: 'light-sweep-01'},
  {t: W(5, '21', 1), src: 'tick-soft-01'},
  {t: W(5, '25'), src: 'tick-soft-01'},
  {t: W(5, 'Bác'), src: 'tick-core-01'},
  {t: S(6), src: 'window-open-01'},
  {t: W(6, 'người'), src: 'light-sweep-01'},
  {t: W(7, 'và'), src: 'chime-soft-01'},
  {t: W(8, 'ra'), src: 'tick-core-01'},
  {t: W(8, 'hãy'), src: 'tick-core-01'},
  {t: S(9), src: 'harp-sweep-01'},
  {t: E(9) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => (
  <MixChuong
    tl={tl}
    sfx={sfx()}
    tracks={[{music: 'handel-la-paix', from: 0, to: 0}]}
    dips={[{from: 0, to: E(9), db: -1.5}]}
  />
);
