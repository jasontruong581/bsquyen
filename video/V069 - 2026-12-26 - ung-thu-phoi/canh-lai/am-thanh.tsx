/* Âm thanh của V069 (nội dung nghiêm: SFX nhẹ, thưa): giọng từng cảnh, nhạc theo chương (đổi bài 1,2 giây trước đầu chương, chéo dần 1,5 giây), SFX theo chữ.
   Nhạc: toàn bộ CC0 có tệp trong repo, không ghi công. Chương 0–1 `contemplation` (bài chính), 2 `november-snow`, 3 `sirens-in-darkness`, 4 `deep-blue-ambient-piano`,
   5 `vaporware`, 6 `synthwave-421k`, 7 `serenade-guitar`.
   Vùng NGHIÊM: c1-4..c1-5 (số tử vong), c3-6 (dấu hiệu cấp cứu), c5-6..c5-7 (số sống thêm): không SFX (đệm 2 giây hai phía), nhạc hạ.
   Ngoại lệ: `thump-soft-01` (một tiếng trầm ở c1-5) và `bell-low-01` (thẻ cấp cứu ở c3-6). Không dùng pop-01, hard-pop-01, chime ở gần chữ "ung thư", "tử vong". */
import {MixChuong, type Dip, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';
import {tKet} from './canh-5-7';

const VAO = 1.2; // bài mới vào trước đầu chương bấy nhiêu giây

const TRACKS = [
  {music: 'contemplation', from: 0},
  {music: 'november-snow', from: S('c2-1') - VAO},
  {music: 'sirens-in-darkness', from: S('c3-1') - VAO},
  {music: 'deep-blue-ambient-piano', from: S('c4-1') - VAO},
  {music: 'vaporware', from: S('c5-1') - VAO},
  {music: 'synthwave-421k', from: S('c6-1') - VAO},
  {music: 'serenade-guitar', from: S('c7-1') - VAO},
];
const TRACK_LIST = TRACKS.map((b, i) => ({...b, to: TRACKS[i + 1]?.from ?? tl.total}));

const DIPS: Dip[] = [
  {from: S('c1-4') - 1, to: E('c1-5') + 1, db: -2.5},
  {from: S('c3-1') - 0.5, to: E('c3-1') + 0.5, db: -2},
  {from: S('c3-6') - 0.5, to: E('c3-6') + 0.5, db: -2.5},
  {from: S('c5-6') - 1, to: E('c5-7') + 1, db: -3},
  {from: S('c6-1') - 0.5, to: E('c6-1') + 0.5, db: -2},
  {from: S('c6-6') - 0.5, to: E('c6-6') + 0.5, db: -2.5},
];

const NGHIEM: [number, number][] = [
  [S('c1-4') - 2, E('c1-5') + 2],
  [S('c3-6') - 2, E('c3-6') + 2],
  [S('c5-6') - 2, E('c5-7') + 2],
];
/** Trong vùng NGHIÊM chỉ còn hai tiếng trầm được duyệt, các SFX khác bị bỏ */
const locNghiem = (list: Sfx[]) => list.filter((x) => x.src === 'thump-soft-01' || x.src === 'bell-low-01' || !NGHIEM.some(([a, b]) => x.t > a && x.t < b));

const sfx = (): Sfx[] =>
  locNghiem([
    // chương 0
    {t: S('c0-1') + 0.6, src: 'tick-soft-01', v: 0.25},
    {t: S('c0-2') + 0.4, src: 'tick-soft-01', v: 0.25},
    {t: S('c0-3') + 0.4, src: 'window-open-01', v: 0.3},
    // chương 1
    {t: S('c1-1') + 0.4, src: 'window-open-01', v: 0.3},
    {t: S('c1-2') + 0.5, src: 'tick-soft-01', v: 0.25},
    {t: W('c1-5', 'khoảng'), src: 'thump-soft-01', v: 0.35},
    {t: S('c1-7') + 0.4, src: 'tick-soft-01', v: 0.25},
    // chương 2
    {t: S('c2-1') + 0.3, src: 'window-open-01', v: 0.3},
    {t: W('c2-2', 'hít'), src: 'tick-soft-01'},
    {t: W('c2-3', 'radon'), src: 'tick-soft-01'},
    {t: W('c2-3', 'amiăng'), src: 'tick-soft-01'},
    {t: W('c2-3', 'asen'), src: 'tick-soft-01'},
    {t: W('c2-3', 'silic'), src: 'tick-soft-01'},
    {t: W('c2-3', 'khí thải'), src: 'tick-soft-01'},
    {t: W('c2-4', 'có yếu'), src: 'tick-soft-01'},
    {t: W('c2-6', 'không'), src: 'tick-soft-01'},
    {t: W('c2-6', 'bỏ'), src: 'tick-soft-01'},
    {t: W('c2-6', 'tránh'), src: 'tick-soft-01'},
    {t: E('c2-6') - 1.2, src: 'chime-soft-01', v: 0.3},
    // chương 3
    {t: S('c3-1') + 0.3, src: 'window-open-01', v: 0.3},
    {t: W('c3-2', 'ho'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-2', 'ho ra'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-2', 'đau'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-2', 'khàn'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-2', 'khó'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-2', 'thở khò'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-3', 'viêm'), src: 'tick-soft-01', v: 0.2},
    {t: W('c3-3', 'đau'), src: 'tick-soft-01', v: 0.2},
    {t: W('c3-5', 'viêm'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-5', 'hen'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-5', 'trào'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-5', 'lao'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-6', 'và hãy'), src: 'bell-low-01', v: 0.28},
    // chương 4
    {t: S('c4-1') + 0.3, src: 'window-open-01', v: 0.3},
    {t: W('c4-1', 'chụp'), src: 'tick-soft-01'},
    {t: W('c4-2', 'từ'), src: 'tick-core-01'},
    {t: W('c4-2', 'có tiền'), src: 'tick-core-01'},
    {t: W('c4-2', 'đang'), src: 'tick-core-01'},
    {t: W('c4-3', 'lực'), src: 'tick-core-01'},
    {t: W('c4-3', 'còn'), src: 'tick-core-01'},
    {t: W('c4-4', 'chụp'), src: 'tick-soft-01'},
    {t: W('c4-5', 'kết'), src: 'tick-soft-01'},
    {t: W('c4-5', 'chẩn'), src: 'tick-soft-01'},
    {t: W('c4-5', 'tiếp'), src: 'tick-soft-01'},
    {t: W('c4-5', 'và lo'), src: 'tick-soft-01'},
    {t: E('c4-5') - 1.2, src: 'chime-soft-01', v: 0.3},
    // chương 5
    {t: S('c5-1') + 0.3, src: 'window-open-01', v: 0.3},
    {t: W('c5-1', 'x-quang'), src: 'tick-soft-01'},
    {t: W('c5-1', 'cắt'), src: 'tick-soft-01'},
    {t: S('c5-2') + 0.4, src: 'window-open-01', v: 0.25},
    {t: W('c5-3', 'egfr'), src: 'tick-core-01'},
    {t: W('c5-3', 'alk'), src: 'tick-core-01'},
    {t: W('c5-3', 'pd'), src: 'tick-core-01'},
    {t: W('c5-4', 'pet'), src: 'tick-soft-01'},
    {t: W('c5-4', 'cộng'), src: 'tick-soft-01'},
    // chương 6
    {t: S('c6-1') + 0.3, src: 'window-open-01', v: 0.3},
    {t: W('c6-2', 'giai'), src: 'tick-soft-01'},
    {t: W('c6-2', 'loại'), src: 'tick-soft-01'},
    {t: W('c6-2', 'đặc'), src: 'tick-soft-01'},
    {t: W('c6-2', 'sức'), src: 'tick-soft-01'},
    {t: W('c6-3', 'phẫu'), src: 'tick-soft-01'},
    {t: W('c6-4', 'hoá'), src: 'tick-soft-01'},
    {t: W('c6-4', 'thuốc'), src: 'tick-soft-01'},
    {t: E('c6-7') - 1.2, src: 'chime-soft-01', v: 0.3},
    // chương 7
    {t: S('c7-1'), src: 'harp-sweep-01', v: 0.4},
    {t: W('c7-2', 'ho'), src: 'tick-soft-01'},
    {t: W('c7-2', 'ho ra'), src: 'tick-soft-01'},
    {t: W('c7-2', 'sụt'), src: 'tick-soft-01'},
    {t: tKet() + 0.1, src: 'chime-soft-01', v: 0.35},
    {t: tKet() + 0.3, src: 'swell-heaven-01', v: 0.25},
  ]);

export const AmThanh = () => <MixChuong tl={tl} sfx={sfx()} tracks={TRACK_LIST} dips={DIPS} />;
