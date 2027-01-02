/* Âm thanh của V045: giọng từng cảnh, nhạc theo chương (đổi bài 1,2 giây trước đầu chương, chéo dần 1,5 giây), SFX theo chữ.
   Nhạc: chương 0–1 `odyssey`, chương 2 `northern-glade` (cả hai CC BY, ghi công trong caption), các chương sau bài đã chọn từ trước.
   Vùng NGHIÊM: c2-6 (tử vong toàn cầu) và c6-4, c6-5 (cấp cứu): chỉ `thump-soft-01` hoặc im lặng, nhạc hạ 2,5 dB. */
import {MixChuong, type Dip, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';

const VAO = 1.2; // bài mới vào trước đầu chương bấy nhiêu giây

const TRACKS = [
  {music: 'odyssey', from: 0},
  {music: 'northern-glade', from: S('c2-1') - VAO},
  {music: 'down-the-river', from: S('c3-1') - VAO},
  {music: 'hazy-after-hours', from: S('c4-1') - VAO},
  {music: 'just-keep-walking', from: S('c5-1') - VAO},
  {music: 'sci-fi-game', from: S('c6-1') - VAO},
  {music: 'digital-clouds', from: S('c7-1') - VAO},
];
const TRACK_LIST = TRACKS.map((b, i) => ({...b, to: TRACKS[i + 1]?.from ?? tl.total}));

const DIPS: Dip[] = [
  {from: S('c2-6') - 2, to: E('c2-6') + 2, db: -2.5},
  {from: S('c6-4') - 1, to: E('c6-5') + 1, db: -2.5},
];

const sfx = (): Sfx[] => [
  {t: 0.05, src: 'swoosh-core-01'},
  {t: W('c0-3', 'Tên'), src: 'window-open-01'},
  {t: S('c0-4') - 0.1, src: 'riser-soft-01'},
  {t: W('c0-4', 'COPD'), src: 'pop-01'},
  {t: W('c0-4', 'vì'), src: 'hard-pop-01'},
  {t: W('c0-4', 'những'), src: 'window-open-01'},
  {t: W('c0-4', 'chẩn'), src: 'pop-01'},
  {t: W('c0-4', 'điều'), src: 'hard-pop-01'},
  {t: W('c0-4', 'khi'), src: 'window-open-01'},
  // chương 1
  {t: W('c1-1', 'quản') - 0.3, src: 'pop-01'},
  {t: W('c1-1', 'phế'), src: 'pop-01'},
  {t: W('c1-1', 'túi'), src: 'pop-01'},
  {t: W('c1-2', 'Túi') + 0.1, src: 'pop-01'},
  {t: W('c1-3', 'khí'), src: 'window-open-01'},
  {t: W('c1-3', 'viêm'), src: 'window-open-01'},
  {t: W('c1-4', 'thành'), src: 'glass-metal-01', v: 0.18},
  {t: W('c1-5', 'sưng'), src: 'pop-01'},
  {t: W('c1-5', 'đờm'), src: 'hard-pop-01'},
  {t: W('c1-5', 'lòng'), src: 'pop-01'},
  {t: E('c1-7') + 0.2, src: 'chime-soft-01'},
  // chương 2
  {t: S('c2-1'), src: 'swoosh-core-01'},
  {t: W('c2-1', 'ba'), src: 'tick-core-01'},
  {t: W('c2-1', 'trong'), src: 'tick-core-01'},
  {t: W('c2-1', 'bốn'), src: 'tick-core-01'},
  {t: W('c2-3', 'phần'), src: 'tick-soft-01'},
  {t: W('c2-3', 'nửa'), src: 'thump-soft-01'},
  {t: W('c2-4', 'khói', 1), src: 'pop-01'},
  {t: W('c2-5', 'di'), src: 'window-open-01'},
  {t: W('c2-5', 'Hen'), src: 'window-open-01'},
  {t: W('c2-5', 'tuổi'), src: 'window-open-01'},
  {t: W('c2-6', '3,4'), src: 'thump-soft-01'},
  {t: W('c2-7', '4,2%'), src: 'thump-soft-01'},
  // chương 3
  {t: S('c3-1'), src: 'swoosh-core-01'},
  {t: S('c3-2'), src: 'pop-01'},
  {t: W('c3-3', 'ho'), src: 'hard-pop-01'},
  {t: W('c3-4', 'thở'), src: 'pop-01'},
  {t: W('c3-4', 'hay'), src: 'pop-01'},
  {t: S('c3-5') + 0.2, src: 'window-open-01'},
  {t: W('c3-5', 'ho'), src: 'tick-core-01'},
  {t: W('c3-5', 'khó'), src: 'tick-core-01'},
  {t: W('c3-5', 'hay'), src: 'tick-core-01'},
  {t: E('c3-6'), src: 'chime-soft-01'},
  // chương 4
  {t: S('c4-1'), src: 'swoosh-core-01'},
  {t: W('c4-1', 'ống'), src: 'pop-01'},
  {t: W('c4-2', 'Theo') + 0.3, src: 'tick-soft-01'},
  {t: W('c4-3', 'tỉ'), src: 'window-open-01'},
  {t: W('c4-4', 'X-quang'), src: 'pop-01'},
  {t: W('c4-4', 'chụp'), src: 'pop-01'},
  {t: W('c4-4', 'Bác'), src: 'pop-01'},
  {t: W('c4-5', 'từ'), src: 'tick-core-01'},
  {t: W('c4-5', 'đã'), src: 'tick-core-01'},
  {t: W('c4-5', 'hay'), src: 'tick-core-01'},
  // chương 5
  {t: S('c5-1'), src: 'harp-sweep-01'},
  {t: W('c5-2', 'Việc'), src: 'pop-01'},
  {t: W('c5-3', 'mở'), src: 'pop-01'},
  {t: W('c5-3', 'nhờ'), src: 'pop-01'},
  {t: W('c5-4', 'tập'), src: 'snap-fit-01'},
  {t: W('c5-4', 'học'), src: 'snap-fit-01'},
  {t: W('c5-4', 'kỹ'), src: 'snap-fit-01'},
  {t: W('c5-5', 'cúm'), src: 'pop-01'},
  {t: W('c5-5', 'COVID'), src: 'pop-01'},
  {t: W('c5-5', 'phế'), src: 'pop-01'},
  {t: W('c5-6', 'tránh'), src: 'tick-soft-01'},
  {t: W('c5-6', 'Những'), src: 'tick-soft-01'},
  {t: W('c5-6', 'vận'), src: 'tick-soft-01'},
  {t: W('c5-6', 'ăn'), src: 'tick-soft-01'},
  {t: W('c5-7', 'không'), src: 'hard-pop-01'},
  // chương 6
  {t: S('c6-1'), src: 'swoosh-core-01'},
  {t: W('c6-2', 'nhiễm'), src: 'pop-01'},
  {t: W('c6-2', 'cảm'), src: 'pop-01'},
  {t: W('c6-2', 'hít'), src: 'pop-01'},
  {t: W('c6-2', 'không'), src: 'pop-01'},
  {t: W('c6-3', 'Hãy', 1), src: 'window-open-01'},
  {t: S('c6-4'), src: 'thump-soft-01'},
  {t: S('c6-5') + 0.3, src: 'hard-pop-01'},
  // chương 7
  {t: S('c7-1'), src: 'harp-sweep-01'},
  {t: W('c7-2', 'đo'), src: 'pop-01'},
  {t: W('c7-3', 'thuốc'), src: 'tick-core-01'},
  {t: W('c7-3', 'tránh'), src: 'tick-core-01'},
  {t: W('c7-3', 'tiêm'), src: 'tick-core-01'},
  {t: W('c7-4', 'nhờ'), src: 'chime-02', v: 0.18},
  {t: W('c7-5', 'chia'), src: 'sparkle-02', v: 0.18},
  {t: S('c7-6'), src: 'bell-low-01'},
];

export const AmThanh = () => <MixChuong tl={tl} sfx={sfx()} tracks={TRACK_LIST} dips={DIPS} />;
