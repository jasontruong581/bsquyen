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

/** Não nhìn nghiêng (rộng khoảng 400, cao khoảng 330) + thân não. `xam` 0..1: vùng phía sau chỗ tắc nhạt dần thành xám. */
export const Nao = ({s = 1, xam = 0, op = 1}: {s?: number; xam?: number; op?: number}) => (
  <g transform={`scale(${s})`} opacity={op}>
    <path d="M 20 105 C 22 150, 60 160, 78 150 C 80 130, 70 112, 50 100 Z" fill={NAO_DAM} />
    <path
      d="M -190 20 C -222 -45, -190 -130, -112 -146 C -72 -184, 22 -190, 78 -158 C 142 -164, 205 -112, 192 -42 C 218 2, 198 66, 152 82 C 142 130, 78 142, 44 114 C 12 146, -52 140, -78 108 C -134 124, -190 86, -190 20 Z"
      fill={NAO_HONG}
      stroke={NAO_DAM}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    {xam > 0 && (
      <path d="M 62 -156 C 142 -164, 205 -112, 192 -42 C 218 2, 198 66, 152 82 C 140 40, 110 -20, 62 -156 Z" fill={NAO_XAM} opacity={xam} />
    )}
    <g fill="none" stroke={NAO_DAM} strokeWidth={6} strokeLinecap="round">
      <path d="M -150 -20 C -120 -60, -90 -40, -70 -80" />
      <path d="M -60 -120 C -30 -90, -10 -110, 20 -80 C 40 -60, 70 -90, 100 -60" />
      <path d="M -140 60 C -100 30, -70 60, -30 20 C 0 -10, 30 30, 70 0" />
      <path d="M 90 -110 C 120 -80, 150 -100, 165 -60" />
      <path d="M 100 30 C 130 50, 150 20, 170 40" />
    </g>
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
export const MachNao = ({t = 0, chay = 1, tac = -1, diemTac = 0.7, w = 22}: {t?: number; chay?: number; tac?: number; diemTac?: number; w?: number}) => (
  <g>
    {NHANH_MACH.map((p, i) => (
      <path key={i} d={duongD(p)} fill="none" stroke="#f0a59b" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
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
    <g fill="none" stroke="#d96a5f" strokeWidth={4} strokeLinecap="round">
      <path d="M -18 -8 C -6 -20, 10 -16, 16 -6" />
      <path d="M -14 14 C 0 24, 20 20, 26 8" />
    </g>
  </g>
);

/** Mạch máu bị vỡ: đoạn mạch có khe nứt và máu tràn ra (vệt đỏ lan ra, `p` 0..1) */
export const MachVo = ({p = 1, w = 26, dai = 260}: {p?: number; w?: number; dai?: number}) => {
  const lan = smooth(p);
  return (
    <g>
      <path d={`M ${-dai / 2} 0 L ${-30} 0`} stroke="#f0a59b" strokeWidth={w} strokeLinecap="round" fill="none" />
      <path d={`M ${30} 0 L ${dai / 2} 0`} stroke="#f0a59b" strokeWidth={w} strokeLinecap="round" fill="none" />
      <path d="M -30 0 L -14 -10 L 0 6 L 14 -8 L 30 0" stroke={KEM} strokeWidth={6} fill="none" strokeLinejoin="round" opacity={0.9} />
      <g opacity={lan}>
        <path d="M -40 10 C -90 70, -30 130, 20 110 C 80 130, 120 60, 60 14 C 40 30, -10 30, -40 10 Z" fill={MAU_MAU} transform={`scale(${0.5 + 0.5 * lan}) translate(0 ${20 * (1 - lan)})`} />
        <circle cx={-70} cy={140} r={9} fill={MAU_MAU} />
        <circle cx={10} cy={165} r={7} fill={MAU_MAU} />
        <circle cx={90} cy={130} r={8} fill={MAU_MAU} />
      </g>
    </g>
  );
};
