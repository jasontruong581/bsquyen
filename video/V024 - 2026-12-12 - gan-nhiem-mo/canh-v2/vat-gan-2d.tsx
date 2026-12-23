/* Gan vẽ 2D chi tiết (SVG) dùng chung cho bốn khe V024: nhìn từ phía trước người (thùy phải to ở BÊN TRÁI màn hình, thùy trái thon sang phải),
   dây chằng liềm, túi mật ló dưới bờ thùy phải, bóng khối và vệt sáng bao gan. Không mặt, không mắt.
   Tham số: mo 0..1 (đỏ nâu → vàng nâu, đốm mỡ), xo 0..1 (lưới sợi sẹo ngà), sang 0..1 (quầng ấm). Vẽ quanh gốc (0, 0), rộng khoảng 420, cao khoảng 280 ở s = 1.
   Dùng cho biểu tượng trên thẻ, gan trong thân người, sơ đồ; cảnh lớn về gan dùng gan 3D thật (gan-3d.tsx). */
import {useId} from 'react';

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const tron = (c1: [number, number, number], c2: [number, number, number], u: number) => `rgb(${c1.map((x, i) => Math.round(lerp(x, c2[i], u))).join(',')})`;

const KHOE: [number, number, number] = [150, 62, 48];
const KHOE_SANG: [number, number, number] = [196, 98, 78];
const MO: [number, number, number] = [214, 160, 86];
const MO_SANG: [number, number, number] = [240, 200, 128];

/** Đường bao gan (nhìn trước) */
export const DUONG_GAN =
  'M -205 -40 C -214 -110 -150 -150 -60 -146 C 20 -143 110 -128 175 -98 C 214 -80 222 -52 196 -36 C 150 -8 92 18 30 44 C -20 66 -70 104 -120 120 C -170 134 -200 96 -206 40 Z';

export const GanVe = ({s = 1, mo = 0, xo = 0, sang = 0, op = 1, tuiMat = true}: {s?: number; mo?: number; xo?: number; sang?: number; op?: number; tuiMat?: boolean}) => {
  const id = `gv${useId().replace(/:/g, '')}`;
  const nen = tron(KHOE, MO, mo);
  const sangMau = tron(KHOE_SANG, MO_SANG, mo);
  const dom = [
    [-150, -60], [-110, -100], [-60, 0], [-20, -90], [40, -70], [90, -40], [-140, 40], [-90, 60], [10, -20], [130, -70], [-40, -40], [60, 0],
  ];
  return (
    <g transform={`scale(${s})`} opacity={op}>
      <defs>
        <radialGradient id={`${id}-k`} cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor={sangMau} />
          <stop offset="65%" stopColor={nen} />
          <stop offset="100%" stopColor={tron([110, 40, 32], [176, 120, 60], mo)} />
        </radialGradient>
        <clipPath id={`${id}-c`}>
          <path d={DUONG_GAN} />
        </clipPath>
      </defs>
      {sang > 0 && <ellipse cx={-10} cy={-10} rx={300} ry={210} fill="#ffd27a" opacity={0.35 * sang} />}
      {/* bóng đổ */}
      <path d={DUONG_GAN} fill="#3a2414" opacity={0.16} transform="translate(8 14)" />
      {tuiMat && (
        <g>
          <path d="M -128 96 C -132 140 -112 168 -88 166 C -66 164 -60 136 -72 100 Z" fill="#6ea77a" />
          <path d="M -118 108 C -118 136 -106 152 -94 150" fill="none" stroke="#a9d3b1" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
        </g>
      )}
      <path d={DUONG_GAN} fill={`url(#${id}-k)`} />
      <g clipPath={`url(#${id}-c)`}>
        {/* bờ dưới sẫm và mặt dưới */}
        <path d="M -206 50 C -160 130 -80 110 -20 66 C 60 20 150 -10 200 -40 L 230 60 L -230 160 Z" fill="#2b140c" opacity={0.14} />
        {/* đốm mỡ */}
        {mo > 0.02 &&
          dom.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={10 + (i % 3) * 5} ry={7 + (i % 2) * 4} fill="#fff1c4" opacity={0.55 * mo} />)}
        {/* lưới sợi xơ */}
        {xo > 0.02 && (
          <g stroke="#f4ece0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.9 * xo}>
            <path d="M -190 -60 L -140 -30 L -150 20 L -100 50 L -110 100" />
            <path d="M -140 -30 L -80 -60 L -30 -30 L 20 -60 L 80 -40 L 130 -70" />
            <path d="M -150 20 L -90 0 L -30 -30 M -90 0 L -50 40 L 10 20 L 60 -10 L 80 -40" />
            <path d="M -80 -60 L -90 -120 M 20 -60 L 30 -120 M 130 -70 L 170 -40" />
            <path d="M -100 50 L -50 40 M 10 20 L 30 44" />
          </g>
        )}
      </g>
      {/* dây chằng liềm chia thùy phải, thùy trái */}
      <path d="M -10 -144 C 0 -100 10 -40 16 40" fill="none" stroke={tron([110, 40, 32], [170, 116, 60], mo)} strokeWidth={4} opacity={0.55} />
      {/* vệt sáng bao gan */}
      <path d="M -170 -100 C -120 -132 -40 -136 30 -124" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.28} />
      <path d={DUONG_GAN} fill="none" stroke={tron([96, 34, 26], [150, 98, 44], mo)} strokeWidth={4} opacity={0.6} />
    </g>
  );
};
