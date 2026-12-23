/* Bộ vẽ "giàu chi tiết" dùng chung cho bốn khe V038: người hoàn chỉnh (đứng, ngồi, nằm), phòng ở, phòng bệnh, đường phố,
   bóng mềm, hạt bụi bay, thẻ thông tin có biểu tượng, nhãn "Hình minh hoạ".
   Gradient dùng chung (id bắt đầu bằng "vg-") khai một lần trong <DefsGiau/> (NenGiay của ve-chung.tsx đã vẽ sẵn); mọi <svg> cùng trang dùng được.
   Mọi vật vẽ quanh gốc (0, 0), đặt bằng <g transform="translate(x y) scale(s)">. Không dùng ngẫu nhiên thật: hạt giả ngẫu nhiên theo seed. */
import type {ReactNode} from 'react';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {CAM, CHU_PHU, DO, FONT, KEM, NAVY, XANH_LA, hien, nay, an} from './ve-chung';

export const DA_NGUOI = '#f4cfae';
export const DA_TOI = '#e2b08a';
export const TOC_NAU = '#4b3022';
export const TOC_BAC = '#d5d0ca';
export const VIEN_NGUOI = '#5a3d2b';
export const CHU_MINH_HOA = 'Hình minh hoạ';

/** Hạt giả ngẫu nhiên 0..1 theo số nguyên */
export const ngau = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/* ---------- gradient dùng chung ---------- */
export const DefsGiau = () => (
  <defs>
    <radialGradient id="vg-bong" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#3a2614" stopOpacity={0.34} />
      <stop offset="60%" stopColor="#3a2614" stopOpacity={0.14} />
      <stop offset="100%" stopColor="#3a2614" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="vg-sang" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#fff" stopOpacity={0.55} />
      <stop offset="100%" stopColor="#fff" stopOpacity={0} />
    </linearGradient>
    <linearGradient id="vg-toi" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#000" stopOpacity={0} />
      <stop offset="100%" stopColor="#000" stopOpacity={0.18} />
    </linearGradient>
    <radialGradient id="vg-den-am" cx="50%" cy="0%" r="100%">
      <stop offset="0%" stopColor="#ffe3a8" stopOpacity={0.75} />
      <stop offset="100%" stopColor="#ffe3a8" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="vg-hao-quang" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#fff6dc" stopOpacity={0.95} />
      <stop offset="100%" stopColor="#fff6dc" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="vg-troi-toi" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#2c4a73" />
      <stop offset="55%" stopColor="#7b6f9c" />
      <stop offset="100%" stopColor="#f0a77e" />
    </linearGradient>
    <linearGradient id="vg-troi-ngay" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#9cc9ea" />
      <stop offset="100%" stopColor="#e6f2f8" />
    </linearGradient>
    <linearGradient id="vg-go" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#d6a26b" />
      <stop offset="100%" stopColor="#b9834f" />
    </linearGradient>
    <linearGradient id="vg-san" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#d9b98f" />
      <stop offset="100%" stopColor="#c59c6c" />
    </linearGradient>
    <radialGradient id="vg-tia-sang" cx="0%" cy="0%" r="100%">
      <stop offset="0%" stopColor="#fff" stopOpacity={0.5} />
      <stop offset="100%" stopColor="#fff" stopOpacity={0} />
    </radialGradient>
  </defs>
);

/** Bóng mềm hình elip dưới chân vật */
export const Bong = ({x = 0, y = 0, rx = 80, ry = 16, op = 1}: {x?: number; y?: number; rx?: number; ry?: number; op?: number}) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#vg-bong)" opacity={op} />
);

/** Hạt bụi/hạt sáng bay chậm lên trong vùng (x0..x1, y0..y1) */
export const Bui = ({t, so = 18, x0 = 0, x1 = 1920, y0 = 120, y1 = 1000, mau = '#fff', r = 4, op = 0.55, seed = 0, toc = 14}: {t: number; so?: number; x0?: number; x1?: number; y0?: number; y1?: number; mau?: string; r?: number; op?: number; seed?: number; toc?: number}) => (
  <g>
    {Array.from({length: so}, (_, i) => {
      const a = ngau(i + seed * 31);
      const b = ngau(i * 3 + 7 + seed * 17);
      const c = ngau(i * 5 + 3 + seed * 13);
      const h = y1 - y0;
      const y = y1 - ((((b * h + t * toc * (0.6 + c)) % h) + h) % h);
      const x = x0 + a * (x1 - x0) + 18 * Math.sin(t * 0.5 + i);
      const nhay = 0.5 + 0.5 * Math.sin(t * (0.8 + c) + i);
      return <circle key={i} cx={x} cy={y} r={r * (0.5 + c)} fill={mau} opacity={op * (0.35 + 0.65 * nhay)} />;
    })}
  </g>
);

/* ---------- người ---------- */
export type Toc = 'nam' | 'nu' | 'ong' | 'ba' | 'tre';
export type NetMat = 'binh' | 'vui' | 'lo' | 'met' | 'dau' | 'noi' | 'nham';
export type DangNguoi = {
  /** góc cánh tay trên (độ, 0 buông, 90 dang ngang, 180 thẳng lên) và góc gập khuỷu (độ, cộng thêm, dương là gập lên/ra) */
  tayT?: [number, number];
  tayP?: [number, number];
};

const rad = (d: number) => (d * Math.PI) / 180;
const VAI_Y = -382;
const VAI_X = 58;
const L_TREN = 102;
const L_DUOI = 96;

/** Vị trí khuỷu và bàn tay (toạ độ cục bộ của NguoiDung, s = 1, đứng). side -1: tay bên trái màn hình */
export const viTriTay = (side: -1 | 1, [a, b]: [number, number], ha = 0) => {
  const sx = side * VAI_X;
  const sy = VAI_Y + ha;
  const ex = sx + side * L_TREN * Math.sin(rad(a));
  const ey = sy + L_TREN * Math.cos(rad(a));
  const hx = ex + side * L_DUOI * Math.sin(rad(a + b));
  const hy = ey + L_DUOI * Math.cos(rad(a + b));
  return {sx, sy, ex, ey, hx, hy};
};

