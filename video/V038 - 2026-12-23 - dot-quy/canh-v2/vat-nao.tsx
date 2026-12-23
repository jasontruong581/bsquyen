/* Vật vẽ dùng chung của V038 (đột quỵ): não nhìn nghiêng, cây mạch máu, hạt máu chạy theo mạch, cục máu đông, mạch vỡ.
   Mọi vật vẽ quanh gốc (0, 0), đặt bằng <g transform="translate(x y) scale(s)">. Không mặt, không mắt (quy tắc kênh cho vi khuẩn/virus; ở đây là cơ quan).
   Hình đơn giản, tô phẳng, màu theo bảng ấm của ve-chung.tsx. */
import {smooth, clamp01} from '../../src/dai/the-gioi';
import {KEM} from './ve-chung';

export const NAO_HONG = '#f3b4a8';
export const NAO_DAM = '#e58f84';
export const NAO_XAM = '#b9b2a8';
export const MAU_MAU = '#d9483b';
export const MAU_MAU_TOI = '#a8322b';

/** Đường gấp khúc: điểm ở tỉ lệ u (0..1) theo độ dài */
export const diemTrenDuong = (pts: [number, number][], u: number): [number, number] => {
  const dai: number[] = [];
  let tong = 0;
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    dai.push(d);
    tong += d;
  }
  let con = clamp01(u) * tong;
  for (let i = 0; i < dai.length; i++) {
    if (con <= dai[i] || i === dai.length - 1) {
      const r = dai[i] === 0 ? 0 : Math.min(1, con / dai[i]);
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * r, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * r];
    }
    con -= dai[i];
  }
  return pts[pts.length - 1];
};

const duongD = (pts: [number, number][]) => pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ');

const NAO_VIEN =
  'M -190 20 C -222 -45, -190 -130, -112 -146 C -72 -184, 22 -190, 78 -158 C 142 -164, 205 -112, 192 -42 C 218 2, 198 66, 152 82 C 142 130, 78 142, 44 114 C 12 146, -52 140, -78 108 C -134 124, -190 86, -190 20 Z';

/** Các rãnh (sulci) của đại não, nhìn nghiêng (trước = trái). Rãnh đầu là rãnh bên (Sylvius), thứ hai là rãnh trung tâm: vẽ đậm hơn. */
const RANH = [
  'M -160 52 C -110 30, -50 14, 10 -6 C 44 -18, 78 -8, 104 -32',
  'M 22 -184 C 2 -142, 22 -112, -4 -72 C -18 -44, -8 -24, -24 0',
  'M -32 -178 C -52 -140, -30 -110, -56 -72 C -66 -52, -60 -32, -72 -12',
  'M 62 -172 C 46 -140, 66 -110, 42 -72 C 32 -52, 42 -32, 28 -18',
  'M -172 -36 C -142 -58, -122 -38, -102 -68 C -92 -88, -112 -108, -92 -130',
  'M -136 -112 C -116 -92, -152 -72, -124 -50',
  'M -186 8 C -162 -2, -142 -12, -118 -2',
  'M 92 -148 C 122 -120, 100 -100, 132 -80 C 150 -66, 140 -40, 166 -30',
  'M 112 -58 C 92 -38, 122 -20, 102 2',
  'M 172 -12 C 186 10, 170 30, 184 52',
  'M -134 82 C -92 62, -62 82, -22 62 C 10 46, 40 62, 72 42',
  'M -92 112 C -62 96, -32 112, 0 96',
  'M -62 -150 C -42 -130, -72 -120, -52 -100',
  'M 140 -112 C 152 -96, 136 -86, 152 -70',
  'M -162 -82 C -150 -70, -170 -56, -156 -44',
  'M -98 -24 C -80 -40, -100 -52, -84 -66',
  'M 70 -120 C 84 -104, 72 -92, 86 -80',
];

/** Não nhìn nghiêng (rộng khoảng 400, cao khoảng 330) + tiểu não + thân não, có rãnh hai tông, ánh sáng trên trái, bóng dưới.
 *  `xam` 0..1: vùng phía sau chỗ tắc nhạt dần thành xám. Hình minh hoạ, không mặt. */
