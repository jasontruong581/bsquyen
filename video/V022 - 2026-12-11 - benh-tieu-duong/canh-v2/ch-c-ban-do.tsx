/* Bản đồ thành phố của Chương 3 (cảnh biến chứng, c3-7): con phố lùi nhỏ thành một mảnh bản đồ, dòng sông thành kênh chính toả ra ba khu xa (mắt, thận, bàn chân)
   bằng các kênh nhỏ bị bồi lắng dần. Chỉ biểu tượng phẳng trên bản đồ, KHÔNG vẽ cơ thể người bệnh.
   Toạ độ bản đồ: mảnh phố là hình chữ nhật 1920x1080 tâm TAM_PHO; sông chính (lòng cao 320) thoát mép trái mảnh ở y = 0 rồi chia ba tại NUT. */
import {bezierAt, MAU_TG, smooth, tron, type Bez, type Pt} from '../../src/dai/the-gioi';

const N = MAU_TG.navy;
export const TAM_PHO: Pt = {x: 600, y: 0};
export const NUT: Pt = {x: -1250, y: 0};
/** ba nhánh kênh nhỏ từ nút tới cổng khu xa */
export const NHANH: {ten: 'mat' | 'than' | 'chan'; bez: Bez; khu: Pt}[] = [
  {
    ten: 'mat',
    bez: [NUT, {x: -1480, y: -50}, {x: -1640, y: -380}, {x: -1790, y: -540}],
    khu: {x: -1930, y: -700},
  },
  {
    ten: 'than',
    bez: [NUT, {x: -1480, y: 50}, {x: -1640, y: 380}, {x: -1790, y: 540}],
    khu: {x: -1930, y: 700},
  },
  {
    ten: 'chan',
    bez: [NUT, {x: -1500, y: 0}, {x: -1800, y: 0}, {x: -2000, y: 0}],
    khu: {x: -2220, y: 0},
  },
];
const W_KENH = 84;

const duong = (b: Bez) => `M ${b[0].x} ${b[0].y} C ${b[1].x} ${b[1].y} ${b[2].x} ${b[2].y} ${b[3].x} ${b[3].y}`;

/** Giấy bản đồ: nền kem, lưới mờ, vài khối nhà xa (đứng yên) */
const KHOI = [
  [-900, -520, 300, 200],
  [-700, 380, 340, 210],
  [200, -900, 380, 230],
  [900, 700, 300, 190],
  [-300, 650, 260, 170],
  [1800, -700, 360, 220],
  [1900, 650, 320, 200],
  [2700, 520, 300, 190],
  [-2700, -300, 260, 180],
  [-2750, 420, 280, 180],
  [-1100, -980, 320, 190],
  [-1000, 960, 330, 200],
  [3100, -150, 280, 180],
] as const;
export const BanDoNen = () => (
  <g>
    <rect x={-4200} y={-2200} width={8800} height={4600} fill="#f2e6cc" />
    {Array.from({length: 28}, (_, i) => (
      <path key={`v${i}`} d={`M ${-4100 + i * 300} -2200 V 2400`} stroke="#e3cfa6" strokeWidth={4} opacity={0.55} />
    ))}
    {Array.from({length: 16}, (_, i) => (
      <path key={`h${i}`} d={`M -4200 ${-2100 + i * 300} H 4600`} stroke="#e3cfa6" strokeWidth={4} opacity={0.55} />
    ))}
    {KHOI.map(([x, y, w, h], i) => (
      <rect key={i} x={x} y={y} width={w} height={h} rx={18} fill={i % 3 === 0 ? '#ead9b3' : i % 3 === 1 ? '#e5d4ac' : '#efe0bd'} />
    ))}
  </g>
);

/** Một kênh (đã có dòng chảy trắng chậm theo mức tắc). ho 0..1 = nước ngả hổ phách. tac 0..1 = mức tắc làm chậm dòng. */
const Kenh = ({d, w, t, ho, tac}: {d: string; w: number; t: number; ho: number; tac: number}) => (
  <g>
    <path d={d} fill="none" stroke={N} strokeWidth={w + 22} strokeLinecap="round" />
    <path d={d} fill="none" stroke={MAU_TG.thanhMach} strokeWidth={w + 12} strokeLinecap="round" />
    <path d={d} fill="none" stroke={tron('#ffeee8', '#fdd9a0', ho)} strokeWidth={w} strokeLinecap="round" />
    <path d={d} fill="none" stroke="#fff" strokeOpacity={0.55 * (1 - 0.5 * ho)} strokeWidth={5} strokeLinecap="round" strokeDasharray="60 150" strokeDashoffset={-(t * 140 * (1 - 0.85 * tac))} />
  </g>
);

/** cục bồi lắng bám thành kênh, to dần theo thời gian (hai bên so le) */
export const mucBoi = (t: number, tu: number, k: number, so: number) => smooth((t - tu - (k * 2.4) / so) / 2.2);
const SO_CUC = 9;
const Boi = ({bez, w, t, tu}: {bez: Bez; w: number; t: number; tu: number}) => (
  <g>
    {Array.from({length: SO_CUC}, (_, k) => {
      const u = 0.42 + (0.5 * k) / (SO_CUC - 1);
      const p = bezierAt(bez, u);
      const q = bezierAt(bez, Math.min(1, u + 0.01));
      const a = Math.atan2(q.y - p.y, q.x - p.x);
      const nx = -Math.sin(a);
      const ny = Math.cos(a);
      const g = mucBoi(t, tu, k, SO_CUC);
      const side = k % 2 === 0 ? 1 : -1;
      const r = 8 + 24 * g;
      const off = side * (w / 2 - 2);
      return g > 0.02 ? <ellipse key={k} cx={p.x + nx * off} cy={p.y + ny * off} rx={r * 1.15} ry={r} fill="#b5651d" stroke="#8a4a14" strokeWidth={3.5} opacity={0.95} /> : null;
    })}
  </g>
);

