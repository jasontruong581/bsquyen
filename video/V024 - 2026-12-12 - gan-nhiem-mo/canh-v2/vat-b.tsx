/* Bộ vật của khe B, Chương 2 "Lịch sử tên gọi": phòng xét nghiệm 1980 (tông sepia), kính hiển vi, hồ sơ, mô gan dưới kính (tế bào đa giác + giọt mỡ, không mặt),
   ly rượu gạch chéo, cờ hiệp hội trung tính, dấu "đồng thuận", bán thân người họp, bàn tròn. Vẽ quanh gốc (0,0) trừ khi ghi khác; toạ độ khung 1920x1080. */
import type {ReactNode} from 'react';
import {useId} from 'react';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {DO, FONT, NAVY} from './ve-chung';
import {Bong, DefsGiau, ngau, DauNguoi, type NetMat, type Toc, DA_NGUOI} from './ve-giau';

export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

/** Chữ SVG một dòng */
export const Ch = ({x, y, co = 36, dam = 800, mau = NAVY, anchor = 'middle', op = 1, ls, children}: {x: number; y: number; co?: number; dam?: number; mau?: string; anchor?: 'start' | 'middle' | 'end'; op?: number; ls?: number; children: ReactNode}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={dam} fontSize={co} fill={mau} opacity={op} letterSpacing={ls}>
    {children}
  </text>
);

/* ---------------- phòng xét nghiệm 1980 ---------------- */
const LO: {x: number; w: number; h: number; c: string}[] = [
  {x: 30, w: 64, h: 96, c: '#e0a85a'},
  {x: 110, w: 50, h: 70, c: '#d98a9a'},
  {x: 178, w: 72, h: 112, c: '#8fbf86'},
  {x: 268, w: 56, h: 84, c: '#e0a85a'},
  {x: 342, w: 66, h: 102, c: '#d98a9a'},
  {x: 426, w: 50, h: 66, c: '#9bbbd8'},
];

