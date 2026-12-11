/* Biểu tượng phẳng cho khe D (Chương 6 lịch khám/lời khuyên, Chương 7 dấu hiệu/việc cần làm). Mỗi biểu tượng vẽ quanh gốc (0, 0) trong hộp khoảng 100 x 100, nét navy, tô phẳng.
   Không dùng hình người đau đớn, không máu, không kim: bộ này chỉ có đồ vật và ký hiệu. Cỡ: bọc trong <g transform="scale(k)">. */
import type {ReactNode} from 'react';
import {MAU_TG} from '../../src/dai/the-gioi';

const N = MAU_TG.navy;
const NET = {stroke: N, strokeWidth: 4.5, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
const NET_MANH = {stroke: N, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;
export const CAM_DAT = MAU_TG.camDat;
export const XANH_LA = '#2e7d5b';

/* ---------- Chương 6: lịch khám và lời khuyên ---------- */
export const IconMat = () => (
  <g>
    <path d="M -46 0 C -22 -34 22 -34 46 0 C 22 34 -22 34 -46 0 Z" fill="#fff" {...NET} />
    <circle r={17} fill="#1f6fb8" {...NET} />
    <circle r={6.5} fill={N} />
    <circle cx={-5} cy={-6} r={3.2} fill="#fff" />
  </g>
);
/** tờ xét nghiệm có giọt (kiểm tra thận bằng xét nghiệm) */
export const IconXetNghiem = () => (
  <g>
    <rect x={-32} y={-44} width={64} height={88} rx={9} fill="#fff" {...NET} />
    <rect x={-14} y={-52} width={28} height={16} rx={6} fill="#f08a4b" {...NET} />
    <path d="M -18 -18 H 18 M -18 -4 H 6" {...NET_MANH} />
    <path d="M 0 8 C 14 22 18 30 8 38 C -2 42 -14 38 -12 28 C -10 22 -4 16 0 8 Z" fill="#ffb020" {...NET_MANH} />
  </g>
);
/** giày (kiểm tra bàn chân) */
export const IconBanChan = () => (
  <g>
    <path d="M -46 24 V 6 C -46 -2 -38 -6 -28 -8 L -14 -34 C -10 -42 0 -42 4 -34 L 8 -20 C 20 -14 40 -10 46 2 V 24 Z" fill="#7db7e8" {...NET} />
    <rect x={-48} y={22} width={96} height={12} rx={6} fill="#fff" {...NET} />
    <path d="M -12 -22 L 0 -14 M -4 -10 L 8 -2" {...NET_MANH} />
  </g>
);
/** đồng hồ đo huyết áp */
export const IconHuyetAp = () => (
  <g>
    <circle r={40} fill="#fff" {...NET} />
    <path d="M -28 18 A 34 34 0 0 1 28 18" fill="none" stroke="#2e9e6b" strokeWidth={9} strokeLinecap="round" />
    <path d="M 10 -26 A 34 34 0 0 1 28 18" fill="none" stroke="#f08a4b" strokeWidth={9} strokeLinecap="round" />
    <path d="M 0 6 L 14 -16" {...NET} />
    <circle r={6} cy={6} fill={N} />
  </g>
);
/** giọt mỡ (theo dõi mỡ máu) */
export const IconMoMau = () => (
  <g>
    <path d="M 0 -44 C 20 -16 34 -2 34 14 C 34 32 18 42 0 42 C -18 42 -34 32 -34 14 C -34 -2 -20 -16 0 -44 Z" fill="#f6d77a" {...NET} />
    <path d="M -16 8 Q -10 -2 -4 8 T 8 8 T 20 8" fill="none" {...NET_MANH} />
    <path d="M -18 -2 C -16 -12 -10 -20 -6 -26" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
  </g>
);
/** tấm khiên có dấu cộng (tiêm chủng = bảo vệ, không vẽ kim) */
export const IconKhien = () => (
  <g>
    <path d="M 0 -46 L 38 -32 V 2 C 38 24 20 38 0 46 C -20 38 -38 24 -38 2 V -32 Z" fill="#7db7e8" {...NET} />
    <path d="M -6 -22 H 6 V -6 H 22 V 6 H 6 V 22 H -6 V 6 H -22 V -6 H -6 Z" fill="#fff" {...NET_MANH} />
  </g>
);
/** nôi (thai kỳ) */
export const IconNoi = () => (
  <g>
    <path d="M -44 -4 H 44 C 44 24 24 38 0 38 C -24 38 -44 24 -44 -4 Z" fill="#f4c7b8" {...NET} />
    <path d="M -34 -4 C -34 -30 -14 -42 0 -42 C 14 -42 34 -30 34 -4" fill="#fff4dc" {...NET} />
    <path d="M -50 42 C -30 50 30 50 50 42" fill="none" {...NET} />
    <circle cx={0} cy={-18} r={9} fill="#f6d9b0" {...NET_MANH} />
  </g>
);
/** biển cấm thuốc lá */
export const IconCamHut = () => (
  <g>
    <circle r={42} fill="#fff" {...NET} />
    <rect x={-28} y={-2} width={44} height={13} rx={3} fill="#f3d9a4" {...NET_MANH} />
    <rect x={8} y={-2} width={13} height={13} fill="#f08a4b" {...NET_MANH} />
    <path d="M 24 -2 C 28 -12 20 -16 26 -26 M 32 -2 C 36 -12 28 -16 34 -26" fill="none" {...NET_MANH} />
    <path d="M -30 -30 L 30 30" stroke={CAM_DAT} strokeWidth={7} strokeLinecap="round" />
  </g>
);

/* ---------- Chương 7: dấu hiệu hạ đường huyết ---------- */
/** rung (run): khung máy rung với vạch zigzag hai bên */
export const IconRun = () => (
  <g>
    <rect x={-20} y={-34} width={40} height={68} rx={9} fill="#fff" {...NET} />
    <path d="M -10 -22 H 10" {...NET_MANH} />
    <circle cy={24} r={4} fill={N} />
    <path d="M -34 -22 L -42 -10 L -34 2 L -42 14 L -34 26 M 34 -22 L 42 -10 L 34 2 L 42 14 L 34 26" fill="none" stroke={CAM_DAT} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
/** vã mồ hôi: ba giọt */
export const IconMoHoi = () => (
  <g>
    {[
      [0, -4, 1],
      [-30, 14, 0.62],
      [30, 18, 0.62],
    ].map(([x, y, k], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
        <path d="M 0 -40 C 18 -14 30 -2 30 14 C 30 30 16 40 0 40 C -16 40 -30 30 -30 14 C -30 -2 -18 -14 0 -40 Z" fill="#7db7e8" {...NET} strokeWidth={NET.strokeWidth / k} />
        <path d="M -14 4 C -14 -6 -8 -14 -4 -20" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.75} />
      </g>
    ))}
  </g>
);
/** đói: đĩa trống và cái nĩa */
export const IconDoi = () => (
  <g>
    <circle cx={10} r={30} fill="#fff" {...NET} />
    <circle cx={10} r={18} fill="none" stroke="#d9cfb8" strokeWidth={3} />
    <path d="M -42 -30 V -6 M -34 -30 V -6 M -26 -30 V -6 M -42 -6 H -26 M -34 -6 V 32" fill="none" {...NET} />
  </g>
);
/** bồn chồn: nét xoáy zigzag */
export const IconBonChon = () => (
  <g>
    <path d="M -42 22 L -24 -22 L -6 22 L 12 -22 L 30 22 L 42 -10" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -42 22 L -24 -22 L -6 22 L 12 -22 L 30 22 L 42 -10" fill="none" stroke="#f6c453" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const XOAY = (() => {
  const p: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const a = i * 0.28;
    const r = 3 + a * 2.4;
    p.push(`${i ? 'L' : 'M'} ${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`);
  }
  return p.join(' ');
})();
/** lú lẫn: vòng xoáy trong hình tròn */
export const IconLuLan = () => (
  <g>
    <circle r={42} fill="#fff" {...NET} />
    <path d={XOAY} fill="none" stroke="#b66a2a" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" transform="scale(0.78)" />
  </g>
);
/** tim đập nhanh: trái tim phẳng và đường nhịp */
export const IconTim = () => (
  <g>
    <path d="M 0 36 C -46 6 -44 -34 -20 -34 C -8 -34 0 -26 0 -18 C 0 -26 8 -34 20 -34 C 44 -34 46 6 0 36 Z" fill="#e98a7f" {...NET} />
    <path d="M -40 2 H -16 L -8 -14 L 4 22 L 12 -2 H 40" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -40 2 H -16 L -8 -14 L 4 22 L 12 -2 H 40" fill="none" stroke={N} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/* ---------- Chương 7: việc cần làm ---------- */
/** ba viên đường vuông xếp chồng */
export const IconDuong = () => (
  <g>
    {[
      [-30, 14],
      [8, 14],
      [-11, -22],
    ].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${i === 2 ? -6 : i ? 4 : -3})`}>
        <rect x={-24} y={-22} width={48} height={44} rx={9} fill="#fffaf0" {...NET} />
        <path d="M -14 -12 H 8" stroke="#d9cfb8" strokeWidth={4} strokeLinecap="round" />
        <path d="M -12 -6 L -6 -12" stroke="#fff" strokeWidth={0} />
      </g>
    ))}
  </g>
);
/** miếng phô mai (nhiều béo) */
export const IconPhoMai = () => (
  <g>
    <path d="M -44 22 L 36 22 L 44 -4 C 20 -26 -20 -30 -44 -18 Z" fill="#f6d36b" {...NET} />
    <path d="M -44 22 L 36 22 L 36 36 L -44 36 Z" fill="#e4b94a" {...NET} />
    <circle cx={-14} cy={0} r={7} fill="#e4b94a" {...NET_MANH} />
    <circle cx={14} cy={8} r={5} fill="#e4b94a" {...NET_MANH} />
    <circle cx={22} cy={-8} r={4} fill="#e4b94a" {...NET_MANH} />
  </g>
);
/** trứng ốp (nhiều đạm, béo) */
export const IconTrung = () => (
  <g>
    <path d="M -40 4 C -46 -22 -16 -42 6 -36 C 30 -44 48 -16 40 8 C 36 34 8 42 -12 38 C -30 38 -38 26 -40 4 Z" fill="#fffaf0" {...NET} />
    <circle cx={2} cy={0} r={17} fill="#ffb020" {...NET_MANH} />
    <path d="M -6 -8 Q 0 -14 8 -10" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
  </g>
);
/** cốc nước: đầy một nửa */
export const IconCoc = ({day = 0.55}: {day?: number}) => (
  <g>
    <path d="M -30 -40 H 30 L 24 40 H -24 Z" fill="#fff" {...NET} />
    <path d={`M ${-30 + 6 * (1 - day) * 0.0 - (1 - day) * 4} ${40 - 80 * day} H ${30 - (1 - day) * -2} L 24 40 H -24 Z`} fill="#9fd0f5" stroke="none" />
    <path d="M -30 -40 H 30 L 24 40 H -24 Z" fill="none" {...NET} />
    <path d="M -18 -22 V 4" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
  </g>
);
/** dấu gạch chéo cam đất đặt chồng lên biểu tượng */
export const DauCam = ({r = 34}: {r?: number}) => (
  <g>
    <circle r={r} fill="none" stroke={CAM_DAT} strokeWidth={8} />
    <path d={`M ${-r * 0.7} ${-r * 0.7} L ${r * 0.7} ${r * 0.7}`} stroke={CAM_DAT} strokeWidth={8} strokeLinecap="round" />
  </g>
);
/** dấu tích xanh */
export const DauTich = ({k = 1}: {k?: number}) => (
  <g transform={`scale(${k})`}>
    <circle r={26} fill="#2e9e6b" {...NET} />
    <path d="M -12 2 L -3 12 L 14 -10" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
/** mắt nhắm (bất tỉnh) */
export const IconMatNham = () => (
  <g>
    <path d="M -44 -6 C -22 22 22 22 44 -6" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" />
    <path d="M -30 8 L -36 22 M -14 16 L -16 30 M 4 18 L 4 32 M 22 14 L 28 28" fill="none" {...NET} />
  </g>
);
/** ba giọt rơi (đi tiểu nhiều) */
export const IconGiotRoi = () => (
  <g>
    {[-30, 0, 30].map((x, i) => (
      <g key={i} transform={`translate(${x} ${i === 1 ? 8 : -6})`}>
        <path d="M 0 -26 C 12 -8 20 0 20 10 C 20 20 10 26 0 26 C -10 26 -20 20 -20 10 C -20 0 -12 -8 0 -26 Z" fill="#f6d77a" {...NET} />
      </g>
    ))}
    <path d="M -36 40 H 36" {...NET} />
  </g>
);
/** chậu có giọt văng (buồn nôn, nôn) */
export const IconChau = () => (
  <g>
    <path d="M -46 -4 H 46 C 46 24 28 40 0 40 C -28 40 -46 24 -46 -4 Z" fill="#b9d6ee" {...NET} />
    <ellipse cy={-4} rx={46} ry={9} fill="#e1eef8" {...NET} />
    <path d="M -22 -22 C -20 -30 -14 -30 -12 -22 M 2 -34 C 4 -42 10 -42 12 -34 M 22 -20 C 24 -28 30 -28 32 -20" fill="none" stroke="#7db7e8" strokeWidth={5} strokeLinecap="round" />
  </g>
);
/** gió: ba nét cong có mũi (thở nhanh và sâu) */
export const IconGio = () => (
  <g fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M -42 -20 H 18 C 36 -20 36 -42 18 -40" />
    <path d="M -42 2 H 30 C 50 2 50 30 28 28" />
    <path d="M -42 24 H 4 C 20 24 20 44 6 42" />
  </g>
);
/** nhà có dấu thập (phòng cấp cứu) */
export const IconPhongCC = () => (
  <g>
    <rect x={-42} y={-24} width={84} height={64} fill="#fffaf0" {...NET} />
    <path d="M -50 -24 L 0 -50 L 50 -24 Z" fill="#f08a4b" {...NET} />
    <path d="M -6 -30 H 6 V -20 H 16 V -8 H 6 V 2 H -6 V -8 H -16 V -20 H -6 Z" fill="#fff" stroke={CAM_DAT} strokeWidth={3.5} strokeLinejoin="round" transform="translate(0 -4) scale(0.9)" />
    <rect x={-12} y={8} width={24} height={32} rx={4} fill="#9fd0f5" {...NET_MANH} />
  </g>
);
/** hộp glucagon: hộp trắng có dấu thập, khoá kéo (không vẽ kim) */
export const IconHopGlucagon = () => (
  <g>
    <rect x={-46} y={-30} width={92} height={66} rx={12} fill="#fffaf0" {...NET} />
    <path d="M -46 -10 H 46" {...NET_MANH} />
    <path d="M -9 -4 H 9 V 8 H 21 V 22 H 9 V 34 H -9 V 22 H -21 V 8 H -9 Z" fill="#fff" stroke={CAM_DAT} strokeWidth={3.5} strokeLinejoin="round" transform="translate(0 -4) scale(0.8)" />
    <path d="M -14 -42 C -14 -52 14 -52 14 -42" fill="none" {...NET} />
  </g>
);
/** tờ hướng dẫn có dấu tích */
export const IconTo = () => (
  <g>
    <path d="M -34 -44 H 16 L 34 -26 V 44 H -34 Z" fill="#fff" {...NET} />
    <path d="M 16 -44 V -26 H 34" fill="none" {...NET_MANH} />
    <path d="M -22 -12 H 20 M -22 4 H 20 M -22 20 H 6" fill="none" {...NET_MANH} />
  </g>
);
/** máy đo đường huyết: thân chữ nhật bo, màn hình và đường biểu đồ (không số) */
export const IconMay = ({sang = 1}: {sang?: number}) => (
  <g>
    <rect x={-32} y={-46} width={64} height={92} rx={14} fill="#7db7e8" {...NET} />
    <rect x={-22} y={-36} width={44} height={36} rx={7} fill={sang > 0.5 ? '#eaf6ff' : '#bcd0e0'} {...NET_MANH} />
    <path d="M -15 -12 L -6 -24 L 2 -14 L 14 -28" fill="none" stroke="#2e9e6b" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={0} cy={22} r={10} fill="#fff" {...NET_MANH} />
  </g>
);
/** bong bóng trò chuyện có dấu thập (hỏi bác sĩ) */
export const IconChat = () => (
  <g>
    <path d="M -44 -30 H 44 V 22 H 8 L -12 42 V 22 H -44 Z" fill="#fff" {...NET} />
    <path d="M -7 -20 H 7 V -8 H 19 V 4 H 7 V 16 H -7 V 4 H -19 V -8 H -7 Z" fill="#9fd0f5" {...NET_MANH} transform="translate(0 -3)" />
  </g>
);
/** điện thoại cấp cứu: ống nghe phẳng và vạch sóng */
export const IconDienThoai = () => (
  <g>
    <path d="M -34 -20 C -34 -36 -14 -44 -4 -36 L 4 -22 C 8 -14 0 -8 -6 -4 C -2 10 10 22 24 26 C 28 20 34 14 42 18 L 52 28 C 58 38 48 52 32 50 C -10 46 -38 14 -34 -20 Z" transform="scale(0.8) translate(-8 -6)" fill="#2e9e6b" {...NET} />
  </g>
);

/** khung ô vuông bo tròn để đặt biểu tượng, nền kem, nét navy; `sang` 0..1 tô vàng nhạt khi đang được nói tới */
export const O = ({w = 170, h = 170, sang = 0, children}: {w?: number; h?: number; sang?: number; children?: ReactNode}) => (
  <g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={sang > 0.5 ? '#fff0c4' : '#fffaf0'} stroke={N} strokeWidth={sang > 0.5 ? 6 : 4.5} />
    {children}
  </g>
);
