/* Âm thanh của V068: giọng từng cảnh, nhạc theo chương (đổi bài 1,2 giây trước đầu chương, chéo dần 1,5 giây), SFX theo chữ.
   Nhạc: toàn bộ CC0 có tệp trong repo, không ghi công. Chương 0–1 `november-snow` (bài chính), 2 `another-august`, 3 `deep-blue-ambient-piano`, 4 `lifewave-2k`,
   5 `synthwave-421k`, 6 `vaporware`, 7 `serenade-guitar`.
   Vùng NGHIÊM (số tử vong tim mạch): c3-3 đến c3-4: không SFX (đệm 2 giây hai phía), nhạc hạ. SFX chỉ loại nhẹ, không dùng pop-01, hard-pop-01. */
import {MixChuong, type Dip, type Sfx} from '../../src/common/mix';
import {E, S, tl, W} from './moc';
import {tKet} from './canh-5-7';

const VAO = 1.2; // bài mới vào trước đầu chương bấy nhiêu giây

const TRACKS = [
  {music: 'november-snow', from: 0},
  {music: 'another-august', from: S('c2-1') - VAO},
  {music: 'deep-blue-ambient-piano', from: S('c3-1') - VAO},
  {music: 'lifewave-2k', from: S('c4-1') - VAO},
  {music: 'synthwave-421k', from: S('c5-1') - VAO},
  {music: 'vaporware', from: S('c6-1') - VAO},
  {music: 'serenade-guitar', from: S('c7-1') - VAO},
];
const TRACK_LIST = TRACKS.map((b, i) => ({...b, to: TRACKS[i + 1]?.from ?? tl.total}));

const DIPS: Dip[] = [{from: S('c3-3') - 1, to: E('c3-4') + 1, db: -2.5}];

const NGHIEM: [number, number][] = [[S('c3-3') - 2, E('c3-4') + 2]];
/** Trong vùng NGHIÊM chỉ còn `thump-soft-01`, các SFX khác bị bỏ */
const locNghiem = (list: Sfx[]) => list.filter((x) => x.src === 'thump-soft-01' || !NGHIEM.some(([a, b]) => x.t > a && x.t < b));

