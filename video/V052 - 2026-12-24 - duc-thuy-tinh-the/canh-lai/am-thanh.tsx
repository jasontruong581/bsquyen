/* Âm thanh của V052: giọng từng cảnh, nhạc chính `budding-of-consciousness` (CC0), bài kết `airship-serenity` (CC BY 4.0, ghi công trong post.json), SFX theo mốc lời.
   Đoạn nghiêm vừa đủ (s11, đi khám mắt): nhạc hạ 2 dB, không SFX vui. */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'Và') - 0.2, src: 'riser-soft-01'},
  {t: W(1, 'đục'), src: 'pop-01'},
  {t: W(2, 'thể thủy'), src: 'pop-01'},
  {t: W(2, 'con ngươi'), src: 'hard-pop-01'},
  {t: W(2, 'hội tụ') - 0.1, src: 'light-sweep-01'},
  {t: W(3, 'protein'), src: 'window-open-01'},
  {t: W(4, 'vùng'), src: 'light-sweep-01'},
  {t: W(4, 'Đó'), src: 'thump-soft-01'},
  {t: W(5, 'nhòe'), src: 'pop-01'},
  {t: W(5, 'màu'), src: 'pop-01'},
  {t: W(5, 'chói'), src: 'pop-01'},
  {t: W(5, 'quầng'), src: 'pop-01'},
  {t: W(6, 'tiến'), src: 'tick-soft-01'},
  {t: W(7, 'tuổi'), src: 'pop-03'},
  {t: W(7, 'tiểu'), src: 'click-01'},
  {t: W(7, 'hút'), src: 'hard-pop-01'},
  {t: W(7, 'phơi'), src: 'pop-01'},
  {t: W(8, 'đa'), src: 'thump-soft-01'},
  {t: W(9, 'phẫu'), src: 'pop-01'},
  {t: W(9, 'thấu'), src: 'pop-03'},
  {t: W(9, 'Nhưng') + 0.2, src: 'chime-soft-01'},
  {t: W(10, 'đội'), src: 'pop-01'},
  {t: W(10, 'đeo'), src: 'pop-01'},
  {t: W(10, 'Nói'), src: 'click-01'},
  {t: W(10, 'sáu'), src: 'tick-core-01'},
  {t: E(10) - 0.2, src: 'harp-sweep-01'},
  {t: W(11, 'Nhìn'), src: 'tick-core-01'},
  {t: W(11, 'chói'), src: 'tick-soft-01'},
  {t: W(11, 'quầng'), src: 'tick-core-01'},
  {t: W(12, 'Follow') - 0.1, src: 'pop-01'},
  {t: E(12) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => (
  <MixChuong
    tl={tl}
    sfx={sfx()}
    tracks={[
      {music: 'budding-of-consciousness', from: 0, to: 0},
      {music: 'airship-serenity', from: E(9) - 0.2, to: 0},
    ]}
    dips={[{from: S(11), to: E(11), db: -2}]}
  />
);
