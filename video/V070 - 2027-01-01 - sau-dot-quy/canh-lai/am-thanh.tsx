/* Âm thanh V070: giọng từng cảnh, nhạc đổi theo chương (chéo quanh lúc hình đổi), SFX nhẹ theo chữ.
   Toàn bộ nhạc CC0 có tệp trong repo, caption không cần dòng ghi công. Bài chính `serenade-guitar` (ấm, mở đầu và chương 1).
   Vùng NGHIÊM (trầm cảm, ý tự hại, dấu hiệu cấp cứu, tái phát, cảnh báo): không SFX (đệm 2 giây hai phía), nhạc hạ. */
import {MixChuong, type Dip, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';
import {tKet} from './canh';

const VAO = 0.6;
const TRACKS = [
  {music: 'serenade-guitar', from: 0},
  {music: 'another-august', from: C('c2-1') - VAO},
  {music: 'lifewave-2k', from: C('c3-1') - VAO},
  {music: 'deep-blue-ambient-piano', from: C('c3a-1') - VAO},
  {music: 'contemplation', from: C('c4-1') - VAO},
  {music: 'vaporware', from: C('c5-1') - VAO},
  {music: 'sirens-in-darkness', from: C('c6-1') - VAO},
  {music: 'budding-of-consciousness', from: C('c7-1') - VAO},
  {music: 'november-snow', from: C('c8-1') - VAO},
  {music: 'a-new-town', from: C('c9-3') - VAO},
];
const TRACK_LIST = TRACKS.map((b, i) => ({...b, to: TRACKS[i + 1]?.from ?? tl.total}));

const NGHIEM: [number, number][] = [
  [S('c6-1') - 2, E('c6-3') + 2],
  [S('c7-1') - 2, E('c7-1') + 2],
  [S('c7-2b') - 2, E('c7-2b') + 2],
  [S('c9-1') - 2, E('c9-2') + 2],
];
const DIPS: Dip[] = NGHIEM.map(([a, b]) => ({from: a + 1, to: b - 1, db: -2.5}));
const locNghiem = (list: Sfx[]) => list.filter((x) => !NGHIEM.some(([a, b]) => x.t > a && x.t < b));

const nhe = (id: string, keys: [string, number?][]): Sfx[] => keys.map(([k, n]) => ({t: W(id, k, n ?? 0), src: 'tick-soft-01', v: 0.22}));

const sfx = (): Sfx[] =>
  locNghiem([
    {t: S('c0-1') + 0.2, src: 'window-open-01', v: 0.2},
    ...nhe('c0-3', [['não'], ['tập'], ['phòng sặc'], ['con']]),
    {t: S('c1-1') + 0.4, src: 'window-open-01', v: 0.2},
    {t: W('c1-2', 'thêm'), src: 'chime-soft-01'},
    {t: S('c2-1') + 0.4, src: 'window-open-01', v: 0.2},
    ...nhe('c2-2', [['hai mươi'], ['từ']]),
    ...nhe('c2-3', [['từ'], ['sau']]),
    {t: S('c3-1') + 0.4, src: 'window-open-01', v: 0.2},
    ...nhe('c3-3', [['vật'], ['hoạt'], ['ngôn']]),
    {t: W('c3-6', 'đừng'), src: 'tick-core-01'},
    {t: S('c3a-1') + 0.4, src: 'window-open-01', v: 0.2},
    ...nhe('c3a-2', [['nói'], ['tắt'], ['chỉ']]),
    {t: S('c4-1') + 0.4, src: 'window-open-01', v: 0.2},
    ...nhe('c4-2', [['ho'], ['giọng'], ['chảy'], ['thức']]),
    ...nhe('c4-4', [['cho'], ['tuyệt'], ['độ']]),
    {t: S('c5-1') + 0.4, src: 'window-open-01', v: 0.2},
    ...nhe('c5-2', [['dọn'], ['gắn'], ['thắp']]),
    {t: S('c8-1') + 0.4, src: 'window-open-01', v: 0.2},
    ...nhe('c7-3', [['đột'], ['riêng']]),
    {t: W('c7-4', 'huyết'), src: 'tick-core-01'},
    {t: W('c7-5', 'mỡ'), src: 'tick-core-01'},
    {t: W('c7-6', 'đường'), src: 'tick-core-01'},
    ...nhe('c7-7', [['ngừng'], ['ăn'], ['vận']]),
    ...nhe('c8-4', [['đột'], ['nguyên'], ['mục'], ['và']]),
    {t: tKet() + 0.1, src: 'chime-soft-01'},
    {t: tKet() + 0.3, src: 'swell-heaven-01', v: 0.25},
  ]);

export const AmThanh = () => <MixChuong tl={tl} sfx={sfx()} tracks={TRACK_LIST} dips={DIPS} />;