const sfx = (): Sfx[] =>
  locNghiem([
    // chương 0
    {t: W('c0-2', 'mỡ'), src: 'tick-soft-01'},
    {t: W('c0-2', 'ldl'), src: 'tick-soft-01'},
    {t: W('c0-2', 'vì'), src: 'tick-soft-01'},
    {t: W('c0-2', 'ai'), src: 'tick-soft-01'},
    {t: W('c0-2', 'thuốc'), src: 'tick-soft-01'},
    {t: S('c0-3') + 0.4, src: 'window-open-01'},
    // chương 1
    {t: S('c1-1') + 0.4, src: 'window-open-01'},
    {t: W('c1-1', 'cholesterol'), src: 'tick-soft-01'},
    {t: W('c1-1', 'triglyceride'), src: 'tick-soft-01'},
    {t: W('c1-2', 'hormone'), src: 'tick-soft-01'},
    {t: W('c1-2', 'vitamin'), src: 'tick-soft-01'},
    {t: W('c1-2', 'các'), src: 'tick-soft-01'},
    {t: W('c1-3', 'khi'), src: 'tick-soft-01'},
    {t: W('c1-4', 'lipoprotein'), src: 'window-open-01'},
    // chương 2
    {t: S('c2-1') + 0.3, src: 'window-open-01'},
    {t: W('c2-1', 'ldl'), src: 'tick-soft-01'},
    {t: W('c2-2', 'đưa'), src: 'tick-soft-01'},
    {t: W('c2-3', 'cholesterol'), src: 'tick-soft-01'},
    {t: W('c2-3', 'ldl'), src: 'tick-soft-01'},
    {t: W('c2-3', 'hdl'), src: 'tick-soft-01'},
    {t: W('c2-4', 'dưới'), src: 'tick-soft-01'},
    {t: W('c2-4', 'từ'), src: 'tick-soft-01'},
    {t: W('c2-4', 'từ', 1), src: 'tick-soft-01'},
    {t: W('c2-5', 'nhiều'), src: 'window-open-01'},
    {t: W('c2-6', 'tuổi'), src: 'tick-soft-01', v: 0.22},
    {t: W('c2-6', 'huyết'), src: 'tick-soft-01', v: 0.22},
    {t: W('c2-6', 'tiểu'), src: 'tick-soft-01', v: 0.22},
    {t: W('c2-6', 'hút'), src: 'tick-soft-01', v: 0.22},
    {t: W('c2-6', 'tiền'), src: 'tick-soft-01', v: 0.22},
    // chương 3
    {t: S('c3-1') + 0.3, src: 'window-open-01'},
    {t: W('c3-2', 'cholesterol'), src: 'tick-soft-01'},
    {t: W('c3-2', 'thói'), src: 'tick-soft-01'},
    {t: W('c3-2', 'gen'), src: 'tick-soft-01'},
    {t: W('c3-5', 'từ'), src: 'tick-soft-01'},
    {t: W('c3-5', 'qua'), src: 'tick-soft-01'},
    {t: W('c3-5', 'trước'), src: 'tick-soft-01'},
    {t: E('c3-6') - 1.2, src: 'chime-soft-01'},
    // chương 4
    {t: S('c4-1') + 0.3, src: 'window-open-01'},
    {t: W('c4-2', 'cholesterol'), src: 'tick-soft-01'},
    {t: W('c4-2', 'ldl'), src: 'tick-soft-01'},
    {t: W('c4-2', 'hdl'), src: 'tick-soft-01'},
    {t: W('c4-2', 'triglyceride'), src: 'tick-soft-01'},
    {t: W('c4-3', 'theo'), src: 'tick-core-01'},
    {t: W('c4-3', 'medlineplus'), src: 'tick-core-01'},
    {t: W('c4-4', 'tiểu'), src: 'tick-core-01'},
    {t: W('c4-4', 'bệnh tim'), src: 'tick-core-01'},
    {t: W('c4-4', 'huyết'), src: 'tick-core-01'},
    {t: W('c4-4', 'trong'), src: 'tick-core-01'},
    {t: W('c4-5', 'chín'), src: 'tick-soft-01'},
    {t: W('c4-5', 'mười bảy'), src: 'tick-soft-01'},
    {t: W('c4-6', 'mười lăm'), src: 'thump-soft-01'},
    // chương 5
    {t: S('c5-1') + 0.3, src: 'window-open-01'},
    {t: W('c5-1', 'chất'), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-1', 'ít'), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-1', 'thừa'), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-1', 'hút'), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-1', 'rượu'), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-2', 'tiểu'), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-2', 'bệnh tuyến'), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-2', 'bệnh gan'), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-2', 'bệnh thận'), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-2', 'một số', 1), src: 'tick-soft-01', v: 0.22},
    {t: W('c5-3', 'kiểm'), src: 'tick-core-01'},
    {t: W('c5-3', 'vận'), src: 'tick-core-01'},
    {t: W('c5-3', 'không'), src: 'tick-core-01'},
    {t: W('c5-3', 'hạn'), src: 'tick-core-01'},
    {t: W('c5-3', 'và thay'), src: 'tick-core-01'},
    {t: W('c5-4', 'mỡ'), src: 'tick-soft-01'},
    {t: W('c5-4', 'cá'), src: 'tick-soft-01'},
    {t: W('c5-5', 'ít'), src: 'tick-core-01'},
    {t: W('c5-6', 'bỏ'), src: 'tick-soft-01'},
    {t: W('c5-6', 'hạn'), src: 'tick-soft-01'},
    // chương 6
    {t: S('c6-1') + 0.3, src: 'window-open-01'},
    {t: W('c6-2', 'statin'), src: 'tick-soft-01'},
    {t: W('c6-2', 'giúp'), src: 'tick-soft-01'},
    {t: W('c6-3', 'tiểu'), src: 'tick-soft-01'},
    {t: W('c6-3', 'bệnh thận'), src: 'tick-soft-01'},
    {t: W('c6-3', 'mỡ'), src: 'tick-soft-01'},
    {t: W('c6-3', 'đã'), src: 'tick-soft-01'},
    {t: W('c6-4', 'đau'), src: 'tick-soft-01', v: 0.15},
    {t: W('c6-4', 'buồn'), src: 'tick-soft-01', v: 0.15},
    {t: W('c6-4', 'đau', 1), src: 'tick-soft-01', v: 0.15},
    {t: W('c6-5', 'bưởi'), src: 'window-open-01'},
    {t: W('c6-6', 'đừng'), src: 'bell-low-01'},
    {t: W('c6-7', 'ngoài'), src: 'tick-core-01'},
    {t: W('c6-7', 'đừng'), src: 'tick-core-01'},
    {t: W('c6-7', 'khi'), src: 'tick-core-01'},
    // chương 7
    {t: S('c7-1'), src: 'harp-sweep-01'},
    {t: W('c7-2', 'cách'), src: 'tick-core-01'},
    {t: W('c7-2', 'ăn'), src: 'tick-core-01'},
    {t: W('c7-2', 'khi'), src: 'tick-core-01'},
    {t: tKet() + 0.1, src: 'chime-soft-01'},
    {t: tKet() + 0.3, src: 'swell-heaven-01', v: 0.25},
  ]);

export const AmThanh = () => <MixChuong tl={tl} sfx={sfx()} tracks={TRACK_LIST} dips={DIPS} />;
