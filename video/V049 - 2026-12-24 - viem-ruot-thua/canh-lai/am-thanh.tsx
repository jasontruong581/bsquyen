/* Âm thanh của V049: giọng từng cảnh, nhạc chính `sirens-in-darkness` (CC0, không ghi công), bài kết `evening` (Kevin MacLeod, CC BY 4.0, ghi công ở caption)
   vào từ câu "Tin tốt". Đoạn nghiêm (s8 "vỡ", s9 cấp cứu): nhạc hạ; trong 47,1–51,1 giây không SFX vui; chime nhẹ mở "Tin tốt". */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'Cơn') - 0.1, src: 'riser-soft-01'},
  {t: W(1, 'quanh'), src: 'pop-01'},
  {t: W(1, 'bụng dưới'), src: 'light-sweep-01'},
  {t: W(2, 'Ruột thừa'), src: 'pop-01'},
  {t: W(2, 'ruột già'), src: 'pop-03'},
  {t: S(3) + 0.15, src: 'thump-soft-01'},
  {t: W(3, 'cục'), src: 'snap-fit-01'},
  {t: S(4) + 0.15, src: 'thump-soft-01'},
  {t: W(4, 'Vi'), src: 'click-01'},
  {t: W(4, 'áp'), src: 'tick-soft-01'},
  {t: W(5, 'Thần'), src: 'pop-03'},
  {t: W(5, 'quanh') - 0.2, src: 'pop-01'},
  {t: S(6) + 0.15, src: 'thump-soft-01'},
  {t: W(6, 'Giờ') - 0.15, src: 'light-sweep-01'},
  {t: W(6, 'bụng dưới'), src: 'pop-01'},
  {t: W(7, 'buồn'), src: 'pop-01'},
  {t: W(7, 'chán'), src: 'pop-03'},
  {t: W(7, 'sốt'), src: 'click-01'},
  {t: W(8, 'Tin') + 0.05, src: 'chime-soft-01'},
  {t: W(8, 'khám'), src: 'pop-01'},
  {t: S(9), src: 'harp-sweep-01'},
  {t: W(9, 'đau bụng'), src: 'tick-core-01'},
  {t: W(9, 'kèm'), src: 'tick-soft-01'},
  {t: W(9, 'hãy'), src: 'tick-core-01'},
  {t: W(9, 'gọi') - 0.2, src: 'window-open-01'},
  {t: W(10, 'chườm'), src: 'hard-pop-01'},
  {t: W(10, 'tự'), src: 'hard-pop-01'},
  {t: W(10, 'nhuận'), src: 'hard-pop-01'},
  {t: W(11, 'phẫu'), src: 'pop-01'},
  {t: W(11, 'kèm'), src: 'pop-03'},
  {t: W(11, 'bác sĩ'), src: 'window-open-01'},
  {t: S(12), src: 'swell-heaven-01'},
  {t: W(12, 'Follow') - 0.1, src: 'pop-01'},
  {t: E(12) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => (
  <MixChuong
    tl={tl}
    sfx={sfx()}
    tracks={[
      {music: 'sirens-in-darkness', from: 0, to: 0},
      {music: 'evening', from: W(8, 'Tin') - 0.3, to: 0},
    ]}
    dips={[
      {from: W(8, 'Chậm') - 0.2, to: W(8, 'Tin') - 0.1, db: -4},
      {from: S(9), to: E(9) + 0.3, db: -2},
    ]}
  />
);