const Tay = ({side, goc, ao, da, daiTay, ha}: {side: -1 | 1; goc: [number, number]; ao: string; da: string; daiTay: boolean; ha: number}) => {
  const {sx, sy, ex, ey, hx, hy} = viTriTay(side, goc, ha);
  // cổ tay lùi một chút khỏi bàn tay
  const cx = ex + (hx - ex) * 0.86;
  const cy = ey + (hy - ey) * 0.86;
  const gocBan = Math.atan2(hy - ey, hx - ex);
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M ${sx} ${sy} L ${ex} ${ey} L ${cx} ${cy}`} stroke={VIEN_NGUOI} strokeWidth={daiTay ? 37 : 33} opacity={0.22} />
      <path d={`M ${sx} ${sy} L ${ex} ${ey}`} stroke={ao} strokeWidth={34} />
      <path d={`M ${ex} ${ey} L ${cx} ${cy}`} stroke={daiTay ? ao : da} strokeWidth={daiTay ? 30 : 25} />
      {daiTay && <path d={`M ${cx - (hx - ex) * 0.06} ${cy - (hy - ey) * 0.06} L ${cx} ${cy}`} stroke="#000" strokeOpacity={0.12} strokeWidth={31} />}
      {/* nếp gấp tay áo ở khuỷu */}
      <path d={`M ${ex - 9} ${ey - 4} Q ${ex} ${ey + 5} ${ex + 9} ${ey - 4}`} stroke="#000" strokeOpacity={0.14} strokeWidth={3.5} />
      {/* bàn tay: lòng + ngón cái */}
      <g transform={`translate(${hx} ${hy}) rotate(${(gocBan * 180) / Math.PI - 90})`}>
        <path d="M -14 -8 C -16 6, -12 20, 0 22 C 12 20, 16 6, 14 -8 C 10 -14, -10 -14, -14 -8 Z" fill={da} stroke={DA_TOI} strokeWidth={3} />
        <path d={`M ${side * 12} -4 C ${side * 22} 0, ${side * 22} 10, ${side * 14} 12`} stroke={DA_TOI} strokeWidth={3} fill={da} />
        <path d="M -6 12 L -6 19 M 0 13 L 0 21 M 6 12 L 6 19" stroke={DA_TOI} strokeWidth={2} opacity={0.6} />
      </g>
    </g>
  );
};

/** Đầu người (tâm gốc 0,0; rx 50, ry 56). `xe` 0..1: nửa mặt bên trái màn hình xệ (mí sụp, khoé miệng trễ). */
export const DauNguoi = ({toc = 'nam', mat = 'binh', xe = 0, da = DA_NGUOI, kinh = false, mauToc}: {toc?: Toc; mat?: NetMat; xe?: number; da?: string; kinh?: boolean; mauToc?: string}) => {
  const x = smooth(clamp01(xe));
  const mt = mauToc ?? (toc === 'ong' || toc === 'ba' ? TOC_BAC : TOC_NAU);
  const nham = mat === 'nham' || mat === 'met';
  return (
    <g>
      {/* tóc sau (nữ, bà) */}
      {(toc === 'nu' || toc === 'tre') && <path d="M -62 -10 C -70 -70, -40 -96, 0 -96 C 40 -96, 70 -70, 62 -10 C 64 30, 56 56, 46 64 L -46 64 C -56 56, -64 30, -62 -10 Z" fill={mt} />}
      {toc === 'ba' && <circle cx={0} cy={-72} r={26} fill={mt} stroke="#bdb6ae" strokeWidth={3} />}
      {/* tai */}
      <ellipse cx={-50} cy={4} rx={11} ry={16} fill={da} stroke={DA_TOI} strokeWidth={3} />
      <ellipse cx={50} cy={4} rx={11} ry={16} fill={da} stroke={DA_TOI} strokeWidth={3} />
      {/* mặt */}
      <path d="M -50 -8 C -52 -60, 52 -60, 50 -8 C 50 34, 28 58, 0 58 C -28 58, -50 34, -50 -8 Z" fill={da} stroke={DA_TOI} strokeWidth={3} />
      <path d="M 50 -8 C 50 34, 28 58, 0 58 C 22 46, 40 24, 42 -10 Z" fill="#000" opacity={0.06} />
      {/* má hồng */}
      <ellipse cx={-28} cy={22} rx={11} ry={7} fill="#f29b8f" opacity={0.35} />
      <ellipse cx={28} cy={22} rx={11} ry={7} fill="#f29b8f" opacity={0.35} />
      {/* mắt */}
      {nham ? (
        <g stroke="#3b2a20" strokeWidth={4} strokeLinecap="round" fill="none">
          <path d={`M -28 ${2 + 3 * x} Q -20 ${7 + 3 * x} -12 ${2 + 2 * x}`} />
          <path d="M 12 2 Q 20 7 28 2" />
        </g>
      ) : mat === 'dau' ? (
        <g stroke="#3b2a20" strokeWidth={4} strokeLinecap="round" fill="none">
          <path d="M -29 -4 L -14 2 L -29 8" />
          <path d="M 29 -4 L 14 2 L 29 8" />
        </g>
      ) : (
        <g>
          <ellipse cx={-20} cy={2 + 3 * x} rx={6.5} ry={8 - 4 * x} fill="#2e2119" />
          <ellipse cx={20} cy={2} rx={6.5} ry={8} fill="#2e2119" />
          <circle cx={-18} cy={-1 + 3 * x} r={2.2} fill="#fff" opacity={1 - x} />
          <circle cx={22} cy={-1} r={2.2} fill="#fff" />
          {x > 0.05 && <path d={`M -30 ${-6 + 3 * x} Q -20 ${-2 + 4 * x} -10 ${-6 + 3 * x}`} stroke={DA_TOI} strokeWidth={3} fill={da} opacity={x} />}
        </g>
      )}
      {/* mày */}
      <g stroke={toc === 'ong' || toc === 'ba' ? '#a59d95' : '#3b2a20'} strokeWidth={4.5} strokeLinecap="round" fill="none">
        <path d={mat === 'lo' || mat === 'dau' ? `M -32 ${-12 + 4 * x} Q -22 ${-20 + 4 * x} -10 ${-16 + 3 * x}` : `M -32 ${-14 + 5 * x} Q -21 ${-21 + 5 * x} -10 ${-15 + 4 * x}`} />
        <path d={mat === 'lo' || mat === 'dau' ? 'M 10 -16 Q 22 -20 32 -12' : 'M 10 -15 Q 21 -21 32 -14'} />
      </g>
      {/* mũi */}
      <path d="M -2 8 Q -7 22 0 25 Q 5 26 7 23" stroke={DA_TOI} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      {/* miệng */}
      {mat === 'noi' ? (
        <ellipse cx={0} cy={39} rx={11} ry={8} fill="#8c3b34" />
      ) : mat === 'lo' || mat === 'dau' || mat === 'met' ? (
        <path d={`M -14 ${42 + 6 * x} Q 0 ${34 + 2 * x} 14 42`} stroke="#8c3b34" strokeWidth={4.5} fill="none" strokeLinecap="round" />
      ) : mat === 'vui' ? (
        <path d={`M -17 ${33 + 14 * x} Q ${-2} ${50 + 4 * x} 17 ${33 - 2 * x} Q 0 ${40 + 4 * x} -17 ${33 + 14 * x} Z`} fill="#8c3b34" stroke="#8c3b34" strokeWidth={3} strokeLinejoin="round" />
      ) : (
        <path d={`M -15 ${36 + 13 * x} Q ${-2} ${46 + 3 * x} 15 ${35 - 3 * x}`} stroke="#8c3b34" strokeWidth={4.5} fill="none" strokeLinecap="round" />
      )}
      {/* tóc trước */}
      {toc === 'nam' && <path d="M -52 -6 C -60 -60, -26 -80, 6 -76 C 40 -76, 60 -52, 52 -6 C 48 -30, 36 -44, 14 -46 C -6 -38, -30 -42, -44 -30 C -48 -22, -50 -14, -52 -6 Z" fill={mt} />}
      {toc === 'ong' && (
        <g>
          <path d="M -52 -2 C -56 -40, -44 -58, -28 -60 C -40 -44, -44 -24, -46 -2 Z M 52 -2 C 56 -40, 44 -58, 28 -60 C 40 -44, 44 -24, 46 -2 Z" fill={mt} />
          <path d="M -30 -56 C -10 -66, 10 -66, 30 -56" stroke={mt} strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      )}
      {(toc === 'nu' || toc === 'tre') && <path d="M -54 -4 C -58 -62, 58 -66, 54 -4 C 40 -36, 10 -44, -10 -30 C -26 -40, -44 -28, -54 -4 Z" fill={mt} />}
      {toc === 'ba' && <path d="M -54 -2 C -58 -62, 58 -66, 54 -2 C 44 -34, 18 -44, 0 -40 C -18 -44, -44 -34, -54 -2 Z" fill={mt} stroke="#bdb6ae" strokeWidth={3} />}
      {/* ánh tóc */}
      {toc !== 'ong' && <path d="M -26 -52 Q -6 -62 18 -56" stroke="#fff" strokeOpacity={0.25} strokeWidth={5} fill="none" strokeLinecap="round" />}
      {kinh && (
        <g fill="none" stroke="#5a4a3e" strokeWidth={3.5}>
          <rect x={-36} y={-10} width={30} height={22} rx={8} />
          <rect x={6} y={-10} width={30} height={22} rx={8} />
          <path d="M -6 0 H 6" />
        </g>
      )}
    </g>
  );
};

/**
 * Người đứng hoặc ngồi, nhìn thẳng. Gốc ở giữa hai bàn chân (mặt đất). Cao khoảng 520 khi đứng (s = 1).
 * `ngoi`: thân hạ 70, đùi ngắn lại (nhìn từ trước). `tayT`/`tayP`: [góc vai, góc khuỷu] (xem viTriTay).
 * `children` vẽ sau cùng (đồ cầm tay, ký hiệu) trong toạ độ cục bộ.
 */
export const NguoiDung = ({
  s = 1, ao = '#7fa7d4', quan = '#4f5d75', giay = '#3a3330', da = DA_NGUOI, toc = 'nam', mat = 'binh', xe = 0, kinh = false, mauToc,
  tayT = [8, 6], tayP = [8, 6], daiTay = false, ngoi = false, nghieng = 0, dauNghieng = 0, tho = 0, vay = false, children,
}: {
  s?: number; ao?: string; quan?: string; giay?: string; da?: string; toc?: Toc; mat?: NetMat; xe?: number; kinh?: boolean; mauToc?: string;
  tayT?: [number, number]; tayP?: [number, number]; daiTay?: boolean; ngoi?: boolean; nghieng?: number; dauNghieng?: number; tho?: number; vay?: boolean; children?: ReactNode;
}) => {
  const ha = ngoi ? 70 : 0;
  const phong = 1 + 0.012 * tho; // thở: ngực phồng rất nhẹ
  return (
    <g transform={`scale(${s}) rotate(${nghieng} 0 0)`}>
      <Bong x={0} y={4} rx={ngoi ? 120 : 96} ry={18} />
      {/* chân */}
      {ngoi ? (
        <g>
          <path d="M -54 -168 C -60 -140, -58 -128, -50 -118 L -10 -118 C -6 -132, -6 -152, -8 -168 Z" fill={quan} />
          <path d="M 54 -168 C 60 -140, 58 -128, 50 -118 L 10 -118 C 6 -132, 6 -152, 8 -168 Z" fill={quan} />
          <path d="M -48 -124 L -44 -20 L -16 -20 L -14 -124 Z M 48 -124 L 44 -20 L 16 -20 L 14 -124 Z" fill={quan} />
          <path d="M -48 -124 L -44 -20 L -36 -20 L -38 -124 Z M 48 -124 L 44 -20 L 36 -20 L 38 -124 Z" fill="#000" opacity={0.1} />
        </g>
      ) : vay ? (
        <g>
          <path d="M -40 -150 L -36 -22 L -16 -22 L -14 -150 Z M 40 -150 L 36 -22 L 16 -22 L 14 -150 Z" fill={da} stroke={DA_TOI} strokeWidth={2} />
          <path d="M -60 -240 L 60 -240 L 78 -120 C 40 -110, -40 -110, -78 -120 Z" fill={quan} />
          <path d="M -20 -232 L -32 -122 M 20 -232 L 32 -122" stroke="#000" strokeOpacity={0.12} strokeWidth={4} />
        </g>
      ) : (
        <g>
          <path d="M -58 -236 L -52 -22 L -10 -22 L -4 -200 L 4 -200 L 10 -22 L 52 -22 L 58 -236 Z" fill={quan} />
          <path d="M 58 -236 L 52 -22 L 36 -22 L 40 -230 Z" fill="#000" opacity={0.1} />
          <path d="M -30 -180 Q -28 -110 -31 -40 M 30 -180 Q 28 -110 31 -40" stroke="#000" strokeOpacity={0.12} strokeWidth={3} fill="none" />
        </g>
      )}
      {/* giày */}
      <path d="M -60 -24 C -64 -2, -58 4, -30 4 L -8 4 C -6 -10, -8 -20, -12 -26 Z" fill={giay} />
      <path d="M 60 -24 C 64 -2, 58 4, 30 4 L 8 4 C 6 -10, 8 -20, 12 -26 Z" fill={giay} />
      <path d="M -54 -16 Q -40 -22 -22 -18 M 54 -16 Q 40 -22 22 -18" stroke="#fff" strokeOpacity={0.25} strokeWidth={3} fill="none" />
      <g transform={`translate(0 ${ha})`}>
        {/* thân áo */}
        <g transform={`translate(0 ${VAI_Y}) scale(${phong}) translate(0 ${-VAI_Y})`}>
          <path d="M -66 -378 C -80 -372, -84 -350, -80 -320 L -70 -232 C -40 -222, 40 -222, 70 -232 L 80 -320 C 84 -350, 80 -372, 66 -378 C 40 -392, -40 -392, -66 -378 Z" fill={ao} />
          <path d="M 66 -378 C 80 -372, 84 -350, 80 -320 L 70 -232 C 58 -228, 48 -226, 40 -226 L 52 -330 Z" fill="#000" opacity={0.1} />
          <path d="M -66 -378 C -40 -392, 40 -392, 66 -378 C 40 -380, -40 -380, -66 -378 Z" fill="#fff" opacity={0.2} />
          {/* cổ áo */}
          <path d="M -26 -388 L 0 -354 L 26 -388 C 14 -380, -14 -380, -26 -388 Z" fill={da} />
          <path d="M -30 -390 L -4 -352 L -18 -344 L -40 -384 Z M 30 -390 L 4 -352 L 18 -344 L 40 -384 Z" fill={ao} stroke="#000" strokeOpacity={0.15} strokeWidth={2.5} />
          <circle cx={0} cy={-330} r={3.5} fill="#000" opacity={0.25} />
          <circle cx={0} cy={-298} r={3.5} fill="#000" opacity={0.25} />
          <circle cx={0} cy={-266} r={3.5} fill="#000" opacity={0.25} />
          {/* nếp áo */}
          <path d="M -46 -300 Q -36 -280 -44 -256 M 40 -290 Q 30 -270 38 -248 M -20 -244 Q 0 -238 22 -246" stroke="#000" strokeOpacity={0.12} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </g>
        {/* cổ */}
        <path d="M -15 -420 L -15 -386 C -8 -380, 8 -380, 15 -386 L 15 -420 Z" fill={da} />
        <path d="M -15 -400 C -6 -392, 6 -392, 15 -400 L 15 -386 C 8 -380, -8 -380, -15 -386 Z" fill="#000" opacity={0.08} />
        <Tay side={-1} goc={tayT} ao={ao} da={da} daiTay={daiTay} ha={0} />
        <Tay side={1} goc={tayP} ao={ao} da={da} daiTay={daiTay} ha={0} />
        <g transform={`translate(0 -470) rotate(${dauNghieng})`}>
          <DauNguoi toc={toc} mat={mat} xe={xe} da={da} kinh={kinh} mauToc={mauToc} />
        </g>
        {children}
      </g>
    </g>
  );
};

/** Giường nhìn nghiêng (đầu giường bên trái), mặt nệm ở y = 0, dài ~ 640 */
export const Giuong = ({dai = 640, mauKhung = '#b9834f', mauNem = '#f6efe2'}: {dai?: number; mauKhung?: string; mauNem?: string}) => (
  <g>
    <Bong x={dai / 2} y={176} rx={dai * 0.6} ry={22} />
    <rect x={-30} y={-150} width={34} height={326} rx={12} fill={mauKhung} />
    <rect x={-22} y={-140} width={6} height={300} rx={3} fill="#fff" opacity={0.18} />
    <rect x={dai - 6} y={-40} width={30} height={216} rx={12} fill={mauKhung} />
    <rect x={0} y={44} width={dai} height={46} rx={10} fill={mauKhung} />
    <rect x={0} y={44} width={dai} height={10} rx={5} fill="#fff" opacity={0.18} />
    <rect x={16} y={88} width={22} height={88} rx={6} fill={mauKhung} />
    <rect x={dai - 40} y={88} width={22} height={88} rx={6} fill={mauKhung} />
    <rect x={0} y={-8} width={dai} height={58} rx={18} fill={mauNem} stroke="#e3d6bf" strokeWidth={4} />
    <path d={`M 10 38 H ${dai - 10}`} stroke="#e3d6bf" strokeWidth={3} />
  </g>
);

/**
 * Người nằm trên giường (đặt cùng gốc với <Giuong/>): `tuThe` 'ngua' (nằm ngửa, đầu kê gối cao) hoặc 'nghieng' (nằm nghiêng an toàn, mặt quay ra ngoài).
 * `tho` (giây) làm chăn phồng nhẹ theo nhịp thở. Có chăn, gối, nếp gấp, tay đặt trên chăn.
 */
export const NguoiNam = ({t = 0, tuThe = 'ngua', dai = 640, ao = '#a9cfa4', chan = '#8fb3d9', toc = 'ong' as Toc, mat = 'nham' as NetMat, xe = 0, dauCao = 1}: {t?: number; tuThe?: 'ngua' | 'nghieng'; dai?: number; ao?: string; chan?: string; toc?: Toc; mat?: NetMat; xe?: number; dauCao?: number}) => {
  const th = 1 + 0.025 * Math.sin(t * 1.6);
  const gNang = 26 * dauCao; // gối kê cao
  return (
    <g>
      {/* gối (hai lớp khi đầu cao) */}
      <path d={`M 6 ${-6 - gNang} C 4 ${-40 - gNang}, 150 ${-44 - gNang}, 162 ${-14 - gNang} C 166 ${2 - gNang}, 150 6, 120 4 L 20 4 C 6 2, 4 -2, 6 ${-6 - gNang} Z`} fill="#fffaf2" stroke="#e3d6bf" strokeWidth={4} />
      {dauCao > 0.3 && <path d="M 10 -4 C 8 -30, 150 -34, 166 -8 C 170 4, 150 8, 120 6 L 20 6 Z" fill="#f8f1e4" stroke="#e3d6bf" strokeWidth={4} />}
      {tuThe === 'ngua' ? (
        <g>
          {/* thân dưới chăn */}
          <g transform={`translate(0 0)`}>
            <path d={`M 120 ${-6 - gNang * 0.5} C 160 ${-70 * th - gNang * 0.4}, 330 ${-74 * th}, 420 ${-46 * th} C 480 ${-40 * th}, 520 ${-60}, ${dai - 70} -70 C ${dai - 30} -74, ${dai - 18} -40, ${dai - 20} 0 L 120 6 Z`} fill={chan} />
            <path d={`M 120 ${-6 - gNang * 0.5} C 160 ${-70 * th - gNang * 0.4}, 330 ${-74 * th}, 420 ${-46 * th} L 420 -20 C 330 -40, 200 -30, 130 -4 Z`} fill="#fff" opacity={0.14} />
            <g stroke="#000" strokeOpacity={0.13} strokeWidth={4} fill="none" strokeLinecap="round">
              <path d="M 220 -40 Q 260 -20 300 -36" />
              <path d="M 380 -34 Q 420 -12 460 -30" />
              <path d={`M ${dai - 120} -50 Q ${dai - 100} -24 ${dai - 70} -40`} />
            </g>
            {/* mép chăn gấp */}
            <path d={`M 128 ${-30 - gNang * 0.6} C 150 ${-74 * th - gNang * 0.3}, 180 ${-76 * th - gNang * 0.2}, 206 ${-66 * th}`} stroke="#fffaf2" strokeWidth={20} strokeLinecap="round" fill="none" />
            {/* vai + áo */}
            <path d={`M 100 ${-30 - gNang} C 110 ${-66 - gNang}, 150 ${-74 - gNang * 0.6}, 170 ${-56 * th - gNang * 0.4} L 150 ${-24 - gNang * 0.4} Z`} fill={ao} />
            {/* tay đặt trên chăn */}
            <path d={`M 160 ${-60 * th - gNang * 0.3} C 200 ${-80 * th}, 250 ${-78 * th}, 290 ${-70 * th}`} stroke={ao} strokeWidth={30} strokeLinecap="round" fill="none" />
            <path d={`M 286 ${-70 * th} L 316 ${-70 * th}`} stroke={DA_NGUOI} strokeWidth={24} strokeLinecap="round" />
            <ellipse cx={330} cy={-68 * th} rx={18} ry={13} fill={DA_NGUOI} stroke={DA_TOI} strokeWidth={3} />
          </g>
          {/* đầu nghiêng trên gối, mặt hướng lên-phải */}
          <g transform={`translate(70 ${-62 - gNang}) rotate(-62) scale(0.92)`}>
            <DauNguoi toc={toc} mat={mat} xe={xe} />
          </g>
        </g>
      ) : (
        <g>
          {/* nằm nghiêng: lưng về phía sau, đầu gối co, chăn phủ đến hông */}
          <path d={`M 140 -10 C 150 ${-96 * th}, 300 ${-110 * th}, 380 ${-84 * th} C 440 ${-64 * th}, 470 -40, 500 -60 C 560 -96, ${dai - 30} -70, ${dai - 24} -10 L 140 6 Z`} fill={chan} />
          <path d={`M 140 -10 C 150 ${-96 * th}, 300 ${-110 * th}, 380 ${-84 * th} L 380 -50 C 300 -66, 200 -50, 150 -6 Z`} fill="#fff" opacity={0.14} />
          <g stroke="#000" strokeOpacity={0.13} strokeWidth={4} fill="none" strokeLinecap="round">
            <path d="M 250 -70 Q 290 -44 330 -64" />
            <path d="M 520 -64 Q 550 -36 590 -50" />
          </g>
          <path d={`M 104 -40 C 110 ${-100 * th}, 170 ${-118 * th}, 220 ${-100 * th} L 200 -20 Z`} fill={ao} />
          {/* tay trên co ra trước, bàn tay đặt dưới má */}
          <path d={`M 200 ${-94 * th} C 170 -60, 140 -40, 116 -36`} stroke={ao} strokeWidth={30} strokeLinecap="round" fill="none" />
          <ellipse cx={104} cy={-34} rx={18} ry={13} fill={DA_NGUOI} stroke={DA_TOI} strokeWidth={3} />
          <g transform={`translate(66 ${-58 - gNang * 0.6}) rotate(-80) scale(0.92)`}>
            <DauNguoi toc={toc} mat={mat} xe={xe} />
          </g>
        </g>
      )}
    </g>
  );
};

/* ---------- bối cảnh ---------- */
/** Phòng trong nhà phủ cả khung: tường, chân tường, sàn gỗ phối cảnh, cửa sổ có rèm, đèn treo hắt sáng, tranh, cây. `san` là y mép sàn. */
export const Phong = ({t = 0, buoi = 'toi', tuong = '#f3e2c7', san = 760, cuaSo = {x: 1380, y: 210, w: 380, h: 330}, den = 960, tranh = true, cay = true, dongHo = false, mo = 0}: {t?: number; buoi?: 'toi' | 'ngay'; tuong?: string; san?: number; cuaSo?: {x: number; y: number; w: number; h: number} | null; den?: number | null; tranh?: boolean; cay?: boolean; dongHo?: boolean; mo?: number}) => (
  <g>
    <rect x={0} y={0} width={1920} height={san} fill={tuong} />
    {/* giấy dán tường sọc nhạt */}
    <g opacity={0.35}>
      {Array.from({length: 25}, (_, i) => (
        <rect key={i} x={i * 80} y={0} width={36} height={san} fill="#fff" opacity={0.25} />
      ))}
    </g>
    <rect x={0} y={0} width={1920} height={san} fill="url(#vg-toi)" opacity={0.6} />
    {/* ốp chân tường */}
    <rect x={0} y={san - 120} width={1920} height={120} fill="#e6cda6" />
    <rect x={0} y={san - 124} width={1920} height={10} fill="#d4b588" />
    <rect x={0} y={san - 12} width={1920} height={12} fill="#c9a679" />
    {/* sàn gỗ phối cảnh */}
    <rect x={0} y={san} width={1920} height={1080 - san} fill="url(#vg-san)" />
    <g stroke="#b88d5d" strokeWidth={3} opacity={0.55}>
      {Array.from({length: 17}, (_, i) => {
        const x0 = -200 + i * 145;
        const x1 = 960 + (x0 - 960) * 1.9;
        return <line key={i} x1={x0} y1={san} x2={x1} y2={1080} />;
      })}
      {[0.22, 0.5, 0.82].map((u, i) => (
        <line key={`n${i}`} x1={0} y1={san + (1080 - san) * u} x2={1920} y2={san + (1080 - san) * u} opacity={0.5} />
      ))}
    </g>
    {cuaSo && (
      <g transform={`translate(${cuaSo.x} ${cuaSo.y})`}>
        <rect x={-14} y={-14} width={cuaSo.w + 28} height={cuaSo.h + 28} rx={10} fill="#fff8ec" stroke="#d9c4a2" strokeWidth={5} />
        <rect x={0} y={0} width={cuaSo.w} height={cuaSo.h} fill={buoi === 'toi' ? 'url(#vg-troi-toi)' : 'url(#vg-troi-ngay)'} />
        {buoi === 'toi' ? (
          <g>
            <circle cx={cuaSo.w * 0.72} cy={cuaSo.h * 0.26} r={26} fill="#fff4d6" />
            <circle cx={cuaSo.w * 0.72 + 10} cy={cuaSo.h * 0.26 - 8} r={22} fill="#3d5680" opacity={0.95} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={i} cx={cuaSo.w * ngau(i + 3)} cy={cuaSo.h * 0.5 * ngau(i + 9)} r={2.5} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />
            ))}
            {/* nhà xa có đèn */}
            <path d={`M 0 ${cuaSo.h} V ${cuaSo.h * 0.7} H ${cuaSo.w * 0.2} V ${cuaSo.h * 0.6} H ${cuaSo.w * 0.38} V ${cuaSo.h * 0.76} H ${cuaSo.w * 0.6} V ${cuaSo.h * 0.66} H ${cuaSo.w * 0.82} V ${cuaSo.h * 0.74} H ${cuaSo.w} V ${cuaSo.h} Z`} fill="#3a3f5e" />
            {[0.06, 0.26, 0.3, 0.46, 0.66, 0.72, 0.88].map((u, i) => (
              <rect key={i} x={cuaSo.w * u} y={cuaSo.h * (0.8 + 0.06 * (i % 2))} width={12} height={14} fill="#ffd98a" opacity={0.85} />
            ))}
          </g>
        ) : (
          <g>
            <circle cx={cuaSo.w * 0.78} cy={cuaSo.h * 0.24} r={30} fill="#fff4c4" />
            <g fill="#fff" opacity={0.9}>
              <ellipse cx={cuaSo.w * 0.3 + 12 * Math.sin(t * 0.2)} cy={cuaSo.h * 0.3} rx={60} ry={18} />
              <ellipse cx={cuaSo.w * 0.36 + 12 * Math.sin(t * 0.2)} cy={cuaSo.h * 0.26} rx={34} ry={18} />
            </g>
            <path d={`M 0 ${cuaSo.h} C ${cuaSo.w * 0.3} ${cuaSo.h * 0.72}, ${cuaSo.w * 0.6} ${cuaSo.h * 0.82}, ${cuaSo.w} ${cuaSo.h * 0.7} V ${cuaSo.h} Z`} fill="#9cc68f" />
          </g>
        )}
        <rect x={cuaSo.w / 2 - 5} y={0} width={10} height={cuaSo.h} fill="#fff8ec" />
        <rect x={0} y={cuaSo.h / 2 - 5} width={cuaSo.w} height={10} fill="#fff8ec" />
        <path d={`M 10 10 L ${cuaSo.w * 0.35} 10 L 10 ${cuaSo.h * 0.4} Z`} fill="#fff" opacity={0.2} />
        {/* rèm */}
        <path d={`M -40 -30 C 0 ${cuaSo.h * 0.3}, -20 ${cuaSo.h * 0.7}, 10 ${cuaSo.h + 40} L -60 ${cuaSo.h + 40} L -60 -30 Z`} fill="#d98c6c" />
        <path d={`M ${cuaSo.w + 40} -30 C ${cuaSo.w} ${cuaSo.h * 0.3}, ${cuaSo.w + 20} ${cuaSo.h * 0.7}, ${cuaSo.w - 10} ${cuaSo.h + 40} L ${cuaSo.w + 60} ${cuaSo.h + 40} L ${cuaSo.w + 60} -30 Z`} fill="#d98c6c" />
        <path d={`M -48 0 Q -34 ${cuaSo.h * 0.5} -40 ${cuaSo.h + 30} M ${cuaSo.w + 48} 0 Q ${cuaSo.w + 34} ${cuaSo.h * 0.5} ${cuaSo.w + 40} ${cuaSo.h + 30}`} stroke="#000" strokeOpacity={0.12} strokeWidth={5} fill="none" />
        <rect x={-80} y={-40} width={cuaSo.w + 160} height={14} rx={7} fill="#8a6a4a" />
        {/* bậu cửa */}
        <rect x={-24} y={cuaSo.h + 12} width={cuaSo.w + 48} height={16} rx={6} fill="#f2e3c9" stroke="#d9c4a2" strokeWidth={3} />
      </g>
    )}
    {tranh && (
      <g transform="translate(260 250)">
        <rect x={-110} y={-80} width={220} height={160} rx={8} fill="#8a6a4a" />
        <rect x={-96} y={-66} width={192} height={132} fill="#eaf1e4" />
        <path d="M -96 66 L -40 0 L 0 40 L 40 -16 L 96 66 Z" fill="#9cc68f" />
        <circle cx={50} cy={-34} r={14} fill="#f6c86a" />
      </g>
    )}
    {dongHo && (
      <g transform="translate(760 220)">
        <circle r={56} fill="#fffaf2" stroke="#8a6a4a" strokeWidth={8} />
        {Array.from({length: 12}, (_, i) => (
          <line key={i} x1={0} y1={-44} x2={0} y2={-38} stroke={NAVY} strokeWidth={4} transform={`rotate(${i * 30})`} />
        ))}
        <line x1={0} y1={0} x2={0} y2={-26} stroke={NAVY} strokeWidth={6} strokeLinecap="round" transform="rotate(200)" />
        <line x1={0} y1={0} x2={0} y2={-40} stroke={DO} strokeWidth={3} strokeLinecap="round" transform={`rotate(${t * 6})`} />
      </g>
    )}
    {cay && (
      <g transform={`translate(${cuaSo ? cuaSo.x - 150 : 1700} ${san + 20})`}>
        <Bong x={0} y={10} rx={70} ry={12} />
        <path d="M -40 -70 L 40 -70 L 30 6 L -30 6 Z" fill="#c4704f" />
        <rect x={-46} y={-80} width={92} height={16} rx={6} fill="#d98463" />
        {[-40, -18, 0, 20, 42].map((g, i) => (
          <path key={i} d={`M 0 -80 Q ${g * 1.2} ${-170 - 30 * ngau(i)} ${g * 2.4 + 4 * Math.sin(t * 0.9 + i)} ${-210 - 40 * ngau(i + 2)}`} stroke="#5f9a5a" strokeWidth={10} fill="none" strokeLinecap="round" />
        ))}
        {[-40, -18, 0, 20, 42].map((g, i) => (
          <ellipse key={`l${i}`} cx={g * 2.4 + 4 * Math.sin(t * 0.9 + i)} cy={-214 - 40 * ngau(i + 2)} rx={30} ry={14} fill={i % 2 ? '#7fb36f' : '#6aa35f'} transform={`rotate(${g} ${g * 2.4} ${-214 - 40 * ngau(i + 2)})`} />
        ))}
      </g>
    )}
    {den !== null && den !== undefined && (
      <g>
        <path d={`M ${den - 420} ${san + 120} L ${den - 70} 196 L ${den + 70} 196 L ${den + 420} ${san + 120} Z`} fill="url(#vg-den-am)" opacity={0.55 + 0.05 * Math.sin(t * 3)} />
        <line x1={den} y1={0} x2={den} y2={150} stroke="#6b5440" strokeWidth={4} />
        <path d={`M ${den - 80} 200 C ${den - 70} 150, ${den + 70} 150, ${den + 80} 200 Z`} fill="#e9a45a" />
        <path d={`M ${den - 80} 200 H ${den + 80}`} stroke="#c9843e" strokeWidth={6} strokeLinecap="round" />
        <ellipse cx={den} cy={204} rx={26} ry={10} fill="#fff2c4" />
      </g>
    )}
    {mo > 0 && <rect x={0} y={0} width={1920} height={1080} fill={KEM} opacity={mo} />}
  </g>
);

/** Phòng bệnh viện / khoa cấp cứu phủ cả khung: tường xanh nhạt, màn hình theo dõi có nhịp tim chạy, cột truyền dịch, rèm, biển chữ thập. */
export const PhongBenh = ({t = 0, san = 780, mo = 0, manHinhX = 1500}: {t?: number; san?: number; mo?: number; manHinhX?: number}) => {
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const u = i / 60;
    const pha = (u * 3 - t * 0.8) % 1;
    const p = ((pha % 1) + 1) % 1;
    const y = p > 0.42 && p < 0.46 ? -34 : p > 0.46 && p < 0.5 ? 22 : p > 0.5 && p < 0.53 ? -8 : 0;
    pts.push(`${(u * 220).toFixed(1)},${y}`);
  }
  return (
    <g>
      <rect x={0} y={0} width={1920} height={san} fill="#e4efe9" />
      <rect x={0} y={0} width={1920} height={san} fill="url(#vg-toi)" opacity={0.5} />
      <rect x={0} y={san - 160} width={1920} height={18} fill="#cfe0d8" />
      <rect x={0} y={san} width={1920} height={1080 - san} fill="#d7dcd6" />
      <g stroke="#c3c9c2" strokeWidth={3}>
        {Array.from({length: 13}, (_, i) => (
          <line key={i} x1={i * 160} y1={san} x2={960 + (i * 160 - 960) * 1.8} y2={1080} />
        ))}
      </g>
      {/* thanh rèm + rèm */}
      <rect x={60} y={60} width={1800} height={10} rx={5} fill="#b7c4cc" />
      <path d="M 80 70 C 100 300, 70 500, 110 720 L 230 720 C 210 500, 240 300, 220 70 Z" fill="#a9cfd6" />
      <path d="M 120 80 Q 140 400 130 710 M 180 80 Q 160 400 190 710" stroke="#000" strokeOpacity={0.1} strokeWidth={5} fill="none" />
      {/* biển chữ thập */}
      <g transform="translate(420 200)">
        <rect x={-60} y={-60} width={120} height={120} rx={18} fill="#fff" stroke="#cfdcd6" strokeWidth={5} />
        <path d="M -14 -40 H 14 V -14 H 40 V 14 H 14 V 40 H -14 V 14 H -40 V -14 H -14 Z" fill={DO} />
      </g>
      {/* màn hình theo dõi trên giá */}
      <g transform={`translate(${manHinhX} 230)`}>
        <rect x={-14} y={110} width={28} height={70} fill="#9aa7b5" />
        <rect x={-140} y={-100} width={280} height={210} rx={18} fill="#2d3f55" />
        <rect x={-124} y={-84} width={248} height={160} rx={8} fill="#13283d" />
        <g transform="translate(-110 -20)">
          <polyline points={pts.join(' ')} fill="none" stroke="#5fe08f" strokeWidth={4} strokeLinejoin="round" />
        </g>
        <rect x={-110} y={20} width={80} height={10} rx={5} fill="#5fb7e0" opacity={0.8} />
        <rect x={-110} y={40} width={120} height={10} rx={5} fill="#f0c777" opacity={0.8} />
        <circle cx={100} cy={92} r={7} fill={0.5 + 0.5 * Math.sin(t * 6) > 0.5 ? '#5fe08f' : '#2e6b48'} />
      </g>
      {/* cột truyền dịch */}
      <g transform="translate(1760 0)">
        <rect x={-4} y={140} width={8} height={san - 140} fill="#9aa7b5" />
        <path d="M -40 140 H 40" stroke="#9aa7b5" strokeWidth={6} strokeLinecap="round" />
        <rect x={-30} y={150} width={44} height={80} rx={14} fill="#e6f3fb" stroke="#9fc5dc" strokeWidth={4} />
        <rect x={-26} y={190} width={36} height={36} rx={10} fill="#bfe0f2" />
        <path d={`M -8 230 Q -40 ${400} -60 ${san - 100}`} stroke="#bcd6e6" strokeWidth={4} fill="none" />
        <path d={`M -60 ${san} L 0 ${san - 20} L 60 ${san}`} stroke="#9aa7b5" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
      {mo > 0 && <rect x={0} y={0} width={1920} height={1080} fill={KEM} opacity={mo} />}
    </g>
  );
};

/** Đường phố phủ cả khung: trời, nhà xa hai lớp (trôi thị sai theo `t*toc`), hàng cây, vỉa hè, mặt đường có vạch chạy. `duong` là y mép trên mặt đường. */
export const PhoXa = ({t = 0, toc = 60, duong = 700, buoi = 'ngay', mo = 0}: {t?: number; toc?: number; duong?: number; buoi?: 'ngay' | 'toi'; mo?: number}) => {
  const d1 = (t * toc * 0.2) % 480;
  const d2 = (t * toc * 0.5) % 360;
  const d3 = (t * toc) % 160;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={duong} fill={buoi === 'toi' ? 'url(#vg-troi-toi)' : 'url(#vg-troi-ngay)'} />
      {buoi === 'ngay' && (
        <g fill="#fff" opacity={0.85}>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${((300 + i * 700 - t * 8) % 2200 + 2200) % 2200 - 140} ${150 + 60 * i})`}>
              <ellipse rx={90} ry={24} />
              <ellipse cx={-30} cy={-18} rx={44} ry={26} />
              <ellipse cx={30} cy={-12} rx={36} ry={20} />
            </g>
          ))}
        </g>
      )}
      {/* nhà xa (lớp 1) */}
      <g transform={`translate(${-d1} 0)`} fill={buoi === 'toi' ? '#4a5078' : '#c9d6e3'}>
        {Array.from({length: 7}, (_, i) => {
          const h = 160 + 140 * ngau(i + 1);
          return <rect key={i} x={i * 480 * 0.6} y={duong - 60 - h} width={200} height={h + 60} />;
        })}
      </g>
      {/* nhà gần (lớp 2) có cửa sổ */}
      <g transform={`translate(${-d2} 0)`}>
        {Array.from({length: 9}, (_, i) => {
          const h = 140 + 120 * ngau(i + 11);
          const w = 220 + 60 * ngau(i + 5);
          const mau = ['#f1d3b3', '#e8c4a0', '#f3e1c4', '#dfc0a6'][i % 4];
          const x = i * 360 * 0.75;
          return (
            <g key={i}>
              <rect x={x} y={duong - 40 - h} width={w} height={h + 40} fill={buoi === 'toi' ? '#5b5170' : mau} />
              <rect x={x - 8} y={duong - 48 - h} width={w + 16} height={14} fill={buoi === 'toi' ? '#463e5a' : '#c98f6a'} />
              {Array.from({length: Math.floor(h / 70)}, (_, r) =>
                [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={x + 24 + c * ((w - 48) / 3)} y={duong - 20 - h + 24 + r * 70} width={(w - 48) / 3 - 22} height={36} rx={4} fill={buoi === 'toi' ? (ngau(i * 7 + r * 3 + c) > 0.4 ? '#ffd98a' : '#3d3650') : '#a9cbe0'} opacity={0.9} />),
              )}
            </g>
          );
        })}
      </g>
      {/* hàng cây và cột đèn */}
      <g transform={`translate(${-d2} 0)`}>
        {Array.from({length: 9}, (_, i) => (
          <g key={i} transform={`translate(${i * 300 + 120} ${duong - 10})`}>
            <rect x={-8} y={-110} width={16} height={110} fill="#8a6a4a" />
            <circle cx={0} cy={-150} r={62} fill="#7fb36f" />
            <circle cx={-34} cy={-120} r={40} fill="#6aa35f" />
            <circle cx={36} cy={-124} r={42} fill="#8cc07a" />
          </g>
        ))}
      </g>
      {/* vỉa hè + đường */}
      <rect x={0} y={duong - 12} width={1920} height={40} fill="#d9cdbb" />
      <rect x={0} y={duong + 26} width={1920} height={210} fill="#7d838e" />
      <rect x={0} y={duong + 26} width={1920} height={10} fill="#5d626d" />
      <g transform={`translate(${-d3} 0)`}>
        {Array.from({length: 14}, (_, i) => (
          <rect key={i} x={i * 160} y={duong + 126} width={90} height={12} rx={6} fill="#f2ead8" />
        ))}
      </g>
      {/* vỉa hè gần (sáng, để phụ đề đáy khung luôn dễ đọc) */}
      <rect x={0} y={duong + 236} width={1920} height={1080 - duong - 236} fill="#e9dfcd" />
      <rect x={0} y={duong + 236} width={1920} height={14} fill="#cdbfa8" />
      <g transform={`translate(${-d3} 0)`} stroke="#d8cbb4" strokeWidth={3}>
        {Array.from({length: 14}, (_, i) => (
          <line key={i} x1={i * 160} y1={duong + 250} x2={i * 160 - 40} y2={1080} />
        ))}
      </g>
      {mo > 0 && <rect x={0} y={0} width={1920} height={1080} fill={KEM} opacity={mo} />}
    </g>
  );
};

