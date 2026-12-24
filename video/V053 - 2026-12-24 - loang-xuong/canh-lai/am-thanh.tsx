/* Âm thanh của V053: giọng từng cảnh, nhạc chính `contemplation` (CC0, không ghi công), SFX theo mốc lời.
   Đoạn số liệu gãy xương (s7): nhạc hạ 3 dB, chỉ một tiếng thump nhẹ, không SFX vui. Tin tốt (s8) mở bằng chime nhẹ. */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'Thật') - 0.1, src: 'light-sweep-01'},
  {t: W(1, 'phá'), src: 'pop-01'},
  {t: W(1, 'xây'), src: 'pop-01'},
  {t: W(2, 'tổ'), src: 'pop-01'},
  {t: W(3, 'ba'), src: 'thump-soft-01'},
  {t: W(3, 'Sau'), src: 'tick-soft-01'},
  {t: W(4, 'Loãng'), src: 'window-open-01'},
  {t: W(4, 'Những') + 0.2, src: 'light-sweep-01'},
  {t: W(4, 'lỗ'), src: 'pop-03'},
  {t: W(5, 'không'), src: 'click-01'},
  {t: W(6, 'hông'), src: 'hard-pop-01'},
  {t: W(6, 'đốt'), src: 'click-01'},
  {t: W(6, 'cổ'), src: 'pop-01'},
  {t: W(7, 'ước') - 0.1, src: 'thump-soft-01'},
  {t: S(8), src: 'chime-soft-01'},
  {t: W(8, 'Ăn'), src: 'pop-03'},
  {t: W(8, 'Tập'), src: 'pop-01'},
  {t: W(8, 'Không'), src: 'click-01'},
  {t: W(9, 'lớn'), src: 'pop-01'},
  {t: W(9, 'phụ'), src: 'pop-03'},
  {t: W(9, 'gầy'), src: 'click-01'},
  {t: W(9, 'hút'), src: 'hard-pop-01'},
  {t: W(9, 'uống'), src: 'pop-01'},
  {t: W(9, 'ít'), src: 'click-01'},
  {t: S(10), src: 'window-open-01'},
  {t: W(10, 'đo'), src: 'ping-01'},
  {t: W(11, 'Đau'), src: 'tick-core-01'},
  {t: W(11, 'lưng còng'), src: 'tick-soft-01'},
  {t: W(11, 'thấy'), src: 'tick-core-01'},
  {t: S(12), src: 'harp-sweep-01'},
  {t: W(12, 'Follow') - 0.1, src: 'pop-01'},
  {t: E(12) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => (
  <MixChuong
    tl={tl}
    sfx={sfx()}
    tracks={[{music: 'contemplation', from: 0, to: 0}]}
    dips={[
      {from: S(7), to: E(7), db: -3},
      {from: S(11), to: E(11), db: -2},
    ]}
  />
);
