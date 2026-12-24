/* Âm thanh của V054: giọng từng cảnh, nhạc theo chương (đổi bài 1,2 giây trước đầu chương, chéo dần 1,5 giây), SFX theo chữ.
   Nhạc, cả bốn bài là Kevin MacLeod CC BY 4.0 (ghi công trong caption post.json): chương 0–1 `immersed`, chương 2 `almost-new`, chương 3–6 `fresh-air` (240 giây nên lặp một lần),
   chương 7 `enchanted-journey`.
   Vùng NGHIÊM (ung thư, cấp cứu): c0-2, c1-3 đến c1-7, c3-1, c4-7, c5-2, c5-5, c5-6, c6-7, c7-3: không SFX (đệm 2 giây hai phía; riêng c6-7 còn `thump-soft-01`),
   nhạc hạ ở đoạn nói thẳng về ung thư và ở c5-5, c5-6, c6-7. */
import {MixChuong, type Dip, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';

const VAO = 1.2; // bài mới vào trước đầu chương bấy nhiêu giây

const TRACKS = [
  {music: 'immersed', from: 0},
  {music: 'almost-new', from: S('c2-1') - VAO},
  {music: 'fresh-air', from: S('c3-1') - VAO},
  {music: 'enchanted-journey', from: S('c7-2') - VAO},
];
const TRACK_LIST = TRACKS.map((b, i) => ({...b, to: TRACKS[i + 1]?.from ?? tl.total}));

const DIPS: Dip[] = [
  {from: S('c0-2') - 0.5, to: S('c0-2') + 6, db: -2},
  {from: S('c1-3') - 1, to: E('c1-4') + 1, db: -2.5},
  {from: S('c1-6') - 1, to: E('c1-7') + 1, db: -2.5},
  {from: S('c5-5') - 1, to: E('c5-6') + 1, db: -2.5},
  {from: S('c6-7') - 1, to: E('c6-7') + 1, db: -2.5},
];

const NGHIEM: [number, number][] = [
  [S('c0-2') - 2, E('c0-2') + 2],
  [S('c1-3') - 2, E('c1-7') + 2],
  [S('c3-1') - 2, E('c3-1') + 2],
  [S('c4-7') - 2, E('c4-7') + 2],
  [S('c5-2') - 2, E('c5-3') + 2],
  [S('c5-5') - 2, E('c5-6') + 2],
  [S('c6-7') - 2, E('c6-7') + 2],
  [S('c7-3') - 2, E('c7-3') + 2],
];
/** Trong vùng NGHIÊM chỉ còn `thump-soft-01`, các SFX khác bị bỏ */
const locNghiem = (list: Sfx[]) => list.filter((x) => x.src === 'thump-soft-01' || !NGHIEM.some(([a, b]) => x.t > a && x.t < b));

const sfx = (): Sfx[] =>
  locNghiem([
    {t: 0.05, src: 'swoosh-core-01'},
    // chương 0
    {t: W('c0-1', 'gan'), src: 'window-open-01'},
    {t: W('c0-1', 'lọc'), src: 'pop-01'},
    {t: W('c0-1', 'dự'), src: 'pop-01'},
    {t: W('c0-1', 'sản'), src: 'pop-01'},
    {t: W('c0-3', 'gan'), src: 'pop-01'},
    {t: W('c0-3', 'ai'), src: 'pop-01'},
    {t: W('c0-3', 'những'), src: 'pop-01'},
    {t: W('c0-3', 'việc'), src: 'hard-pop-01'},
    {t: W('c0-3', 'các'), src: 'pop-01'},
    {t: W('c0-3', 'giữ'), src: 'hard-pop-01'},
    {t: S('c0-4') - 0.1, src: 'riser-soft-01'},
    {t: W('c0-4', 'nhiễm'), src: 'window-open-01'},
    {t: W('c0-4', 'chủ'), src: 'light-sweep-01'},
    // chương 1
    {t: S('c1-1'), src: 'swoosh-core-01'},
    {t: W('c1-1', 'gan'), src: 'pop-01'},
    {t: W('c1-1', 'xương'), src: 'pop-01'},
    {t: W('c1-1', 'phổi'), src: 'pop-01'},
    {t: W('c1-2', 'dự'), src: 'tick-soft-01'},
    {t: W('c1-2', 'đông'), src: 'tick-soft-01'},
    {t: W('c1-2', 'rượu'), src: 'tick-soft-01'},
    {t: S('c1-3'), src: 'thump-soft-01'},
    {t: S('c1-6'), src: 'thump-soft-01'},
    // chương 2
    {t: S('c2-1'), src: 'swoosh-core-01'},
    {t: W('c2-1', 'xơ'), src: 'light-sweep-01'},
    {t: S('c2-3') + 0.2, src: 'pop-01'},
    {t: W('c2-3', 'viêm'), src: 'pop-01'},
    {t: W('c2-3', 'châu'), src: 'tick-soft-01'},
    {t: W('c2-3', 'phi'), src: 'tick-soft-01'},
    {t: W('c2-3', 'video'), src: 'window-open-01'},
    {t: S('c2-4') + 0.2, src: 'pop-01'},
    {t: W('c2-4', 'bắc'), src: 'tick-soft-01'},
    {t: W('c2-4', 'châu'), src: 'tick-soft-01'},
    {t: W('c2-4', 'nhật'), src: 'tick-soft-01'},
    {t: W('c2-4', 'nhưng'), src: 'tick-core-01'},
    {t: S('c2-5') + 0.2, src: 'pop-01'},
    {t: W('c2-5', 'viêm'), src: 'snap-fit-01'},
    {t: W('c2-5', 'xơ'), src: 'snap-fit-01'},
    {t: W('c2-5', 'kênh'), src: 'window-open-01'},
    {t: S('c2-6') + 0.2, src: 'pop-01'},
    {t: W('c2-6', 'uống'), src: 'pop-01'},
    {t: W('c2-7', 'hút'), src: 'tick-soft-01'},
    {t: W('c2-7', 'thừa'), src: 'tick-soft-01'},
    {t: W('c2-7', 'tiểu'), src: 'tick-soft-01'},
    {t: W('c2-7', 'aflatoxin'), src: 'light-sweep-01'},
    {t: W('c2-8', 'có'), src: 'harp-sweep-01'},
    // chương 3
    {t: S('c3-1'), src: 'swoosh-core-01'},
    {t: W('c3-2', 'đau'), src: 'tick-soft-01'},
    {t: W('c3-2', 'chướng'), src: 'tick-soft-01'},
    {t: W('c3-2', 'sờ'), src: 'tick-soft-01'},
    {t: W('c3-2', 'vàng'), src: 'tick-soft-01'},
    {t: W('c3-2', 'mệt'), src: 'tick-soft-01'},
    {t: W('c3-2', 'chán'), src: 'tick-soft-01'},
    {t: W('c3-2', 'sụt'), src: 'tick-soft-01'},
    {t: S('c3-3') + 0.2, src: 'window-open-01'},
    {t: W('c3-3', 'hãy'), src: 'window-open-01'},
    {t: W('c3-5', 'viêm'), src: 'pop-01'},
    {t: W('c3-5', 'xơ'), src: 'pop-01'},
    {t: W('c3-5', 'theo'), src: 'chime-soft-01'},
    // chương 4
    {t: S('c4-1'), src: 'swoosh-core-01'},
    {t: W('c4-1', 'tất'), src: 'window-open-01'},
    {t: W('c4-1', 'nhóm'), src: 'pop-01'},
    {t: W('c4-2', 'viêm'), src: 'pop-01'},
    {t: W('c4-2', 'viêm', 1), src: 'pop-01'},
    {t: W('c4-2', 'sáu'), src: 'tick-core-01'},
    {t: W('c4-4', 'siêu'), src: 'swoosh-core-01'},
    {t: W('c4-4', 'afp'), src: 'pop-01'},
    {t: W('c4-5', 'afp'), src: 'tick-soft-01'},
    {t: W('c4-5', 'nhiều'), src: 'tick-soft-01'},
    {t: W('c4-5', 'vì'), src: 'tick-soft-01'},
    {t: W('c4-6', 'phụ'), src: 'pop-01'},
    {t: W('c4-6', 'khó'), src: 'pop-01'},
    {t: W('c4-6', 'chụp'), src: 'light-sweep-01'},
    {t: W('c4-8', 'sinh'), src: 'tick-core-01'},
    {t: W('c4-8', 'nhưng'), src: 'pop-01'},
    // chương 5
    {t: S('c5-1'), src: 'harp-sweep-01'},
    {t: W('c5-1', 'video'), src: 'pop-01'},
    {t: W('c5-1', 'vì'), src: 'pop-01'},
    {t: S('c5-7') + 0.3, src: 'chime-soft-01'},
    // chương 6
    {t: S('c6-1'), src: 'swoosh-core-01'},
    {t: W('c6-1', 'vắc'), src: 'pop-01'},
    {t: W('c6-1', 'giúp'), src: 'chime-soft-01'},
    {t: W('c6-2', 'nhiễm'), src: 'snap-fit-01'},
    {t: W('c6-2', 'hãy'), src: 'snap-fit-01'},
    {t: W('c6-2', 'giúp'), src: 'snap-fit-01'},
    {t: W('c6-4', 'càng'), src: 'tick-core-01'},
    {t: W('c6-5', 'giữ'), src: 'tick-core-01'},
    {t: W('c6-5', 'kiểm'), src: 'tick-core-01'},
    {t: W('c6-5', 'không'), src: 'tick-core-01'},
    {t: W('c6-5', 'tránh'), src: 'tick-core-01'},
    {t: W('c6-6', 'vàng'), src: 'tick-soft-01'},
    {t: W('c6-6', 'đau'), src: 'tick-soft-01'},
    {t: W('c6-6', 'sờ'), src: 'tick-soft-01'},
    {t: W('c6-6', 'sụt'), src: 'tick-soft-01'},
    {t: W('c6-6', 'nôn'), src: 'tick-soft-01'},
    {t: S('c6-7'), src: 'thump-soft-01'},
    // chương 7
    {t: W('c7-2', 'viêm'), src: 'tick-core-01'},
    {t: W('c7-2', 'viêm', 1), src: 'tick-core-01'},
    {t: W('c7-2', 'xơ'), src: 'tick-core-01'},
    {t: W('c7-2', 'nhiễm'), src: 'tick-core-01'},
    {t: W('c7-2', 'uống'), src: 'tick-core-01'},
    {t: W('c7-4', 'chia') + 0.2, src: 'chime-02', v: 0.18},
    {t: S('c7-5'), src: 'chime-soft-01'},
  ]);

export const AmThanh = () => <MixChuong tl={tl} sfx={sfx()} tracks={TRACK_LIST} dips={DIPS} />;