const Lo = ({x, w, h, c, i}: {x: number; w: number; h: number; c: string; i: number}) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={0} y={-h} width={w} height={h} rx={10} fill="#f8f1e0" opacity={0.7} stroke="#b9a67e" strokeWidth={3} />
    <rect x={4} y={-h * 0.72} width={w - 8} height={h * 0.72 - 4} rx={7} fill={c} opacity={0.85} />
    <rect x={4} y={-h * 0.72} width={w - 8} height={8} rx={4} fill="#fff" opacity={0.3} />
    <rect x={6} y={-h - 12} width={w - 12} height={14} rx={5} fill="#8a6a4a" />
    <rect x={w * 0.16} y={-h * 0.5} width={w * 0.68} height={h * 0.26} rx={4} fill="#fffaf0" opacity={0.92} />
    <path d={`M ${w * 0.26} ${-h * 0.42} H ${w * 0.74} M ${w * 0.26} ${-h * 0.34} H ${w * 0.6}`} stroke="#9a8a6a" strokeWidth={2.5} strokeLinecap="round" />
    <path d={`M ${w * 0.18} ${-h + 8} V ${-h * 0.3}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.45 + 0.05 * i} />
  </g>
);

/** Phòng xét nghiệm giải phẫu bệnh: tường gạch men, cửa sổ có lá sách, kệ lọ mẫu, bàn thí nghiệm, sàn caro. Mặt bàn ở y = 716. */
export const PhongLab = ({t = 0, kheCuaSo = true, ke = true}: {t?: number; kheCuaSo?: boolean; ke?: boolean}) => (
  <g>
    <defs>
      <linearGradient id="lab-tuong" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ecd9b3" />
        <stop offset="100%" stopColor="#ddc596" />
      </linearGradient>
      <pattern id="lab-gach" width={80} height={80} patternUnits="userSpaceOnUse">
        <rect width={80} height={80} fill="#d9c79e" />
        <rect x={2} y={2} width={76} height={36} rx={4} fill="#f4e9cf" />
        <rect x={-38} y={42} width={76} height={36} rx={4} fill="#f4e9cf" />
        <rect x={42} y={42} width={76} height={36} rx={4} fill="#f4e9cf" />
      </pattern>
      <pattern id="lab-san" width={160} height={160} patternUnits="userSpaceOnUse">
        <rect width={160} height={160} fill="#c4a977" />
        <rect width={80} height={80} fill="#b39565" />
        <rect x={80} y={80} width={80} height={80} fill="#b39565" />
      </pattern>
      <linearGradient id="lab-chum" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff6d6" stopOpacity={0.55} />
        <stop offset="100%" stopColor="#fff6d6" stopOpacity={0} />
      </linearGradient>
    </defs>
    <DefsGiau />
    <rect x={0} y={0} width={1920} height={780} fill="url(#lab-tuong)" />
    <rect x={0} y={500} width={1920} height={240} fill="url(#lab-gach)" opacity={0.95} />
    <rect x={0} y={496} width={1920} height={12} fill="#c2a877" />
    <rect x={0} y={0} width={1920} height={780} fill="url(#vg-toi)" opacity={0.5} />
    {/* sàn */}
    <rect x={0} y={868} width={1920} height={212} fill="url(#lab-san)" />
    <rect x={0} y={868} width={1920} height={212} fill="url(#vg-toi)" opacity={0.7} />
    {/* cửa sổ lá sách */}
    {kheCuaSo && (
      <g transform="translate(700 220)">
        <rect x={-14} y={-14} width={268} height={288} rx={8} fill="#fff8ec" stroke="#cdb88f" strokeWidth={5} />
        <rect x={0} y={0} width={240} height={260} fill="#d4e6ee" />
        <path d="M 0 150 C 60 120 120 150 240 110 V 260 H 0 Z" fill="#a9c79a" opacity={0.7} />
        {Array.from({length: 11}, (_, i) => (
          <g key={i}>
            <rect x={2} y={4 + i * 12} width={236} height={9} rx={3} fill="#f6efdf" stroke="#d6c7a6" strokeWidth={1.5} />
          </g>
        ))}
        <path d="M 6 4 H 60 L 6 120 Z" fill="#fff" opacity={0.2} />
        <rect x={-18} y={266} width={276} height={14} rx={5} fill="#f2e3c9" stroke="#cdb88f" strokeWidth={3} />
      </g>
    )}
    {kheCuaSo && <path d={`M 700 480 L 1010 ${868} L 560 ${868} Z`} fill="url(#lab-chum)" opacity={0.35 + 0.06 * Math.sin(t * 0.7)} />}
    {/* kệ lọ mẫu */}
    {ke && (
      <g transform="translate(80 300)">
        <rect x={0} y={0} width={520} height={16} rx={5} fill="#8b6a45" />
        <rect x={0} y={0} width={520} height={5} rx={3} fill="#fff" opacity={0.25} />
        <path d="M 30 16 V 56 M 490 16 V 56" stroke="#6e5236" strokeWidth={9} strokeLinecap="round" />
        {LO.map((l, i) => (
          <Lo key={i} {...l} i={i} />
        ))}
        <ellipse cx={260} cy={34} rx={250} ry={10} fill="#3a2614" opacity={0.1} />
      </g>
    )}
    {/* bàn thí nghiệm */}
    <ellipse cx={960} cy={880} rx={980} ry={22} fill="url(#vg-bong)" opacity={0.8} />
    <rect x={0} y={744} width={1920} height={126} fill="#a98056" />
    <rect x={0} y={744} width={1920} height={126} fill="url(#vg-toi)" opacity={0.55} />
    {Array.from({length: 8}, (_, i) => (
      <g key={i}>
        <rect x={i * 240 + 14} y={760} width={212} height={96} rx={8} fill="#b8906a" stroke="#8a6642" strokeWidth={3} />
        <rect x={i * 240 + 100} y={800} width={40} height={9} rx={4.5} fill="#e9d6b0" />
      </g>
    ))}
    <rect x={0} y={712} width={1920} height={34} rx={6} fill="#6f5a45" />
    <rect x={0} y={712} width={1920} height={9} rx={4} fill="#fff" opacity={0.25} />
  </g>
);

/** Lớp tông sepia nhẹ phủ cả khung (tư liệu năm 1980) */
export const LopSepia = ({op = 1}: {op?: number}) => (
  <g opacity={op} style={{pointerEvents: 'none'}}>
    <rect x={0} y={0} width={1920} height={1080} fill="#b88a4a" opacity={0.16} />
    <rect x={0} y={0} width={1920} height={1080} fill="url(#vg-toi)" opacity={0.35} />
  </g>
);

/* ---------------- kính hiển vi (gốc: giữa đế, mặt bàn) ---------------- */
export const KinhHienVi = ({s = 1, den = true}: {s?: number; den?: boolean}) => (
  <g transform={`scale(${s})`}>
    <Bong x={10} y={6} rx={130} ry={14} />
    <rect x={-104} y={-26} width={208} height={26} rx={10} fill="#2f4256" />
    <rect x={-104} y={-26} width={208} height={7} rx={3.5} fill="#fff" opacity={0.2} />
    <path d="M 46 -26 C 112 -44, 116 -190, 50 -268 L 16 -246 C 68 -184, 64 -74, 12 -40 Z" fill="#46607a" />
    <path d="M 46 -26 C 112 -44, 116 -190, 50 -268 L 36 -258 C 90 -190, 84 -60, 32 -34 Z" fill="#000" opacity={0.12} />
    <g transform="translate(-6 -214) rotate(-16)">
      <rect x={-22} y={-120} width={44} height={148} rx={10} fill="#26364a" />
      <rect x={-22} y={-120} width={10} height={148} rx={5} fill="#fff" opacity={0.15} />
      <rect x={-15} y={-166} width={30} height={50} rx={7} fill="#17222f" />
      <rect x={-18} y={-170} width={36} height={9} rx={4} fill="#b08d57" />
      <rect x={-14} y={28} width={28} height={30} rx={5} fill="#b08d57" />
      <rect x={-8} y={58} width={16} height={22} rx={4} fill="#d9d9d9" />
    </g>
    <rect x={-92} y={-92} width={126} height={13} rx={5} fill="#5d7790" />
    <rect x={-70} y={-101} width={56} height={9} rx={2} fill="#dbeaf2" stroke="#9db4c2" strokeWidth={1.5} />
    <ellipse cx={-42} cy={-96} rx={14} ry={4} fill="#c488a6" opacity={0.8} />
    <rect x={-60} y={-78} width={16} height={46} rx={6} fill="#34495e" />
    {den && <circle cx={-52} cy={-42} r={13} fill="#ffe7a0" />}
    <circle cx={74} cy={-136} r={16} fill="#b08d57" />
    <circle cx={74} cy={-136} r={7} fill="#7e6338" />
  </g>
);

/* ---------------- hồ sơ ---------------- */
/** Bìa hồ sơ (góc trên trái ở 0,0), rộng w cao h */
export const HoSo = ({w = 170, h = 120, mau = '#e3bd72', tab = 0.34, giay = true}: {w?: number; h?: number; mau?: string; tab?: number; giay?: boolean}) => (
  <g>
    <rect x={4} y={10} width={w} height={h} rx={9} fill="#3a2614" opacity={0.15} />
    <path d={`M 0 12 Q 0 0 12 0 H ${w * tab} L ${w * tab + 18} 14 H ${w - 12} Q ${w} 14 ${w} 26 V ${h - 10} Q ${w} ${h} ${w - 10} ${h} H 10 Q 0 ${h} 0 ${h - 10} Z`} fill={mau} />
    {giay && <rect x={10} y={20} width={w - 20} height={h * 0.3} rx={4} fill="#fffaf0" />}
    {giay && <path d={`M 22 ${30} H ${w - 24} M 22 ${42} H ${w * 0.6}`} stroke="#c9b48a" strokeWidth={3} strokeLinecap="round" />}
    <path d={`M 0 ${h * 0.34} Q 0 ${h * 0.3} 12 ${h * 0.3} H ${w - 12} Q ${w} ${h * 0.3} ${w} ${h * 0.34} V ${h - 10} Q ${w} ${h} ${w - 10} ${h} H 10 Q 0 ${h} 0 ${h - 10} Z`} fill={mau} />
    <path d={`M 0 ${h * 0.34} Q 0 ${h * 0.3} 12 ${h * 0.3} H ${w - 12} Q ${w} ${h * 0.3} ${w} ${h * 0.34} V ${h * 0.4} H 0 Z`} fill="#fff" opacity={0.3} />
    <rect x={w * 0.12} y={h * 0.5} width={w * 0.46} height={h * 0.22} rx={4} fill="#fffaf0" opacity={0.9} />
    <path d={`M ${w * 0.16} ${h * 0.6} H ${w * 0.52}`} stroke="#b9a37a" strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** Chồng hồ sơ: n bìa xếp lên nhau (gốc: giữa đáy chồng), mỗi bìa hơi lệch */
export const ChongHoSo = ({n, w = 170, h = 54, t = 0}: {n: number; w?: number; h?: number; t?: number}) => (
  <g>
    <Bong x={0} y={4} rx={w * 0.62} ry={12} />
    {Array.from({length: n}, (_, i) => {
      const dx = (ngau(i + 3) - 0.5) * 14;
      const r = (ngau(i + 9) - 0.5) * 3.2;
      const mau = ['#e3bd72', '#d8a85e', '#e9c98a', '#cf9f58'][i % 4];
      const dy = -(i + 1) * 9 + 1.2 * Math.sin(t * 1.2 + i);
      return (
        <g key={i} transform={`translate(${dx - w / 2} ${dy}) rotate(${r} ${w / 2} 0)`}>
          <rect x={0} y={-h / 3} width={w} height={h / 3} rx={6} fill={mau} />
          <rect x={0} y={-h / 3} width={w} height={5} rx={2.5} fill="#fff" opacity={0.28} />
          <rect x={w * 0.62} y={-h / 3 - 8} width={w * 0.3} height={10} rx={4} fill={mau} />
        </g>
      );
    })}
  </g>
);

/* ---------------- mô gan dưới kính ---------------- */
const HEX = (cx: number, cy: number, r: number) =>
  Array.from({length: 6}, (_, i) => `${(cx + r * Math.cos((Math.PI / 3) * i + Math.PI / 6)).toFixed(1)},${(cy + r * Math.sin((Math.PI / 3) * i + Math.PI / 6)).toFixed(1)}`).join(' ');

/** Vòng kính hiển vi hiện mô gan: tế bào đa giác màu hồng nhuộm, nhân tím, giọt mỡ trắng (tỉ lệ `mo` 0..1). Không mặt. Gốc ở tâm vòng. */
export const MoGanTB = ({r = 200, mo = 1, t = 0, vien = true}: {r?: number; mo?: number; t?: number; vien?: boolean}) => {
  const id = `mg${useId().replace(/:/g, '')}`;
  const cells: ReactNode[] = [];
  let n = 0;
  for (let row = -7; row <= 7; row++) {
    for (let col = -7; col <= 7; col++) {
      const cx = col * 60 + (row % 2 ? 30 : 0) + (ngau(n + 1) - 0.5) * 8;
      const cy = row * 52 + (ngau(n + 5) - 0.5) * 8;
      n++;
      if (Math.hypot(cx, cy) > r * (1 / 1) + 70) continue;
      const co = ngau(n * 3 + 2) < mo * 0.85;
      const tone = ['#eaa9bd', '#e6a0b6', '#efb4c5', '#e39cb2'][n % 4];
      cells.push(
        <g key={`${row}_${col}`}>
          <polygon points={HEX(cx, cy, 33)} fill={tone} stroke="#c4708a" strokeWidth={2.6} />
          <circle cx={cx + (co ? 17 : (ngau(n) - 0.5) * 12)} cy={cy + (co ? -14 : (ngau(n + 2) - 0.5) * 10)} r={7} fill="#7d4a96" />
          {co && (
            <g>
              <circle cx={cx - 5} cy={cy + 3} r={13 + 7 * ngau(n + 4)} fill="#fffdf5" stroke="#e4d4ae" strokeWidth={2.4} />
              <path d={`M ${cx - 12} ${cy - 3} q 3 -6 8 -7`} stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.9} />
            </g>
          )}
        </g>,
      );
    }
  }
  return (
    <g>
      <defs>
        <clipPath id={`${id}-c`}>
          <circle r={r} />
        </clipPath>
        <radialGradient id={`${id}-v`} cx="50%" cy="50%" r="50%">
          <stop offset="70%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#3a1a2a" stopOpacity={0.35} />
        </radialGradient>
      </defs>
      <circle r={r + 16} fill="#3a2614" opacity={0.18} transform="translate(8 12)" />
      <circle r={r} fill="#efc2d0" />
      <g clipPath={`url(#${id}-c)`}>
        <g transform={`translate(${6 * Math.sin(t * 0.5)} ${5 * Math.cos(t * 0.4)})`}>{cells}</g>
        <circle r={r} fill={`url(#${id}-v)`} />
      </g>
      {vien && (
        <g>
          <circle r={r + 8} fill="none" stroke="#33414f" strokeWidth={18} />
          <circle r={r + 8} fill="none" stroke="#7c93a8" strokeWidth={3} opacity={0.6} />
          <path d={`M ${-r * 0.7} ${-r * 0.55} A ${r * 0.9} ${r * 0.9} 0 0 1 ${-r * 0.2} ${-r * 0.88}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.45} />
        </g>
      )}
    </g>
  );
};

/* ---------------- ly rượu gạch chéo ---------------- */
/** Ly rượu vang (gốc: đáy chân ly, cao ~ 170) */
export const LyRuou = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={4} rx={42} ry={7} fill="#3a2614" opacity={0.18} />
    <path d="M -34 0 Q 0 -10 34 0 Z" fill="#cfd8e0" />
    <rect x={-4} y={-92} width={8} height={90} rx={3} fill="#dfe8ee" />
    <path d="M -50 -178 C -52 -118 -28 -90 0 -90 C 28 -90 52 -118 50 -178 Z" fill="#eef6fa" opacity={0.85} stroke="#b7c6d0" strokeWidth={3} />
    <path d="M -46 -134 C -44 -112 -26 -96 0 -96 C 26 -96 44 -112 46 -134 Z" fill="#a8324a" opacity={0.9} />
    <path d="M -36 -170 C -38 -140 -30 -118 -20 -104" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} />
  </g>
);

/** Biển tròn "cấm": nền trắng, viền đỏ, gạch chéo đỏ (gốc: tâm biển) */
export const BienCam = ({r = 100, children}: {r?: number; children?: ReactNode}) => (
  <g>
    <circle r={r} fill="#fffaf2" stroke={DO} strokeWidth={r * 0.14} />
    {children}
    <path d={`M ${-r * 0.68} ${r * 0.68} L ${r * 0.68} ${-r * 0.68}`} stroke={DO} strokeWidth={r * 0.14} strokeLinecap="round" />
  </g>
);

/* ---------------- đồng thuận 2023 ---------------- */
/** Cờ hiệp hội trung tính: cột + vải bay, biểu tượng hình học và gan nhỏ. Gốc: chân cột; cột cao h. */
export const CoHieu = ({t = 0, h = 320, w = 210, mau = '#2f6fb0', bieu = 'vong', ph = 0}: {t?: number; h?: number; w?: number; mau?: string; bieu?: 'vong' | 'sao' | 'tamgiac'; ph?: number}) => {
  const pts: string[] = [];
  const dow: string[] = [];
  const hh = 138;
  for (let i = 0; i <= 12; i++) {
    const u = i / 12;
    const y = 6 * Math.sin(t * 2.2 + u * 5 + ph) * u;
    pts.push(`${(u * w).toFixed(1)},${y.toFixed(1)}`);
    dow.push(`${(u * w).toFixed(1)},${(hh + y + 4 * Math.sin(t * 2.2 + u * 5 + ph + 0.6) * u).toFixed(1)}`);
  }
  const d = `M ${pts.join(' L ')} L ${dow.reverse().join(' L ')} Z`;
  return (
    <g>
      <rect x={-6} y={-h} width={12} height={h} rx={5} fill="#8a6a4a" />
      <circle cx={0} cy={-h - 4} r={11} fill="#d9a441" />
      <g transform={`translate(6 ${-h + 14})`}>
        <path d={d} fill={mau} />
        <path d={d} fill="url(#vg-sang)" opacity={0.4} />
        <g transform={`translate(${w * 0.5} ${hh / 2 + 2})`}>
          {bieu === 'vong' && (
            <g fill="none" stroke="#fff" strokeWidth={6} opacity={0.92}>
              <circle r={34} />
              <circle r={15} />
            </g>
          )}
          {bieu === 'sao' && (
            <g fill="#fff" opacity={0.92}>
              {Array.from({length: 8}, (_, i) => (
                <path key={i} d="M -6 -18 L 0 -48 L 6 -18 Z" transform={`rotate(${i * 45})`} />
              ))}
              <circle r={14} />
            </g>
          )}
          {bieu === 'tamgiac' && (
            <g fill="#fff" opacity={0.92}>
              <path d="M 0 -40 L 38 28 L -38 28 Z" />
              <path d="M 0 -18 L 18 16 L -18 16 Z" fill={mau} />
            </g>
          )}
        </g>
      </g>
    </g>
  );
};

/** Dấu "đồng thuận" tròn màu đỏ đóng xuống từ `at`; có tay cầm dấu hạ xuống rồi nhấc lên. Gốc: tâm dấu. */
export const DauDongThuan = ({t, at, r = 84, goc = -12, chu}: {t: number; at: number; r?: number; goc?: number; chu: string}) => {
  const u = clamp01((t - at) / 0.2);
  if (t < at - 0.25) return null;
  const hanh = t < at ? clamp01((t - (at - 0.25)) / 0.25) : 1 - smooth(clamp01((t - at - 0.2) / 0.5));
  const dyTay = t < at ? -230 * (1 - smooth(hanh)) : -230 * smooth(clamp01((t - at - 0.2) / 0.5));
  const opTay = t < at ? smooth(hanh) : 1 - smooth(clamp01((t - at - 0.25) / 0.45));
  const s = 1.55 - 0.55 * smooth(u);
  const vong = clamp01((t - at) / 0.5);
  return (
    <g>
      {t >= at && <circle r={r * (1 + 0.8 * vong)} fill="none" stroke="#c0392b" strokeWidth={5 * (1 - vong)} opacity={0.5 * (1 - vong)} />}
      {t >= at && (
        <g transform={`rotate(${goc}) scale(${s})`} opacity={smooth(u)}>
          <circle r={r} fill="#fff" fillOpacity={0.45} stroke="#c0392b" strokeWidth={9} />
          <circle r={r - 15} fill="none" stroke="#c0392b" strokeWidth={3.5} />
          <path d={`M ${-r * 0.22} ${-r * 0.5} L ${-r * 0.06} ${-r * 0.36} L ${r * 0.24} ${-r * 0.66}`} stroke="#c0392b" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {chu.split(' ').map((w, i) => (
            <text key={i} x={0} y={r * (0.08 + 0.42 * i)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={r * 0.36} fill="#c0392b">
              {w}
            </text>
          ))}
        </g>
      )}
      <g transform={`translate(0 ${dyTay - (t >= at ? 0 : 0)})`} opacity={opTay}>
        <rect x={-30} y={-128} width={60} height={70} rx={20} fill="#8a5a3a" />
        <rect x={-62} y={-60} width={124} height={22} rx={8} fill="#b07a4e" />
        <rect x={-62} y={-60} width={124} height={7} rx={3.5} fill="#fff" opacity={0.25} />
      </g>
    </g>
  );
};

/* ---------------- người họp ---------------- */
/** Bán thân người ngồi sau bàn (gốc: giữa thân, mép bàn); đầu có mặt bình thường */
export const Bust = ({s = 1, ao = '#6f8fb8', toc = 'nam', mat = 'binh', da = DA_NGUOI, kinh = false, nghieng = 0, tho = 0}: {s?: number; ao?: string; toc?: Toc; mat?: NetMat; da?: string; kinh?: boolean; nghieng?: number; tho?: number}) => (
  <g transform={`scale(${s})`}>
    <path d={`M -92 0 L -84 -64 C -78 -112 -30 -118 0 -118 C 30 -118 78 -112 84 -64 L 92 0 Z`} fill={ao} transform={`translate(0 ${-1.5 * tho})`} />
    <path d="M 84 -64 C 78 -112 30 -118 0 -118 C 40 -108 60 -90 66 -60 L 74 0 L 92 0 Z" fill="#000" opacity={0.1} />
    <path d="M -22 -122 L 0 -90 L 22 -122 Z" fill="#fffaf0" />
    <rect x={-15} y={-146} width={30} height={32} rx={8} fill={da} />
    <g transform={`translate(0 ${-196 - 1.5 * tho}) rotate(${nghieng})`}>
      <g transform="scale(0.88)">
        <DauNguoi toc={toc} mat={mat} da={da} kinh={kinh} />
      </g>
    </g>
  </g>
);

/** Mặt bàn tròn/bầu dục nhìn chếch: elip + viền + bóng. Gốc: tâm mặt bàn. */
export const MatBan = ({rx = 780, ry = 120, mau = '#a97b50'}: {rx?: number; ry?: number; mau?: string}) => (
  <g>
    <ellipse cx={0} cy={ry * 0.5 + 24} rx={rx * 1.02} ry={ry * 0.5} fill="#3a2614" opacity={0.2} />
    <ellipse cx={0} cy={26} rx={rx} ry={ry} fill="#7c5836" />
    <ellipse cx={0} cy={0} rx={rx} ry={ry} fill={mau} />
    <ellipse cx={0} cy={0} rx={rx * 0.94} ry={ry * 0.88} fill="none" stroke="#fff" strokeOpacity={0.2} strokeWidth={4} />
    <path d={`M ${-rx * 0.6} ${-ry * 0.4} Q 0 ${-ry * 0.85} ${rx * 0.6} ${-ry * 0.4}`} stroke="#fff" strokeOpacity={0.22} strokeWidth={10} strokeLinecap="round" fill="none" />
  </g>
);

/** Tờ giấy trên bàn (gốc: tâm), có dòng kẻ */
export const ToGiay = ({w = 130, h = 96, xoay = 0}: {w?: number; h?: number; xoay?: number}) => (
  <g transform={`rotate(${xoay})`}>
    <rect x={-w / 2 + 4} y={-h / 2 + 6} width={w} height={h} rx={5} fill="#3a2614" opacity={0.14} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={5} fill="#fffdf6" stroke="#e6d8b8" strokeWidth={2.5} />
    <path d={`M ${-w / 2 + 14} ${-h / 2 + 18} H ${w / 2 - 14} M ${-w / 2 + 14} ${-h / 2 + 32} H ${w / 2 - 30} M ${-w / 2 + 14} ${-h / 2 + 46} H ${w / 2 - 22}`} stroke="#c9b48a" strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** Cái nhãn giấy buộc dây (hình thẻ có lỗ), rộng w cao h, gốc tại lỗ treo; `hien` 0..1 để dòng chữ hiện dần từ trái (viết tay) */
export const NhanGiay = ({w = 560, h = 92, xoay = -4, children}: {w?: number; h?: number; xoay?: number; children?: ReactNode}) => (
  <g transform={`rotate(${xoay})`}>
    <path d={`M 4 ${h * 0.4} L 30 ${10} H ${w} Q ${w + 6} 10 ${w + 6} 16 V ${h - 4} Q ${w + 6} ${h + 4} ${w} ${h + 4} H 30 L 4 ${h * 0.6} Z`} fill="#3a2614" opacity={0.15} transform="translate(5 7)" />
    <path d={`M 0 ${h * 0.4} L 26 6 H ${w - 4} Q ${w + 2} 6 ${w + 2} 12 V ${h - 8} Q ${w + 2} ${h} ${w - 4} ${h} H 26 L 0 ${h * 0.6} Z`} fill="#fff6dc" stroke="#d9c08a" strokeWidth={3.5} />
    <circle cx={22} cy={h / 2 + 3} r={7} fill="#e9d2a2" stroke="#c4a86c" strokeWidth={2.5} />
    {children}
  </g>
);

/** Bút máy viết (mũi bút ở gốc, nghiêng) */
export const But = () => (
  <g transform="rotate(32)">
    <path d="M 0 0 L -7 -22 L 7 -22 Z" fill="#d8c08a" />
    <path d="M 0 0 L -2 -9 L 2 -9 Z" fill="#33414f" />
    <rect x={-8} y={-110} width={16} height={90} rx={7} fill="#1f3b63" />
    <rect x={-8} y={-110} width={5} height={90} rx={2.5} fill="#fff" opacity={0.25} />
    <rect x={-9} y={-60} width={18} height={6} fill="#d9a441" />
  </g>
);

