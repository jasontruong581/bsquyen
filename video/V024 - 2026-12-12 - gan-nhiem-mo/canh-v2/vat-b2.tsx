/* Bộ vật của khe B, Chương 4 "Nguyên nhân và yếu tố nguy cơ": biểu tượng yếu tố (cân, đường, mỡ máu, huyết áp, rượu, gen, bệnh nền), hình minh hoạ trong thẻ,
   chuỗi xoắn DNA 2D, cửa sổ rèm mở, hộp đèn năm tiêu chí. Vẽ quanh gốc (0,0); biểu tượng nằm trong hộp -50..50. */
import type {ReactNode} from 'react';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {CAM, DO, FONT, NAVY, XANH_LA, hien, nay} from './ve-chung';
import {Bong, DefsGiau, ngau} from './ve-giau';
import {Ch, LyRuou, lerp} from './vat-b';

export type LoaiYeuTo = 'can' | 'duong' | 'mo' | 'ap' | 'ruou' | 'gen' | 'nen';

export const MAU_YT: Record<LoaiYeuTo, string> = {
  can: '#e0763a',
  duong: '#c9487a',
  mo: '#d9a028',
  ap: '#c0392b',
  ruou: '#8a3b6a',
  gen: '#2f8aa8',
  nen: '#3d8b4f',
};