/** mức tắc tổng của một nhánh (0..1): nhân dòng chảy chậm */
export const mucTac = (t: number, tu: number) => smooth((t - tu - 1.2) / 4.5);

export const MangKenh = ({t, tu, ho}: {t: number; tu: number; ho: number}) => (
  <g>
    {/* sông chính: nối tiếp lòng sông của mảnh phố (cùng 320 cao) */}
    <rect x={NUT.x - 40} y={-200} width={-360 - NUT.x + 80} height={400} fill={MAU_TG.thanhMach} stroke={N} strokeWidth={5} />
    <rect x={NUT.x - 40} y={-160} width={-360 - NUT.x + 80} height={320} fill={tron('#ffeee8', '#fdd9a0', ho)} stroke={N} strokeWidth={4} />
    {[-130, 0, 110].map((y, i) => (
      <path key={y} d={`M -360 ${y} H ${NUT.x}`} stroke="#fff" strokeOpacity={0.5 * (1 - 0.5 * ho)} strokeWidth={5} strokeLinecap="round" strokeDasharray="70 180" strokeDashoffset={-(t * (150 + i * 30) * (1 - 0.7 * ho))} />
    ))}
    <circle cx={NUT.x} cy={NUT.y} r={178} fill={MAU_TG.thanhMach} stroke={N} strokeWidth={5} />
    <circle cx={NUT.x} cy={NUT.y} r={160} fill={tron('#ffeee8', '#fdd9a0', ho)} stroke={N} strokeWidth={4} />
    {NHANH.map((n) => (
      <Kenh key={n.ten} d={duong(n.bez)} w={W_KENH} t={t} ho={ho} tac={mucTac(t, tu)} />
    ))}
    {NHANH.map((n) => (
      <Boi key={`b-${n.ten}`} bez={n.bez} w={W_KENH} t={t} tu={tu} />
    ))}
  </g>
);

/* ---------- khu phố xa: biểu tượng phẳng nhỏ ---------- */
const BieuTuongKhu = ({ten}: {ten: 'mat' | 'than' | 'chan'}) => {
  if (ten === 'mat')
    return (
      <g>
        <path d="M -52 0 C -26 -36 26 -36 52 0 C 26 36 -26 36 -52 0 Z" fill="#fff" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <circle r={19} fill={MAU_TG.insulin} stroke={N} strokeWidth={4} />
        <circle r={8} fill={N} />
      </g>
    );
  if (ten === 'than')
    return (
      <g>
        <path d="M -34 -12 C -34 -44 12 -50 32 -28 C 46 -10 38 14 24 28 C 8 46 -30 42 -38 16 C -41 6 -40 -2 -34 -12 Z" fill="#e0a07f" stroke={N} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -20 -8 C -8 -2 -8 10 -18 18" fill="none" stroke={N} strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  return (
    <g transform="rotate(14)">
      <path d="M -14 -36 C 10 -44 26 -26 24 -2 C 22 20 28 34 18 46 C 8 58 -10 56 -16 42 C -24 22 -28 -2 -24 -20 C -22 -30 -18 -35 -14 -36 Z" fill="#f3d3a4" stroke={N} strokeWidth={5} strokeLinejoin="round" />
      {[
        [-8, -56, 8],
        [10, -52, 7],
        [24, -42, 6.5],
        [34, -26, 6],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#f3d3a4" stroke={N} strokeWidth={3.5} />
      ))}
    </g>
  );
};

/** Khu phố xa: nền gạch, ba nhà nhỏ, biển tròn có biểu tượng. toi 0..1: đèn dịu dần; chuong: giây vòng sáng nhấn bắt đầu (< 0: không) */
export const KhuXa = ({x, y, ten, t, toi, nhan}: {x: number; y: number; ten: 'mat' | 'than' | 'chan'; t: number; toi: number; nhan: number}) => {
  const a = nhan >= 0 ? (t - nhan) / 1.0 : -1;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-200} y={-130} width={400} height={260} rx={30} fill="#f8ead0" stroke={N} strokeWidth={5} />
      {[-120, 0, 120].map((dx, i) => (
        <g key={dx} transform={`translate(${dx} -20)`}>
          <rect x={-50} y={-60} width={100} height={70} fill="#f4deba" stroke={N} strokeWidth={4} />
          <polygon points="-62,-60 0,-108 62,-60" fill="#edb58a" stroke={N} strokeWidth={4} strokeLinejoin="round" />
          <rect x={-28} y={-42} width={20} height={24} rx={4} fill={tron('#ffe29a', '#a99679', toi)} stroke={N} strokeWidth={3} />
          <rect x={10} y={-42} width={20} height={24} rx={4} fill={tron('#ffe29a', '#a99679', Math.min(1, toi + i * 0.08))} stroke={N} strokeWidth={3} />
        </g>
      ))}
      {/* biển tròn có biểu tượng, đặt trước khu */}
      {a > 0 && a < 1 && <circle cx={0} cy={86} r={112 + 90 * smooth(a)} fill="none" stroke={MAU_TG.camDat} strokeWidth={9 * (1 - a)} opacity={1 - a} />}
      <circle cx={0} cy={86} r={104} fill="#fff6e6" stroke={N} strokeWidth={6} />
      <g transform="translate(0 86) scale(1.35)">
        <BieuTuongKhu ten={ten} />
      </g>
    </g>
  );
};