export const Nao = ({s = 1, xam = 0, op = 1}: {s?: number; xam?: number; op?: number}) => (
  <g transform={`scale(${s})`} opacity={op}>
    <defs>
      <clipPath id="vn-clip-nao">
        <path d={NAO_VIEN} />
      </clipPath>
      <radialGradient id="vn-sang-nao" cx="30%" cy="22%" r="70%">
        <stop offset="0%" stopColor="#fff" stopOpacity={0.5} />
        <stop offset="55%" stopColor="#fff" stopOpacity={0} />
      </radialGradient>
      <linearGradient id="vn-bong-nao" x1="0" y1="0" x2="0" y2="1">
        <stop offset="50%" stopColor="#a8433a" stopOpacity={0} />
        <stop offset="100%" stopColor="#a8433a" stopOpacity={0.28} />
      </linearGradient>
    </defs>
    <ellipse cx={0} cy={200} rx={190} ry={22} fill="url(#vg-bong)" />
    {/* thân não */}
    <path d="M 22 96 C 18 150, 28 190, 38 222 L 78 222 C 72 182, 82 140, 74 100 Z" fill={NAO_DAM} />
    <path d="M 58 104 C 62 150, 58 190, 64 222 L 78 222 C 72 182, 82 140, 74 100 Z" fill="#000" opacity={0.1} />
    <path d="M 30 140 Q 50 146 72 140 M 34 176 Q 54 182 74 176" stroke="#c96f64" strokeWidth={3} fill="none" opacity={0.7} />
    {/* tiểu não (phía sau, dưới) */}
    <path d="M 70 96 C 86 70, 150 62, 186 76 C 206 96, 188 136, 150 142 C 112 148, 76 132, 70 96 Z" fill="#eea295" stroke={NAO_DAM} strokeWidth={5} />
    <g stroke="#d97f73" strokeWidth={3} fill="none" strokeLinecap="round">
      <path d="M 92 112 C 120 104, 160 104, 192 98" />
      <path d="M 96 124 C 124 118, 160 118, 186 114" />
      <path d="M 110 134 C 130 130, 156 130, 176 126" />
    </g>
    {/* đại não */}
    <path d={NAO_VIEN} fill={NAO_HONG} />
    <g clipPath="url(#vn-clip-nao)">
      <path d="M -220 -200 L -60 -200 C -80 -100, -120 0, -220 60 Z" fill="#f6c0b4" opacity={0.6} />
      {xam > 0 && <path d="M 62 -156 C 142 -164, 205 -112, 192 -42 C 218 2, 198 66, 152 82 C 140 40, 110 -20, 62 -156 Z" fill={NAO_XAM} opacity={xam} />}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {RANH.map((d, i) => (
          <g key={i}>
            <path d={d} stroke="#fbd6cc" strokeWidth={i < 2 ? 6 : 4} transform="translate(-2 -3)" opacity={0.9} />
            <path d={d} stroke={NAO_DAM} strokeWidth={i < 2 ? 7.5 : 5.5} />
          </g>
        ))}
      </g>
      <rect x={-230} y={-200} width={460} height={360} fill="url(#vn-sang-nao)" />
      <rect x={-230} y={-200} width={460} height={360} fill="url(#vn-bong-nao)" />
    </g>
    <path d={NAO_VIEN} fill="none" stroke={NAO_DAM} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

/** Cây mạch máu lên não: thân từ cổ (dưới) và ba nhánh vào não. Toạ độ cùng hệ với <Nao/> (đặt cùng gốc). */
export const NHANH_MACH: [number, number][][] = [
  [[30, 330], [30, 230], [20, 150], [-10, 90], [-60, 40]], // nhánh trái: thân chính vào giữa não
  [[30, 330], [30, 230], [40, 150], [80, 90], [120, 20]], // nhánh phải
  [[20, 150], [10, 60], [20, -30], [0, -110]], // nhánh lên đỉnh
];

/**
 * Mạch máu + hạt máu chạy. `t` giây (để chạy), `chay` 0..1 độ dòng chảy (0 = đứng yên, hạt dừng và nhạt), `tac` nhánh bị tắc (chỉ số, -1 = không).
 * Dòng chảy qua mọi nhánh; nhánh bị tắc dừng ở điểm `diemTac` (0..1) của nhánh đó.
 */
/** Nhánh nhỏ toả ra từ mạch chính: [chỉ số nhánh, vị trí u trên nhánh, góc lệch (độ), độ dài] */
const NHANH_NHO: [number, number, number, number][] = [
  [0, 0.62, -50, 70], [0, 0.8, 40, 60], [0, 0.95, -30, 54], [0, 0.95, 50, 48],
  [1, 0.62, 55, 64], [1, 0.8, -40, 60], [1, 0.95, 40, 52], [1, 0.95, -55, 46],
  [2, 0.45, -60, 58], [2, 0.7, 55, 56], [2, 0.95, -40, 46], [2, 0.95, 40, 44],
];

export const MachNao = ({t = 0, chay = 1, tac = -1, diemTac = 0.7, w = 22, chiTiet = true}: {t?: number; chay?: number; tac?: number; diemTac?: number; w?: number; chiTiet?: boolean}) => (
  <g>
    {chiTiet &&
      NHANH_NHO.map(([i, u, lech, dai], k) => {
        const p = NHANH_MACH[i];
        const [x, y] = diemTrenDuong(p, u);
        const [x2, y2] = diemTrenDuong(p, Math.min(1, u + 0.04));
        const huong = Math.atan2(y2 - y, x2 - x) + (lech * Math.PI) / 180;
        const ex = x + dai * Math.cos(huong);
        const ey = y + dai * Math.sin(huong);
        const mx = x + dai * 0.5 * Math.cos(huong) + 10 * Math.sin(k);
        const my = y + dai * 0.5 * Math.sin(huong) + 10 * Math.cos(k);
        const sauTac = i === tac && u > diemTac;
        return (
          <g key={`n${k}`} fill="none" strokeLinecap="round">
            <path d={`M ${x} ${y} Q ${mx} ${my} ${ex} ${ey}`} stroke={sauTac ? '#c9bfb6' : '#c9675d'} strokeWidth={w * 0.42} />
            <path d={`M ${x} ${y} Q ${mx} ${my} ${ex} ${ey}`} stroke={sauTac ? '#ddd5cd' : '#f0a59b'} strokeWidth={w * 0.26} />
          </g>
        );
      })}
    {NHANH_MACH.map((p, i) => (
      <path key={`v${i}`} d={duongD(p)} fill="none" stroke="#c9675d" strokeWidth={w + 7} strokeLinecap="round" strokeLinejoin="round" />
    ))}
    {NHANH_MACH.map((p, i) => (
      <path key={i} d={duongD(p)} fill="none" stroke="#f0a59b" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    ))}
    {NHANH_MACH.map((p, i) => (
      <path key={`s${i}`} d={duongD(p)} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={w * 0.22} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${-w * 0.18} ${-w * 0.12})`} />
    ))}
    {NHANH_MACH.map((p, i) => {
      const hat = [0, 1, 2, 3, 4].map((k) => {
        const u = (((t * 0.32 + k / 5 + i * 0.13) % 1) + 1) % 1;
        const gioiHan = i === tac ? diemTac : 1;
        const uu = i === tac ? Math.min(u, gioiHan) : u;
        const [x, y] = diemTrenDuong(p, uu);
        const dung = i === tac && u >= gioiHan;
        return <circle key={k} cx={x} cy={y} r={w * 0.32} fill={MAU_MAU} opacity={dung ? 0.85 : 0.3 + 0.7 * chay} />;
      });
      return <g key={i}>{hat}</g>;
    })}
  </g>
);

/** Cục máu đông (khối sẫm nhiều nốt), `p` 0..1 độ hiện */
export const CucMau = ({s = 1, p = 1}: {s?: number; p?: number}) => (
  <g transform={`scale(${s * (0.6 + 0.4 * smooth(p))})`} opacity={smooth(p)}>
    <path d="M -34 -6 C -38 -30, -6 -42, 14 -30 C 38 -34, 52 -6, 38 14 C 40 36, 6 46, -10 34 C -34 38, -46 14, -34 -6 Z" fill={MAU_MAU_TOI} stroke="#7d2420" strokeWidth={4} />
    {/* hồng cầu bị kẹt (đĩa lõm) */}
    {[[-16, -16, 20], [14, -14, -30], [-20, 14, 50], [16, 16, 10], [0, 0, -60]].map(([x, y, g], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${g})`}>
        <ellipse rx={10} ry={7} fill="#d9483b" stroke="#8f2a24" strokeWidth={2} />
        <ellipse rx={4.5} ry={3} fill="#a8322b" />
      </g>
    ))}
    {/* sợi fibrin đan lưới */}
    <g fill="none" stroke="#f3d6c4" strokeWidth={2.2} strokeLinecap="round" opacity={0.85}>
      <path d="M -34 -12 C -10 -2, 10 -26, 40 -4" />
      <path d="M -30 20 C -6 4, 14 30, 36 10" />
      <path d="M -8 -36 C -2 -10, -18 12, -4 38" />
      <path d="M 20 -32 C 10 -6, 28 12, 12 36" />
    </g>
    <path d="M -24 -22 C -14 -32, 4 -34, 12 -28" stroke="#fff" strokeOpacity={0.4} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

