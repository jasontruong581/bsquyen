/* Âm thanh V071: giọng từng cảnh, nhạc đổi theo chương (chéo quanh lúc hình đổi), SFX nhẹ theo chữ.
   Nhạc CC BY 4.0 trong repo, khác bộ của V070; dòng ghi công nằm trong caption (post.json).
   Vùng NGHIÊM (dấu hiệu cần đi khám ngay, cấp cứu): không SFX (đệm 2 giây hai phía), nhạc hạ. */
import {MixChuong, type Dip, type Sfx} from '../../src/common/mix';
import {C, E, S, tl, W} from './moc';
import {tKet} from './canh';

const VAO = 0.6;
const TRACKS = [
  {music: 'morning', from: 0},
  {music: 'clear-air', from: C('c1-1') - VAO},
  {music: 'fresh-air', from: C('c2-1') - VAO},
  {music: 'reawakening', from: C('c3-1') - VAO},
  {music: 'windswept', from: C('c4-1') - VAO},
  {music: 'evening', from: C('c5-1') - VAO},
  {music: 'silver-blue-light', from: C('c6-1') - VAO},
  {music: 'sincerely', from: C('c6b-1') - VAO},
  {music: 'odyssey', from: C('c7-1') - VAO},
  {music: 'almost-new', from: C('c8-1') - VAO},
];
const TRACK_LIST = TRACKS.map((b, i) => ({...b, to: TRACKS[i + 1]?.from ?? tl.total}));

const NGHIEM: [number, number][] = [[S('c8-1') - 1, E('c8-1') + 1]];
const DIPS: Dip[] = NGHIEM.map(([a, b]) => ({from: a + 1, to: b - 1, db: -2.5}));
const locNghiem = (list: Sfx[]) => list.filter((x) => !NGHIEM.some(([a, b]) => x.t > a && x.t < b));

const nhe = (id: string, keys: [string, number?][]): Sfx[] => keys.map(([k, n]) => ({t: W(id, k, n ?? 0), src: 'tick-soft-01', v: 0.22}));
const moChuong = ['c1-1', 'c2-1', 'c3-1', 'c4-1', 'c5-1', 'c6-1', 'c6b-1', 'c7-1'];

const sfx = (): Sfx[] =>
  locNghiem([
    {t: S('c0-1') + 0.2, src: 'window-open-01', v: 0.2},
    ...nhe('c0-2', [['người'], ['tuổi'], ['xét'], ['khoảng']]),
    ...nhe('c0-3', [['ba'], ['bốn', 1], ['năm'], ['sáu']]),
    ...moChuong.map((id) => ({t: S(id) + 0.4, src: 'window-open-01', v: 0.2})),
    ...nhe('c1-4', [['thuốc'], ['rượu'], ['viêm'], ['polyp']]),
    ...nhe('c2-2', [['phết'], ['ba']]),
    ...nhe('c2-3', [['nơi'], ['bộ']]),
    {t: W('c3-6', 'cắt'), src: 'chime-soft-01'},
    ...nhe('c4-3', [['tức'], ['hoặc']]),
    ...nhe('c5-1', [['vú'], ['cổ'], ['đại']]),
    ...nhe('c6-3b', [['nhà'], ['từng'], ['còn']]),
    ...nhe('c7-6', [['bỏ'], ['hạn'], ['giữ'], ['vận'], ['tiêm']]),
    {t: W('c8-2', 'tuổi'), src: 'tick-core-01'},
    ...nhe('c8-2', [['tuổi', 1], ['từ'], ['từ', 1]]),
    {t: tKet() + 0.1, src: 'chime-soft-01'},
    {t: tKet() + 0.3, src: 'swell-heaven-01', v: 0.25},
  ]);

export const AmThanh = () => <MixChuong tl={tl} sfx={sfx()} tracks={TRACK_LIST} dips={DIPS} />;
