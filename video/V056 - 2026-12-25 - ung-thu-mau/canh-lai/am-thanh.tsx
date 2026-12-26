/* Âm thanh của V056: giọng từng cảnh, nhạc theo chương (đổi bài 0,6 giây trước lúc hình sang chương mới, giữa quãng lặng trước chương, chéo dần 1,5 giây), SFX theo chữ.
   Nhạc: toàn bộ CC0 có tệp trong repo, không ghi công trong caption. Chương 0–1 `budding-of-consciousness` (bài chính; V052 dùng cách đây 3 video), chương 2 `vaporware`,
   chương 3 `november-snow`, chương 4 `contemplation`, chương 5 `sirens-in-darkness` (ít giai điệu, đoạn bệnh nặng; không dùng bài chính của V055), chương 6 `another-august`, chương 7 `a-new-town` (62 giây, đúng cho bài kết).
   Vùng NGHIÊM (tế bào bất thường, số sống còn, CAR-T, ghép tủy): c0-1, c1-6, c2-2 đến c2-3, c5-5 đến c5-6, c5-8 đến c5-9: không SFX (đệm 2 giây hai phía; riêng c1-6 và c5-8 còn `thump-soft-01`),
   nhạc hạ ở các đoạn đó. SFX chỉ loại nhẹ: không dùng pop-01, hard-pop-01. Muốn đổi SFX nhớ kiểm lại vùng NGHIÊM. */
import {MixChuong, type Dip, type Sfx} from '../../src/common/mix';
import {C, E, GAP_CHUONG, S, tl, W} from './moc';
import {tKet} from './canh-5-7';

/* Bài mới vào dần (chéo 1,5 giây) quanh lúc hình đổi sang chương mới, tức giữa quãng lặng trước chương: nhạc nền vẫn chạy suốt quãng đó, không có giọng đè lên. */
const VAO = 0.6; // bài mới bắt đầu vào trước lúc hình đổi bấy nhiêu giây

const TRACKS = [
  {music: 'budding-of-consciousness', from: 0},
  {music: 'vaporware', from: C('c2-1') - VAO},
  {music: 'november-snow', from: C('c3-1') - VAO},
  {music: 'contemplation', from: C('c4-1') - VAO},
  {music: 'sirens-in-darkness', from: C('c5-1') - VAO},
  {music: 'another-august', from: C('c6-1') - VAO},
  {music: 'a-new-town', from: C('c7-1') - VAO},
];
const TRACK_LIST = TRACKS.map((b, i) => ({...b, to: TRACKS[i + 1]?.from ?? tl.total}));

const DIPS: Dip[] = [
  {from: S('c0-1'), to: E('c0-1'), db: -2},
  {from: S('c1-6') - 1, to: E('c1-6') + 1, db: -2.5},
  {from: S('c2-2') - 1, to: E('c2-3') + 1, db: -2.5},
  {from: S('c3-6') - 1, to: E('c3-6') + 1, db: -2},
  {from: S('c5-5') - 1, to: E('c5-9') + 1, db: -2.5},
];

/* Cảnh nghiêm ở cuối chương (c1-6, c5-9): đệm sau tính thêm quãng lặng GAP_CHUONG để SFX đầu chương kế vẫn bị bỏ như trước khi có quãng lặng. */
const NGHIEM: [number, number][] = [
  [S('c0-1') - 2, E('c0-1') + 2],
  [S('c1-6') - 2, E('c1-6') + 2 + GAP_CHUONG],
  [S('c2-2') - 2, E('c2-3') + 2],
  [S('c5-5') - 2, E('c5-6') + 2],
  [S('c5-8') - 2, E('c5-9') + 2 + GAP_CHUONG],
];
/** Trong vùng NGHIÊM chỉ còn `thump-soft-01`, các SFX khác bị bỏ */
const locNghiem = (list: Sfx[]) => list.filter((x) => x.src === 'thump-soft-01' || !NGHIEM.some(([a, b]) => x.t > a && x.t < b));

