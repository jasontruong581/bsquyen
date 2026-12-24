/* Âm thanh của V055: giọng từng cảnh, nhạc chính `deep-blue-ambient-piano` (CC0, không ghi công), bài kết `morning` (Kevin MacLeod, CC BY 4.0, ghi công ở caption)
   vào từ câu "Tin tốt". Đoạn hậu quả (s9: đột quỵ, nhồi máu): nhạc hạ 3 dB, không SFX vui; chime nhẹ mở "Tin tốt" (s10). */
import {MixChuong, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W(1, 'Đôi') - 0.2, src: 'riser-soft-01'},
  {t: W(1, 'dừng') - 0.1, src: 'thump-soft-01'},
  {t: W(2, 'ngưng') - 0.1, src: 'window-open-01'},
  {t: W(2, 'đường'), src: 'pop-01'},
  {t: S(3) + 0.05, src: 'light-sweep-01'},
  {t: W(3, 'lưỡi'), src: 'pop-01'},
  {t: W(3, 'hẹp') - 0.2, src: 'hard-pop-01'},
  {t: W(4, 'không khí'), src: 'click-01'},
  {t: W(4, 'thiếu'), src: 'thump-soft-01'},
  {t: W(4, 'Giấc'), src: 'tick-soft-01'},
  {t: W(5, 'ngáy'), src: 'pop-03'},
  {t: W(5, 'ngừng'), src: 'thump-soft-01'},
  {t: W(5, 'hổn'), src: 'click-01'},
  {t: W(5, 'khịt'), src: 'tick-soft-01'},
  {t: W(6, 'buồn'), src: 'pop-01'},
  {t: W(6, 'mệt'), src: 'pop-03'},
  {t: W(6, 'khó'), src: 'click-01'},
  {t: W(6, 'đau'), src: 'pop-01'},
  {t: W(7, 'thừa'), src: 'pop-03'},
  {t: W(7, 'cổ'), src: 'pop-01'},
  {t: W(7, 'lớn'), src: 'click-01'},
  {t: W(7, 'uống'), src: 'pop-01'},
  {t: W(7, 'hút'), src: 'pop-03'},
  {t: W(7, 'hay'), src: 'click-01'},
  {t: W(8, 'hơn') - 0.1, src: 'thump-soft-01'},
  {t: S(10) + 0.05, src: 'chime-soft-01'},
  {t: W(10, 'chẩn'), src: 'pop-01'},
  {t: W(10, 'nghiên'), src: 'ping-01'},
  {t: W(10, 'đôi'), src: 'pop-03'},
  {t: W(11, 'bác'), src: 'window-open-01'},
  {t: W(11, 'Giữ'), src: 'pop-01'},
  {t: W(11, 'Đừng'), src: 'hard-pop-01'},
  {t: W(12, 'Ngáy'), src: 'tick-core-01'},
  {t: W(12, 'buồn ngủ ban'), src: 'tick-soft-01'},
  {t: W(12, 'Buồn ngủ khi'), src: 'tick-core-01'},
  {t: S(13), src: 'swell-heaven-01'},
  {t: W(13, 'Follow') - 0.1, src: 'pop-01'},
  {t: E(13) - 0.3, src: 'bell-low-01'},
];

export const AmThanh = () => (
  <MixChuong
    tl={tl}
    sfx={sfx()}
    tracks={[
      {music: 'deep-blue-ambient-piano', from: 0, to: 0},
      {music: 'morning', from: S(10) - 0.3, to: 0},
    ]}
    dips={[{from: S(9), to: E(9) + 0.2, db: -3}]}
  />
);