/** Biểu tượng nét trong hộp -50..50, dùng cho TheThongTin.bieuTuong và token tròn */
export const BieuTuong = ({loai}: {loai: LoaiYeuTo}) => {
  const m = MAU_YT[loai];
  switch (loai) {
    case 'can':
      return (
        <g>
          <rect x={-38} y={-24} width={76} height={50} rx={14} fill="#f2e6d4" stroke={m} strokeWidth={5} />
          <path d="M -18 -2 A 18 18 0 0 1 18 -2" fill="none" stroke={m} strokeWidth={5} strokeLinecap="round" />
          <path d="M 0 -2 L 10 -14" stroke={NAVY} strokeWidth={4} strokeLinecap="round" />
          <circle cx={0} cy={-2} r={4} fill={NAVY} />
          <path d="M -22 16 H -8 M 8 16 H 22" stroke={m} strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    case 'duong':
      return (
        <g>
          <path d="M 0 -38 C 22 -10 28 2 28 12 C 28 28 16 38 0 38 C -16 38 -28 28 -28 12 C -28 2 -22 -10 0 -38 Z" fill={m} />
          <path d="M -12 6 C -12 16 -8 22 0 24" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.7} />
          <path d="M 18 -30 V -18 M 12 -24 H 24" stroke={m} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'mo':
      return (
        <g>
          <rect x={-14} y={-40} width={28} height={80} rx={14} fill="#fffaf0" stroke={m} strokeWidth={5} />
          <path d="M -14 -6 H 14 V 26 A 14 14 0 0 1 -14 26 Z" fill={m} opacity={0.85} />
          <circle cx={-4} cy={12} r={5} fill="#fff" opacity={0.8} />
          <circle cx={5} cy={22} r={4} fill="#fff" opacity={0.8} />
          <rect x={-20} y={-44} width={40} height={8} rx={4} fill={m} />
        </g>
      );
    case 'ap':
      return (
        <g>
          <path d="M -34 14 A 34 34 0 1 1 34 14" fill="#fffaf0" stroke={m} strokeWidth={5} strokeLinecap="round" />
          <path d="M 0 8 L 16 -16" stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
          <circle cx={0} cy={8} r={5} fill={NAVY} />
          <path d="M -22 -10 L -26 -16 M 0 -26 V -34 M 22 -10 L 26 -16" stroke={m} strokeWidth={4} strokeLinecap="round" />
          <rect x={-18} y={26} width={36} height={12} rx={6} fill={m} />
        </g>
      );
    case 'ruou':
      return (
        <g transform="translate(0 40) scale(0.46)">
          <LyRuou />
        </g>
      );
    case 'gen':
      return (
        <g fill="none" strokeLinecap="round">
          <path d="M -18 -38 C 26 -20 -26 20 18 38" stroke={m} strokeWidth={7} />
          <path d="M 18 -38 C -26 -20 26 20 -18 38" stroke="#9bc3d2" strokeWidth={7} />
          <path d="M -12 -22 H 12 M -14 0 H 14 M -12 22 H 12" stroke={NAVY} strokeWidth={4} />
        </g>
      );
    case 'nen':
      return (
        <g>
          <path d="M 0 34 C -44 4 -30 -34 -2 -22 C 10 -34 44 -28 30 10 C 22 24 10 30 0 34 Z" fill={m} />
          <path d="M -16 -4 H -6 L 0 -14 L 8 8 L 12 -4 H 22" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
  }
};

/** Token tròn có biểu tượng (gốc: tâm) */
export const Token = ({loai, r = 70, bob = 0, op = 1, sang = 0}: {loai: LoaiYeuTo; r?: number; bob?: number; op?: number; sang?: number}) => (
  <g transform={`translate(0 ${bob}) scale(${r / 50})`} opacity={op}>
    {sang > 0 && <circle r={72} fill="url(#vg-hao-quang)" opacity={sang} />}
    <circle r={52} fill="#3a2614" opacity={0.14} transform="translate(3 7)" />
    <circle r={52} fill="#fffdf8" stroke={MAU_YT[loai]} strokeWidth={6} />
    <BieuTuong loai={loai} />
  </g>
);

/* ---------------- hình minh hoạ trong thẻ (khoảng 300 x 200, gốc ở tâm) ---------------- */
export const HinhCan = ({t = 0}: {t?: number}) => (
  <g>
    <Bong x={0} y={78} rx={150} ry={16} />
    <rect x={-130} y={28} width={260} height={50} rx={22} fill="#c9d6e2" />
    <rect x={-130} y={28} width={260} height={50} rx={22} fill="url(#vg-toi)" opacity={0.5} />
    <rect x={-136} y={-44} width={272} height={96} rx={30} fill="#f6efe2" stroke="#cdbb9a" strokeWidth={5} />
    <rect x={-136} y={-44} width={272} height={20} rx={10} fill="#fff" opacity={0.5} />
    <path d="M -56 -4 A 56 56 0 0 1 56 -4" fill="#fffdf8" stroke="#bda57a" strokeWidth={4} />
    {[-60, -30, 0, 30, 60].map((a) => (
      <line key={a} x1={0} y1={-4} x2={Math.sin((a * Math.PI) / 180) * 50} y2={-4 - Math.cos((a * Math.PI) / 180) * 50} stroke="#d1bd96" strokeWidth={3} />
    ))}
    <g transform={`translate(0 -4) rotate(${24 + 4 * Math.sin(t * 2)})`}>
      <path d="M 0 0 L 0 -46" stroke={DO} strokeWidth={5} strokeLinecap="round" />
    </g>
    <circle cx={0} cy={-4} r={7} fill={NAVY} />
    {[-70, 70].map((x) => (
      <path key={x} d={`M ${x - 22} 14 C ${x - 24} -2 ${x - 10} -4 ${x} -4 C ${x + 14} -4 ${x + 26} 4 ${x + 22} 20 C ${x + 18} 32 ${x - 14} 32 ${x - 22} 14 Z`} fill="#e7d9bd" opacity={0.9} />
    ))}
  </g>
);

export const HinhDuong = ({t = 0}: {t?: number}) => (
  <g>
    <Bong x={-20} y={84} rx={120} ry={14} />
    <g transform="translate(-26 4) rotate(-8)">
      <rect x={-60} y={-86} width={120} height={170} rx={28} fill="#e8eef4" stroke="#b7c6d3" strokeWidth={5} />
      <rect x={-60} y={-86} width={120} height={32} rx={16} fill="#fff" opacity={0.5} />
      <rect x={-44} y={-70} width={88} height={64} rx={10} fill="#22364a" />
      <path d={`M -34 -34 L -22 -34 L -14 -52 L -4 -22 L 8 -46 L 16 -34 L 34 -34`} stroke="#5fe08f" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={0} cy={34} r={16} fill="#c9487a" />
      <circle cx={0} cy={34} r={16} fill="url(#vg-sang)" opacity={0.5} />
      <rect x={-18} y={-124} width={36} height={44} rx={5} fill="#fff" stroke="#c9d3dc" strokeWidth={3} />
      <rect x={-8} y={-118} width={16} height={26} fill="#f4c3d2" />
    </g>
    <g transform={`translate(70 ${-40 + 5 * Math.sin(t * 2)})`}>
      <path d="M 0 -34 C 18 -8 24 2 24 12 C 24 26 14 34 0 34 C -14 34 -24 26 -24 12 C -24 2 -18 -8 0 -34 Z" fill="#c0392b" />
      <path d="M -10 8 C -10 16 -6 20 0 22" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.65} />
    </g>
    <g transform="translate(90 50) rotate(-30)">
      <rect x={-48} y={-9} width={78} height={18} rx={8} fill="#7fb7d6" />
      <rect x={30} y={-6} width={22} height={12} rx={4} fill="#dfe8ee" />
      <path d="M 52 0 H 66" stroke="#8a97a3" strokeWidth={3} strokeLinecap="round" />
    </g>
  </g>
);

export const HinhMoMau = ({t = 0}: {t?: number}) => (
  <g>
    <Bong x={0} y={84} rx={130} ry={14} />
    <rect x={-118} y={50} width={236} height={30} rx={12} fill="#a07a50" />
    <rect x={-118} y={50} width={236} height={8} rx={4} fill="#fff" opacity={0.25} />
    {[-72, -24, 24, 72].map((x, i) => (
      <g key={x} transform={`translate(${x} ${i === 1 ? -6 : 4})`}>
        <rect x={-18} y={-96} width={36} height={140} rx={18} fill="#fffaf0" opacity={0.8} stroke="#b7c6d0" strokeWidth={4} />
        <path d={`M -18 ${-30 + (i % 2) * 14} H 18 V 28 A 18 18 0 0 1 -18 28 Z`} fill={i === 1 ? '#e3b13a' : '#efd27a'} opacity={0.92} />
        {[0, 1, 2].map((j) => (
          <circle key={j} cx={-5 + 8 * ((j + i) % 2)} cy={6 + 11 * j - 3 * Math.sin(t * 1.5 + j + i)} r={4 + (j % 2) * 2} fill="#fff7d6" opacity={0.85} />
        ))}
        <rect x={-22} y={-102} width={44} height={10} rx={5} fill={['#c0392b', '#3d8b4f', '#2f6fb0', '#d9a028'][i]} />
        <path d="M -9 -78 V -48" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
      </g>
    ))}
  </g>
);

export const HinhHuyetAp = ({t = 0}: {t?: number}) => (
  <g>
    <Bong x={0} y={84} rx={130} ry={14} />
    <g transform="translate(-52 -6)">
      <circle r={74} fill="#fffdf8" stroke="#aeb9c4" strokeWidth={8} />
      <path d="M -50 40 A 70 70 0 1 1 50 40" fill="none" stroke="#e3dccd" strokeWidth={12} strokeLinecap="round" />
      <path d="M 22 -52 A 70 70 0 0 1 50 -12" fill="none" stroke={DO} strokeWidth={12} strokeLinecap="round" opacity={0.85} />
      {Array.from({length: 9}, (_, i) => {
        const a = (-130 + i * 32.5) * (Math.PI / 180);
        return <line key={i} x1={Math.cos(a) * 58} y1={Math.sin(a) * 58} x2={Math.cos(a) * 68} y2={Math.sin(a) * 68} stroke="#8d99a6" strokeWidth={4} strokeLinecap="round" />;
      })}
      <g transform={`rotate(${34 + 5 * Math.sin(t * 2.4)})`}>
        <path d="M 0 0 L 0 -56" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
      </g>
      <circle r={8} fill={NAVY} />
    </g>
    <path d="M 20 10 C 60 20 70 48 96 54" fill="none" stroke="#6f7f8c" strokeWidth={8} strokeLinecap="round" />
    <g transform="translate(104 46)">
      <path d="M -6 -14 C 20 -26 40 -6 34 18 C 28 38 -6 36 -10 14 Z" fill="#3d8b4f" />
      <path d="M -2 -8 C 14 -16 28 -4 24 6" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
    </g>
    <rect x={34} y={-60} width={84} height={44} rx={10} fill="#8fb3d9" opacity={0} />
  </g>
);

/* ---------------- DNA 2D ---------------- */
/** Chuỗi xoắn đôi dọc, cao h, rộng w (gốc: tâm). `sang`: các chỉ số nấc thang sáng lên (0..1 theo độ sáng) */
export const ChuoiXoan = ({t = 0, h = 560, w = 150, sang = {}}: {t?: number; h?: number; w?: number; sang?: Record<number, number>}) => {
  const N = 28;
  const a: string[] = [];
  const b: string[] = [];
  const nac: ReactNode[] = [];
  for (let i = 0; i <= N; i++) {
    const y = -h / 2 + (h * i) / N;
    const ph = t * 1.2 + i * 0.42;
    const xa = (w / 2) * Math.sin(ph);
    const xb = -xa;
    a.push(`${xa.toFixed(1)},${y.toFixed(1)}`);
    b.push(`${xb.toFixed(1)},${y.toFixed(1)}`);
    if (i % 2 === 0 && i < N) {
      const g = sang[i / 2] ?? 0;
      nac.push(
        <g key={i}>
          {g > 0 && <ellipse cx={0} cy={y} rx={w / 2 + 16} ry={16} fill="url(#vg-hao-quang)" opacity={g} />}
          <line x1={xa} y1={y} x2={xb} y2={y} stroke={g > 0 ? CAM : '#8fb3c9'} strokeWidth={g > 0 ? 9 : 6} strokeLinecap="round" opacity={0.5 + 0.5 * Math.abs(Math.cos(ph)) + g} />
        </g>,
      );
    }
  }
  return (
    <g>
      {nac}
      <polyline points={a.join(' ')} fill="none" stroke="#2f8aa8" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={b.join(' ')} fill="none" stroke="#e0763a" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={a.join(' ')} fill="none" stroke="#fff" strokeWidth={3} opacity={0.35} />
    </g>
  );
};

/* ---------------- đèn tiêu chí ---------------- */
/** Một đèn: vỏ tròn + kính, sáng dần khi `sang` 0..1. Gốc: tâm đèn. */
export const Den = ({sang, r = 54, mau = '#3d8b4f', children}: {sang: number; r?: number; mau?: string; children?: ReactNode}) => (
  <g>
    {sang > 0.01 && <circle r={r * 2.1} fill="url(#vg-hao-quang)" opacity={0.9 * sang} />}
    <circle r={r + 12} fill="#4a5a6a" />
    <circle r={r + 12} fill="url(#vg-sang)" opacity={0.25} />
    <circle r={r} fill="#d8dee4" />
    <circle r={r} fill={mau} opacity={sang} />
    <circle r={r} fill="url(#vg-sang)" opacity={0.35 + 0.25 * sang} />
    <g opacity={0.45 + 0.55 * sang}>{children}</g>
    <path d={`M ${-r * 0.6} ${-r * 0.4} A ${r * 0.75} ${r * 0.75} 0 0 1 ${-r * 0.1} ${-r * 0.74}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.55} />
  </g>
);

/* ---------------- cửa sổ rèm mở ---------------- */
/** Cửa sổ có rèm hai bên: `mo` 0 (rèm kéo kín) .. 1 (rèm gom về hai mép). Gốc: góc trên trái khung kính, rộng w cao h. */
export const CuaSoRem = ({w = 420, h = 360, mo = 0, t = 0}: {w?: number; h?: number; mo?: number; t?: number}) => {
  const cover = lerp(w / 2 + 6, w * 0.13, smooth(mo));
  return (
    <g>
      <rect x={-18} y={-18} width={w + 36} height={h + 36} rx={10} fill="#fff8ec" stroke="#d9c4a2" strokeWidth={6} />
      <rect x={0} y={0} width={w} height={h} fill="url(#vg-troi-ngay)" />
      <circle cx={w * 0.7} cy={h * 0.28} r={34} fill="#fff4c4" />
      <g fill="#fff" opacity={0.9}>
        <ellipse cx={w * 0.3 + 14 * Math.sin(t * 0.2)} cy={h * 0.3} rx={64} ry={20} />
        <ellipse cx={w * 0.36 + 14 * Math.sin(t * 0.2)} cy={h * 0.25} rx={36} ry={18} />
      </g>
      <path d={`M 0 ${h} C ${w * 0.3} ${h * 0.7} ${w * 0.6} ${h * 0.8} ${w} ${h * 0.66} V ${h} Z`} fill="#9cc68f" />
      <path d={`M 0 ${h} C ${w * 0.25} ${h * 0.84} ${w * 0.7} ${h * 0.92} ${w} ${h * 0.8} V ${h} Z`} fill="#86b97a" />
      <rect x={w / 2 - 5} y={0} width={10} height={h} fill="#fff8ec" />
      <rect x={0} y={h / 2 - 5} width={w} height={10} fill="#fff8ec" />
      <rect x={-34} y={-38} width={w + 68} height={14} rx={7} fill="#8a6a4a" />
      {/* rèm trái, phải: nếp gấp rộng dần khi gom lại */}
      {[-1, 1].map((side) => {
        const x0 = side < 0 ? -24 : w + 24;
        const x1 = side < 0 ? cover : w - cover;
        const nep = 5;
        return (
          <g key={side}>
            <path d={`M ${x0} -30 L ${x1} -30 C ${x1 + side * 14} ${h * 0.4} ${x1 - side * 8} ${h * 0.7} ${x1 + side * 6} ${h + 44} L ${x0} ${h + 44} Z`} fill="#d98c6c" />
            {Array.from({length: nep}, (_, i) => {
              const xx = lerp(x0, x1, (i + 0.6) / (nep + 0.6));
              return <path key={i} d={`M ${xx} -24 Q ${xx + side * 9} ${h * 0.5} ${xx - side * 4} ${h + 38}`} stroke="#000" strokeOpacity={0.14} strokeWidth={6} fill="none" />;
            })}
            <path d={`M ${x1} -30 C ${x1 + side * 14} ${h * 0.4} ${x1 - side * 8} ${h * 0.7} ${x1 + side * 6} ${h + 44}`} stroke="#fff" strokeOpacity={0.3} strokeWidth={5} fill="none" />
          </g>
        );
      })}
      <rect x={-30} y={h + 18} width={w + 60} height={18} rx={6} fill="#f2e3c9" stroke="#d9c4a2" strokeWidth={3} />
    </g>
  );
};

/** Tia nắng xiên từ cửa sổ xuống sàn (gốc: toạ độ khung) */
export const TiaNang = ({x, y, w, h, op = 1, t = 0}: {x: number; y: number; w: number; h: number; op?: number; t?: number}) => (
  <g opacity={op * (0.7 + 0.08 * Math.sin(t * 0.8))}>
    <path d={`M ${x} ${y} L ${x + w} ${y} L ${x + w + 360} ${y + h} L ${x - 140} ${y + h} Z`} fill="url(#vg-den-am)" opacity={0.6} />
  </g>
);

/** Nhóm chữ trên bảng: pill lớn nền trắng, dùng trong SVG (tâm x,y) */
export const ChuPill = ({x, y, text, co = 40, mau = NAVY, nen = '#fffdf8', vien = '#efe2cb', pad = 34, at, t, an}: {x: number; y: number; text: string; co?: number; mau?: string; nen?: string; vien?: string; pad?: number; at: number; t: number; an?: number}) => {
  const p = hien(t, at, 0.35) * (an ?? 1);
  if (p <= 0) return null;
  const w = text.length * co * 0.56 + pad * 2;
  const s = nay(t, at, 0.45);
  return (
    <g transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * s})`} opacity={p}>
      <rect x={-w / 2 + 3} y={-co * 0.9 + 8} width={w} height={co * 1.8} rx={co * 0.9} fill="#3a2614" opacity={0.13} />
      <rect x={-w / 2} y={-co * 0.9} width={w} height={co * 1.8} rx={co * 0.9} fill={nen} stroke={vien} strokeWidth={4} />
      <Ch x={0} y={co * 0.36} co={co} mau={mau} dam={800}>
        {text}
      </Ch>
    </g>
  );
};

export {DefsGiau, XANH_LA, FONT, clamp01, ngau};
