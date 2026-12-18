/* Bản đồ thế giới vẽ mực (hình minh họa, không phải số đo): các lục địa nét mực vẽ dần, chấm tím nhạt nở như những ngọn đèn nhỏ, khu Tây Thái Bình Dương sáng đậm hơn.
   Toạ độ cục bộ 1000x500 (kinh độ -180..180 → x, vĩ độ 90..-90 → y). Dùng ở tờ giấy c0-1 (bàn giấy) và tấm biển thế giới c1-4 (Phố gan). Không tô đỏ vùng nào. */
import {smooth} from '../../src/dai/the-gioi';
import {NetMuc} from '../../src/dai/giay';

type LL = [number, number];
const X = (lon: number) => ((lon + 180) / 360) * 1000;
const Y = (lat: number) => ((90 - lat) / 180) * 500;

const LUC_DIA: {ten: string; pts: LL[]}[] = [
  {
    ten: 'Bắc Mỹ',
    pts: [[-165, 68], [-140, 70], [-120, 71], [-95, 72], [-80, 68], [-62, 58], [-56, 50], [-66, 44], [-74, 40], [-76, 35], [-81, 31], [-80, 26], [-84, 30], [-90, 30], [-97, 27], [-97, 21], [-90, 21], [-87, 21], [-88, 16], [-83, 10], [-78, 8], [-82, 8], [-86, 12], [-92, 15], [-105, 20], [-110, 24], [-112, 29], [-117, 32], [-124, 40], [-124, 48], [-135, 58], [-150, 60], [-165, 60]],
  },
  {ten: 'Greenland', pts: [[-52, 60], [-42, 60], [-20, 70], [-20, 82], [-45, 82], [-60, 76]]},
  {ten: 'Nam Mỹ', pts: [[-78, 9], [-72, 12], [-62, 10], [-52, 5], [-35, -5], [-39, -14], [-41, -22], [-48, -26], [-58, -35], [-65, -42], [-68, -52], [-73, -50], [-74, -40], [-71, -30], [-70, -18], [-76, -14], [-81, -5], [-80, 0]]},
  {
    ten: 'Âu Á',
    pts: [[-9, 37], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 54], [9, 57], [5, 59], [6, 62], [14, 67], [20, 70], [30, 71], [42, 67], [55, 68], [68, 69], [80, 73], [100, 78], [113, 74], [130, 72], [150, 71], [170, 70], [180, 67], [170, 64], [160, 57], [156, 51], [150, 59], [141, 54], [140, 48], [135, 43], [130, 42], [129, 36], [126, 35], [125, 39], [122, 40], [119, 38], [122, 37], [120, 33], [122, 30], [120, 26], [116, 22], [110, 21], [108, 18], [106, 15], [109, 12], [105, 9], [103, 10], [100, 13], [100, 8], [103, 2], [101, 3], [98, 8], [98, 16], [94, 17], [92, 22], [88, 22], [86, 20], [80, 15], [80, 10], [77, 8], [73, 16], [72, 21], [68, 23], [67, 25], [62, 25], [57, 26], [56, 27], [51, 28], [49, 30], [48, 29], [50, 26], [56, 24], [59, 22], [55, 17], [44, 12], [43, 14], [39, 21], [35, 28], [34, 31], [35, 34], [36, 36], [30, 36], [27, 37], [26, 40], [29, 41], [23, 40], [22, 37], [19, 41], [14, 45], [12, 44], [16, 40], [15, 38], [10, 44], [5, 43], [3, 42], [0, 39], [-2, 37], [-5, 36]],
  },
  {ten: 'Phi', pts: [[-17, 21], [-12, 29], [-6, 36], [10, 37], [32, 31], [35, 28], [43, 12], [51, 12], [40, -5], [40, -15], [35, -25], [26, -34], [18, -34], [12, -18], [13, -5], [9, 4], [-5, 5], [-15, 10]]},
  {ten: 'Úc', pts: [[114, -22], [122, -18], [131, -12], [137, -12], [142, -11], [146, -19], [153, -26], [150, -37], [141, -38], [131, -31], [115, -34]]},
  {ten: 'Anh', pts: [[-5, 50], [1, 51], [2, 53], [-2, 56], [-5, 58], [-6, 55], [-3, 53]]},
  {ten: 'Nhật', pts: [[130, 31], [133, 33.5], [137, 35.5], [140, 38], [142, 41], [141.5, 45], [139, 41], [136, 37], [131.5, 34.5]]},
  {ten: 'Sumatra', pts: [[95, 5], [98, 4], [104, -2], [106, -6], [102, -4], [97, 1]]},
  {ten: 'Borneo', pts: [[109, 1], [113, 3], [118, 6], [119, 1], [116, -3], [111, -3]]},
  {ten: 'Philippines', pts: [[120, 18], [122, 18], [124, 13], [126, 7], [125, 6], [122, 8], [121, 13]]},
  {ten: 'New Guinea', pts: [[131, -1], [138, -2], [147, -6], [150, -10], [142, -9], [138, -8], [132, -3]]},
  {ten: 'New Zealand', pts: [[172, -35], [178, -38], [175, -41], [172, -40]]},
];