/* ---------- thẻ thông tin ---------- */
/**
 * Thẻ thông tin hoàn chỉnh (HTML): dải màu đầu thẻ có biểu tượng tròn, tiêu đề, các dòng có chấm màu; bóng mềm; hiện bằng nảy từ `at`.
 * `bieuTuong` là nội dung SVG vẽ quanh gốc trong hộp 100x100 (viewBox -50..50). `cam`: kiểu "đừng làm" (viền đỏ, dải đỏ).
 */
export const TheThongTin = ({t, at, x, y, w, tieuDe, dong = [], mau = NAVY, bieuTuong, cam = false, an: anLuc, coTieuDe = 44, coDong = 36, children}: {t: number; at: number; x: number; y: number; w: number; tieuDe: string; dong?: {text: string; at?: number; mau?: string}[]; mau?: string; bieuTuong?: ReactNode; cam?: boolean; an?: number; coTieuDe?: number; coDong?: number; children?: ReactNode}) => {
  const s = nay(t, at, 0.5);
  const op = hien(t, at, 0.3) * (anLuc !== undefined ? an(t, anLuc) : 1);
  if (op <= 0) return null;
  const mauDai = cam ? DO : mau;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: op, transform: `translateY(${16 * (1 - s)}px) scale(${0.9 + 0.1 * s})`, transformOrigin: '50% 30%', fontFamily: FONT}}>
      <div style={{background: '#fffdf8', borderRadius: 30, boxShadow: '0 22px 44px rgba(90,61,34,0.18), 0 3px 0 rgba(90,61,34,0.06)', border: `3px solid ${cam ? '#f0b7ae' : '#efe2cb'}`, overflow: 'hidden'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '20px 28px', background: `linear-gradient(90deg, ${mauDai}, ${mauDai}dd)`}}>
          {bieuTuong && (
            <svg width={76} height={76} viewBox="-50 -50 100 100" style={{flex: 'none', background: '#fffdf8', borderRadius: 999, boxShadow: '0 4px 10px rgba(0,0,0,0.15)'}}>
              {bieuTuong}
            </svg>
          )}
          <div style={{fontSize: coTieuDe, fontWeight: 900, color: '#fff', lineHeight: 1.15}}>{tieuDe}</div>
        </div>
        {(dong.some((d) => d.at === undefined || t >= d.at) || children) && (
          <div style={{padding: '22px 30px 26px'}}>
            {dong.map((d, i) => {
              const p = d.at !== undefined ? hien(t, d.at, 0.35) : 1;
              if (p <= 0) return null; // dòng chưa tới lượt không chiếm chỗ (thẻ lớn dần theo lời)
              return (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: i === 0 ? 0 : 14, opacity: p, transform: `translateX(${14 * (1 - p)}px)`}}>
                  <div style={{width: 16, height: 16, borderRadius: 99, background: d.mau ?? mauDai, flex: 'none'}} />
                  <div style={{fontSize: coDong, fontWeight: 800, color: d.mau ?? NAVY, lineHeight: 1.2}}>{d.text}</div>
                </div>
              );
            })}
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