/** Mạch máu bị vỡ: đoạn mạch có khe nứt và máu tràn ra (vệt đỏ lan ra, `p` 0..1) */
export const MachVo = ({p = 1, w = 26, dai = 260}: {p?: number; w?: number; dai?: number}) => {
  const lan = smooth(p);
  return (
    <g>
      <g opacity={lan}>
        <path d="M -40 10 C -90 70, -30 130, 20 110 C 80 130, 120 60, 60 14 C 40 30, -10 30, -40 10 Z" fill="#e7756a" opacity={0.45} transform={`scale(${0.6 + 0.6 * lan}) translate(0 ${10 * (1 - lan)})`} />
        <path d="M -40 10 C -90 70, -30 130, 20 110 C 80 130, 120 60, 60 14 C 40 30, -10 30, -40 10 Z" fill={MAU_MAU} stroke={MAU_MAU_TOI} strokeWidth={4} transform={`scale(${0.5 + 0.5 * lan}) translate(0 ${20 * (1 - lan)})`} />
        <path d="M -30 40 C -20 60, 0 70, 20 64" stroke="#fff" strokeOpacity={0.35} strokeWidth={5} fill="none" strokeLinecap="round" transform={`scale(${0.5 + 0.5 * lan})`} />
        <circle cx={-70} cy={140} r={9} fill={MAU_MAU} />
        <circle cx={10} cy={165} r={7} fill={MAU_MAU} />
        <circle cx={90} cy={130} r={8} fill={MAU_MAU} />
        <circle cx={-30} cy={150} r={5} fill={MAU_MAU} />
      </g>
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${(sd * dai) / 2} 0 L ${sd * 30} 0`} stroke="#c9675d" strokeWidth={w + 7} strokeLinecap="round" fill="none" />
          <path d={`M ${(sd * dai) / 2} 0 L ${sd * 30} 0`} stroke="#f0a59b" strokeWidth={w} strokeLinecap="round" fill="none" />
          <path d={`M ${(sd * dai) / 2} ${-w * 0.2} L ${sd * 34} ${-w * 0.2}`} stroke="#fff" strokeOpacity={0.35} strokeWidth={w * 0.2} strokeLinecap="round" fill="none" />
        </g>
      ))}
      <path d="M -30 0 L -14 -10 L 0 6 L 14 -8 L 30 0" stroke="#8f2a24" strokeWidth={5} fill="none" strokeLinejoin="round" opacity={0.9} />
    </g>
  );
};