const sfx = (): Sfx[] =>
  locNghiem([
    // chương 0
    {t: W('c0-2', 'là'), src: 'tick-soft-01'},
    {t: W('c0-2', 'dấu'), src: 'tick-soft-01'},
    {t: W('c0-2', 'khám'), src: 'tick-soft-01'},
    {t: W('c0-2', 'điều'), src: 'window-open-01'},
    // chương 1
    {t: S('c1-1') + 0.4, src: 'window-open-01'},
    {t: W('c1-1', 'bệnh bạch'), src: 'tick-soft-01'},
    {t: W('c1-1', 'lympho'), src: 'tick-soft-01'},
    {t: W('c1-1', 'đa u'), src: 'tick-soft-01'},
    {t: W('c1-3', 'cấp'), src: 'window-open-01'},
    {t: W('c1-3', 'mạn'), src: 'tick-soft-01'},
    {t: W('c1-3', 'dòng tủy'), src: 'tick-soft-01'},
    {t: W('c1-3', 'dòng lympho'), src: 'tick-soft-01'},
    {t: W('c1-4', 'aml'), src: 'tick-soft-01', v: 0.2},
    {t: W('c1-4', 'all'), src: 'tick-soft-01', v: 0.2},
    {t: W('c1-4', 'cml'), src: 'tick-soft-01', v: 0.2},
    {t: W('c1-4', 'cll'), src: 'tick-soft-01', v: 0.2},
    {t: W('c1-5', 'sáu'), src: 'thump-soft-01'},
    {t: S('c1-6') + 0.4, src: 'thump-soft-01'},
    // chương 2
    {t: S('c2-1') + 0.3, src: 'window-open-01'},
    {t: W('c2-1', 'hồng'), src: 'tick-soft-01'},
    {t: W('c2-1', 'bạch'), src: 'tick-soft-01'},
    {t: W('c2-1', 'tiểu'), src: 'tick-soft-01'},
    {t: W('c2-4', 'thiếu hồng'), src: 'tick-soft-01'},
    {t: W('c2-4', 'thiếu bạch'), src: 'tick-soft-01'},
    {t: W('c2-4', 'thiếu tiểu'), src: 'tick-soft-01'},
    // chương 3
    {t: W('c3-1', 'mệt'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-1', 'yếu'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-1', 'da'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-1', 'hoa'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-1', 'khó'), src: 'tick-soft-01', v: 0.22},
    {t: W('c3-2', 'hay sốt'), src: 'tick-soft-01'},
    {t: W('c3-2', 'nhiễm'), src: 'tick-soft-01'},
    {t: W('c3-2', 'dễ'), src: 'tick-soft-01'},
    {t: W('c3-3', 'đau'), src: 'tick-soft-01', v: 0.2},
    {t: W('c3-3', 'bụng'), src: 'tick-soft-01', v: 0.2},
    {t: W('c3-3', 'hạch'), src: 'tick-soft-01', v: 0.2},
    {t: W('c3-3', 'đổ'), src: 'tick-soft-01', v: 0.2},
    {t: W('c3-3', 'sụt'), src: 'tick-soft-01', v: 0.2},
    {t: W('c3-4', 'xin'), src: 'window-open-01'},
    {t: W('c3-5', 'kéo'), src: 'tick-core-01'},
    {t: W('c3-5', 'không'), src: 'tick-core-01'},
    {t: W('c3-5', 'nhiều'), src: 'tick-core-01'},
    {t: W('c3-5', 'chuyên'), src: 'chime-soft-01'},
    {t: W('c3-6', 'sốt'), src: 'bell-low-01'},
    // chương 4
    {t: S('c4-1') + 0.3, src: 'window-open-01', v: 0.2},
    {t: W('c4-1', 'soi'), src: 'glass-metal-01'},
    {t: W('c4-2', 'công'), src: 'tick-core-01'},
    {t: W('c4-2', 'xét'), src: 'tick-core-01'},
    {t: W('c4-3', 'chọc'), src: 'window-open-01'},
    {t: W('c4-4', 'dấu'), src: 'tick-soft-01'},
    {t: W('c4-4', 'di truyền'), src: 'tick-soft-01'},
    {t: W('c4-4', 'biết'), src: 'tick-soft-01'},
    {t: W('c4-4', 'chọn'), src: 'tick-soft-01'},
    // chương 5
    {t: W('c5-1', 'video'), src: 'window-open-01', v: 0.2},
    {t: W('c5-2', 'truyền'), src: 'tick-soft-01'},
    {t: W('c5-2', 'kháng'), src: 'tick-soft-01'},
    {t: W('c5-3', 'thuốc dạng'), src: 'tick-core-01'},
    {t: W('c5-8', 'sáu'), src: 'thump-soft-01'},
    {t: W('c5-9', 'điều có') + 0.8, src: 'swell-heaven-01', v: 0.25},
    // chương 6
    {t: W('c6-2', 'hút'), src: 'tick-soft-01'},
    {t: W('c6-2', 'benzen'), src: 'tick-soft-01'},
    {t: W('c6-2', 'bức'), src: 'tick-soft-01'},
    {t: W('c6-2', 'từng'), src: 'tick-soft-01'},
    {t: W('c6-2', 'di truyền'), src: 'tick-soft-01'},
    {t: W('c6-2', 'bệnh máu'), src: 'tick-soft-01'},
    {t: W('c6-3', 'thứ nhất'), src: 'window-open-01'},
    {t: W('c6-3', 'thứ hai'), src: 'tick-core-01'},
    {t: W('c6-4', 'không'), src: 'tick-core-01'},
    {t: W('c6-4', 'tránh'), src: 'tick-core-01'},
    {t: W('c6-4', 'đi khám'), src: 'tick-core-01'},
    {t: E('c6-4') - 0.6, src: 'chime-soft-01'},
    // chương 7
    {t: S('c7-1'), src: 'harp-sweep-01'},
    {t: W('c7-2', 'công'), src: 'tick-core-01'},
    {t: W('c7-2', 'chẩn'), src: 'tick-core-01'},
    {t: W('c7-2', 'điều'), src: 'tick-core-01'},
    {t: tKet() + 0.1, src: 'chime-soft-01'},
    {t: tKet() + 0.3, src: 'swell-heaven-01', v: 0.25},
  ]);

export const AmThanh = () => <MixChuong tl={tl} sfx={sfx()} tracks={TRACK_LIST} dips={DIPS} />;