/** Nhãn nhỏ "Hình minh hoạ" (góc dưới trái vùng hình mặc định) */
export const NhanMinhHoa = ({t, at, x = 70, y = 880, text = CHU_MINH_HOA}: {t: number; at: number; x?: number; y?: number; text?: string}) => {
  const op = hien(t, at, 0.4);
  if (op <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontWeight: 700, fontStyle: 'italic', fontSize: 26, color: CHU_PHU, opacity: op * 0.85, background: 'rgba(255,250,242,0.75)', padding: '4px 14px', borderRadius: 10}}>
      {text}
    </div>
  );
};

/** Bệ tròn mềm dưới một vật (đĩa sáng + bóng), làm "sân khấu" cho vật đứng giữa khung */
export const Be = ({x = 0, y = 0, r = 260, mau = '#fff3df', op = 1}: {x?: number; y?: number; r?: number; mau?: string; op?: number}) => (
  <g opacity={op}>
    <ellipse cx={x} cy={y + 10} rx={r} ry={r * 0.2} fill="url(#vg-bong)" />
    <ellipse cx={x} cy={y} rx={r * 0.92} ry={r * 0.16} fill={mau} />
    <ellipse cx={x} cy={y - 4} rx={r * 0.8} ry={r * 0.12} fill="#fff" opacity={0.35} />
  </g>
);

/** Quầng sáng mềm sau vật chính */
export const HaoQuang = ({x = 0, y = 0, r = 300, op = 0.8}: {x?: number; y?: number; r?: number; op?: number}) => <circle cx={x} cy={y} r={r} fill="url(#vg-hao-quang)" opacity={op} />;