/** đường cong kín mượt qua các điểm (Catmull-Rom → Bézier) */
const duongKin = (p: LL[]): string => {
  const q = p.map(([lo, la]) => [X(lo), Y(la)] as [number, number]);
  const n = q.length;
  let d = `M ${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = q[(i - 1 + n) % n];
    const p1 = q[i];
    const p2 = q[(i + 1) % n];
    const p3 = q[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + ' Z';
};
const DUONG = LUC_DIA.map((l) => duongKin(l.pts));

const trongDaGiac = (p: LL[], x: number, y: number) => {
  let in_ = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const xi = p[i][0];
    const yi = p[i][1];
    const xj = p[j][0];
    const yj = p[j][1];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) in_ = !in_;
  }
  return in_;
};
const rnd = (() => {
  let s = 4242;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
})();

/** khu Tây Thái Bình Dương (hình ô-van trong toạ độ bản đồ) */
export const VUNG_TBD = {cx: X(122), cy: Y(14), rx: 78, ry: 96};
const trongVung = (x: number, y: number) => ((x - VUNG_TBD.cx) / VUNG_TBD.rx) ** 2 + ((y - VUNG_TBD.cy) / VUNG_TBD.ry) ** 2 < 1;

export type Cham = {x: number; y: number; o: number; vung: boolean; ph: number};
/** chấm tím trải khắp các lục địa lớn (o = thứ tự nở 0..1, ngẫu nhiên có hạt giống) cộng thêm chấm dày ở khu Tây Thái Bình Dương */
export const CHAM: Cham[] = (() => {
  const out: Cham[] = [];
  const lon = LUC_DIA.map((l) => l.pts);
  const them = (idx: number, n: number, vung = false) => {
    const pts = lon[idx];
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    let dem = 0;
    let thu = 0;
    while (dem < n && thu < 4000) {
      thu++;
      const lo = x0 + rnd() * (x1 - x0);
      const la = y0 + rnd() * (y1 - y0);
      if (!trongDaGiac(pts, lo, la)) continue;
      const x = X(lo);
      const y = Y(la);
      if (vung && !trongVung(x, y)) continue;
      out.push({x, y, o: rnd(), vung: trongVung(x, y), ph: rnd() * 6.28});
      dem++;
    }
  };
  them(0, 28);
  them(2, 20);
  them(3, 64);
  them(4, 34);
  them(5, 10);
  them(7, 3);
  them(9, 4);
  them(10, 3);
  them(11, 3);
  return out;
})();

/**
 * Bản đồ nét mực. `p`: nét vẽ 0..1 (các lục địa lần lượt); `nen`: độ phủ màu đất 0..1; `cham`: số chấm đã nở 0..1; `vung`: 0..1 làm sáng đậm khu Tây Thái Bình Dương (vòng nét đứt);
 * `t` giây (chấm lấp lánh nhẹ). Đặt trong toạ độ cục bộ (0..1000, 0..500), bọc ngoài bằng <g transform> để đặt/phóng.
 */
export const BanDoMuc = ({p, nen = 1, cham = 0, vung = 0, t = 0, mau = '#3b2a1e', nenMau = '#f3e4bd'}: {p: number; nen?: number; cham?: number; vung?: number; t?: number; mau?: string; nenMau?: string}) => (
  <g>
    <defs>
      <radialGradient id="bd-tim" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#b7a9db" stopOpacity="0.95" />
        <stop offset="0.5" stopColor="#b7a9db" stopOpacity="0.3" />
        <stop offset="1" stopColor="#b7a9db" stopOpacity="0" />
      </radialGradient>
    </defs>
    {DUONG.map((d, i) => (
      <path key={`n${i}`} d={d} fill={nenMau} opacity={nen * smooth(p * LUC_DIA.length - i)} />
    ))}
    {DUONG.map((d, i) => {
      const k = Math.max(0, Math.min(1, p * LUC_DIA.length - i));
      return k > 0 ? <NetMuc key={`m${i}`} d={d} p={k} mau={mau} w={4} /> : null;
    })}
    {CHAM.map((c, i) => {
      const a = smooth((cham * 1.25 - c.o) / 0.25);
      if (a <= 0.01) return null;
      const dap = 0.82 + 0.18 * Math.sin(t * 2.2 + c.ph);
      const sang = c.vung ? vung : 0;
      const r = (c.vung ? 5.6 : 4.4) * (1 + 0.35 * sang);
      return (
        <g key={i} opacity={a}>
          <circle cx={c.x} cy={c.y} r={r * 3.2 * dap * (1 + 0.5 * sang)} fill="url(#bd-tim)" />
          <circle cx={c.x} cy={c.y} r={r} fill={c.vung && sang > 0.2 ? '#8e7cc3' : '#a897d6'} stroke="#5e4f96" strokeWidth={1.4} />
        </g>
      );
    })}
    {vung > 0.01 && (
      <ellipse cx={VUNG_TBD.cx} cy={VUNG_TBD.cy} rx={VUNG_TBD.rx} ry={VUNG_TBD.ry} fill="none" stroke="#5e4f96" strokeWidth={4} strokeDasharray="14 10" opacity={vung} />
    )}
  </g>
);
