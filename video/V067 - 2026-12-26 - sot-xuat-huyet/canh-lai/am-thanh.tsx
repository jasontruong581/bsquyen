/* Âm thanh của V067: giọng từng cảnh, nhạc theo chương (đổi bài 1,2 giây trước đầu chương, chéo dần 1,5 giây), SFX theo chữ.
   Nhạc: toàn bộ CC0 có tệp trong repo, không ghi công. Chương 0–1 `lifewave-2k` (bài chính), 2 `vaporware`, 3 `sirens-in-darkness`, 4 `serenade-guitar`,
   5 `contemplation` (rất lặng, đoạn vào viện), 6 `synthwave-421k`, 7 `another-august`.
   Vùng NGHIÊM (số tử vong, huyết tương thoát ra, cấp cứu): c0-1, c1-6 đến c1-7, c2-4, c3-4, c3-6, c5-4: không SFX (đệm 2 giây hai phía; riêng thẻ cấp cứu
   c3-4 còn một tiếng `bell-low-01`, `thump-soft-01` cho số liệu), nhạc hạ ở các đoạn đó. SFX chỉ loại nhẹ, không dùng pop-01, hard-pop-01. */
import {MixChuong, type Dip, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';
import {tKet} from './canh-5-7';

const VAO = 1.2; // bài mới vào trước đầu chương bấy nhiêu giây

const TRACKS = [
  {music: 'lifewave-2k', from: 0},
  {music: 'vaporware', from: S('c2-1') - VAO},
  {music: 'sirens-in-darkness', from: S('c3-1') - VAO},
  {music: 'serenade-guitar', from: S('c4-1') - VAO},
  {music: 'contemplation', from: S('c5-1') - VAO},
  {music: 'synthwave-421k', from: S('c6-1') - VAO},
  {music: 'another-august', from: S('c7-1') - VAO},
];
const TRACK_LIST = TRACKS.map((b, i) => ({...b, to: TRACKS[i + 1]?.from ?? tl.total}));

const DIPS: Dip[] = [
  {from: S('c0-1'), to: E('c0-1'), db: -2},
  {from: S('c1-6') - 1, to: E('c1-7') + 1, db: -2.5},
  {from: S('c2-4') - 1, to: E('c2-4') + 1, db: -2.5},
  {from: S('c3-4') - 1, to: E('c3-4') + 1, db: -2},
  {from: S('c3-6') - 1, to: E('c3-6') + 1, db: -2},
  {from: S('c5-4') - 1, to: E('c5-4') + 1, db: -2.5},
];

const NGHIEM: [number, number][] = [
  [S('c0-1') - 2, E('c0-1') + 2],
  [S('c1-6') - 2, E('c1-7') + 2],
  [S('c2-4') - 2, E('c2-4') + 2],
  [S('c3-4') - 2, E('c3-4') + 2],
  [S('c3-6') - 2, E('c3-6') + 2],
  [S('c5-4') - 2, E('c5-4') + 2],
];
/** Trong vùng NGHIÊM chỉ còn `thump-soft-01` và `bell-low-01`, các SFX khác bị bỏ */
const locNghiem = (list: Sfx[]) => list.filter((x) => x.src === 'thump-soft-01' || x.src === 'bell-low-01' || !NGHIEM.some(([a, b]) => x.t > a && x.t < b));

const sfx = (): Sfx[] =>
  locNghiem([
    // chương 0
    {t: W('c0-2', 'là'), src: 'tick-soft-01'},
    {t: W('c0-2', 'mỗi'), src: 'tick-soft-01'},
    {t: W('c0-2', 'dấu'), src: 'tick-soft-01'},
    {t: W('c0-2', 'vì'), src: 'tick-soft-01'},
    {t: W('c0-2', 'khi'), src: 'tick-soft-01'},
    {t: S('c0-3') + 0.4, src: 'window-open-01'},
    // chương 1
    {t: S('c1-1') + 0.4, src: 'window-open-01'},
    {t: W('c1-2', 'một người'), src: 'tick-soft-01'},
    {t: W('c1-2', 'đốt'), src: 'tick-soft-01'},
    {t: W('c1-3', 'chum'), src: 'tick-soft-01'},
    {t: W('c1-3', 'lọ'), src: 'tick-soft-01'},
    {t: W('c1-3', 'lốp'), src: 'tick-soft-01'},
    {t: W('c1-3', 'chén'), src: 'tick-soft-01'},
    {t: W('c1-4', 'bốn'), src: 'tick-soft-01'},
    {t: W('c1-4', 'bốn') + 0.3, src: 'tick-soft-01'},
    {t: W('c1-4', 'bốn') + 0.6, src: 'tick-soft-01'},
    {t: W('c1-4', 'bốn') + 0.9, src: 'tick-soft-01'},
    {t: W('c1-5', 'với'), src: 'thump-soft-01'},
    // chương 2
    {t: S('c2-1') + 0.3, src: 'window-open-01'},
    {t: W('c2-1', 'sốt'), src: 'tick-soft-01'},
    {t: W('c2-1', 'nguy'), src: 'tick-soft-01'},
    {t: W('c2-1', 'hồi'), src: 'tick-soft-01'},
    {t: W('c2-2', 'sốt', 1), src: 'tick-soft-01', v: 0.2},
    {t: W('c2-2', 'đau'), src: 'tick-soft-01', v: 0.2},
    {t: W('c2-2', 'đau', 1), src: 'tick-soft-01', v: 0.2},
    {t: W('c2-2', 'đau', 2), src: 'tick-soft-01', v: 0.2},
    {t: W('c2-2', 'nổi'), src: 'tick-soft-01', v: 0.2},
    {t: S('c2-3') + 0.4, src: 'window-open-01'},
    {t: W('c2-5', 'nhận biết'), src: 'tick-soft-01'},
    {t: E('c2-6') - 1.2, src: 'chime-soft-01'},
    // chương 3
    {t: S('c3-1') + 0.3, src: 'window-open-01'},
    {t: W('c3-2', 'đau'), src: 'tick-soft-01'},
    {t: W('c3-2', 'nôn'), src: 'tick-soft-01'},
    {t: W('c3-2', 'không'), src: 'tick-soft-01'},
    {t: W('c3-3', 'chảy'), src: 'tick-soft-01', v: 0.2},
    {t: W('c3-3', 'chân'), src: 'tick-soft-01', v: 0.2},
    {t: W('c3-3', 'nôn'), src: 'tick-soft-01', v: 0.2},
    {t: W('c3-3', 'đi'), src: 'tick-soft-01', v: 0.2},
    {t: W('c3-3', 'người'), src: 'tick-soft-01', v: 0.2},
    {t: W('c3-3', 'bứt'), src: 'tick-soft-01', v: 0.2},
    {t: W('c3-4', 'tay'), src: 'bell-low-01'},
    {t: W('c3-5', 'hãy'), src: 'window-open-01', v: 0.2},
    // chương 4
    {t: S('c4-1') + 0.3, src: 'window-open-01', v: 0.2},
    {t: W('c4-1', 'giảm'), src: 'tick-soft-01'},
    {t: W('c4-1', 'bù'), src: 'tick-soft-01'},
    {t: W('c4-1', 'theo', 1), src: 'tick-soft-01'},
    {t: W('c4-2', 'paracetamol'), src: 'tick-core-01'},
    {t: W('c4-3', 'trẻ'), src: 'bell-low-01', v: 0.2},
    {t: W('c4-4', 'một số'), src: 'tick-soft-01'},
    {t: W('c4-4', 'hãy'), src: 'tick-soft-01'},
    {t: W('c4-4', 'đừng'), src: 'tick-soft-01'},
    {t: W('c4-5', 'nước lọc'), src: 'tick-core-01'},
    {t: W('c4-5', 'nước oresol'), src: 'tick-core-01'},
    {t: W('c4-5', 'nước trái'), src: 'tick-core-01'},
    {t: W('c4-6', 'nghỉ'), src: 'tick-core-01'},
    {t: W('c4-6', 'nằm'), src: 'tick-core-01'},
    {t: W('c4-6', 'đánh'), src: 'tick-core-01'},
    {t: W('c4-6', 'đừng'), src: 'tick-core-01'},
    // chương 5
    {t: S('c5-1') + 0.3, src: 'window-open-01'},
    {t: W('c5-1', 'phụ'), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-1', 'trẻ'), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-1', 'người cao'), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-1', 'tiểu'), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-1', 'bệnh thận'), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-2', 'từ'), src: 'thump-soft-01'},
    {t: W('c5-3', 'mạch'), src: 'tick-soft-01'},
    {t: W('c5-3', 'huyết'), src: 'tick-soft-01'},
    {t: W('c5-3', 'lượng', 1), src: 'tick-soft-01'},
    {t: W('c5-3', 'xét'), src: 'tick-soft-01'},
    {t: W('c5-5', 'nhập'), src: 'chime-soft-01'},
    // chương 6
    {t: S('c6-1') + 0.3, src: 'window-open-01'},
    {t: W('c6-2', 'đậy'), src: 'tick-core-01'},
    {t: W('c6-2', 'lật'), src: 'tick-core-01'},
    {t: W('c6-2', 'thau'), src: 'tick-core-01'},
    {t: W('c6-2', 'thay'), src: 'tick-core-01'},
    {t: W('c6-2', 'đổ'), src: 'tick-core-01'},
    {t: W('c6-3', 'nằm'), src: 'tick-soft-01'},
    {t: W('c6-3', 'mặc'), src: 'tick-soft-01'},
    {t: W('c6-3', 'dùng'), src: 'tick-soft-01'},
    {t: W('c6-3', 'lắp'), src: 'tick-soft-01'},
    {t: S('c6-4') + 0.3, src: 'window-open-01'},
    {t: W('c6-4', 'đã'), src: 'tick-soft-01'},
    {t: W('c6-4', 'dành'), src: 'tick-soft-01'},
    {t: W('c6-4', 'tiêm'), src: 'tick-soft-01'},
    {t: W('c6-5', 'bộ'), src: 'tick-soft-01'},
    {t: W('c6-5', 'việc'), src: 'tick-soft-01'},
    {t: W('c6-6', 'vắc'), src: 'tick-core-01'},
    // chương 7
    {t: S('c7-1'), src: 'harp-sweep-01'},
    {t: W('c7-2', 'uống'), src: 'tick-core-01'},
    {t: W('c7-2', 'chỉ'), src: 'tick-core-01'},
    {t: W('c7-2', 'biết'), src: 'tick-core-01'},
    {t: W('c7-2', 'và mỗi'), src: 'tick-core-01'},
    {t: tKet() + 0.1, src: 'chime-soft-01'},
    {t: tKet() + 0.3, src: 'swell-heaven-01', v: 0.25},
  ]);

export const AmThanh = () => <MixChuong tl={tl} sfx={sfx()} tracks={TRACK_LIST} dips={DIPS} />;
