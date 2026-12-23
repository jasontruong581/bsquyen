/* Vật vẽ chi tiết của khe D (V038, Chương 5 và 6), dùng cùng bộ vẽ ve-giau.tsx: bàn tay có móng, tai, kim lể, ghế bành, đồng hồ tường,
   máy đo huyết áp và băng quấn tay, mạch cắt ngang/dọc có mảng bám và cục máu, tim, bộ biểu tượng nguy cơ, minh hoạ thói quen tốt, quầy thuốc.
   Mọi vật vẽ quanh gốc (0, 0) (trừ khi ghi khác); đặt bằng <g transform="translate(x y) scale(s)">. Không mặt trên vật/cơ quan; không chữ số; không máu me (giọt đỏ phẳng nhỏ). */
import type {ReactNode} from 'react';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {CAM, DO, KEM, NAVY, XANH_LA} from './ve-chung';
import {Bong, NguoiDung, ngau, TOC_NAU} from './ve-giau';
import {CucMau, diemTrenDuong, MAU_MAU, MAU_MAU_TOI} from './vat-nao';
import {DA, DA_VIEN, XAM_VIEN} from './vat-d';

/* ---------- gradient riêng + lớp nhạt đáy ---------- */
export const DefsD2 = () => (
  <defs>
    <linearGradient id="d2-day" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={KEM} stopOpacity={0} />
      <stop offset="45%" stopColor={KEM} stopOpacity={0.85} />
      <stop offset="100%" stopColor={KEM} stopOpacity={0.98} />
    </linearGradient>
    <linearGradient id="d2-kim-loai" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#f4f7fa" />
      <stop offset="50%" stopColor="#aab6c3" />
      <stop offset="100%" stopColor="#7f8b99" />
    </linearGradient>
    <linearGradient id="d2-kinh" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#ffffff" stopOpacity={0.75} />
      <stop offset="35%" stopColor="#ffffff" stopOpacity={0.1} />
      <stop offset="100%" stopColor="#ffffff" stopOpacity={0.3} />
    </linearGradient>
    <linearGradient id="d2-ban-go" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#e3b680" />
      <stop offset="100%" stopColor="#c99660" />
    </linearGradient>
  </defs>
);

/** Phủ nhạt đáy khung (kem) để phụ đề một dòng ở y 960-1060 luôn đọc được trên nền sàn/phố. */
export const DayNhat = ({tu = 850}: {tu?: number}) => (
  <g>
    <DefsD2 />
    <rect x={-40} y={tu} width={2000} height={1120 - tu} fill="url(#d2-day)" />
  </g>
);

/** Thẻ trắng bo góc có bóng mềm trong SVG (hộp minh hoạ) */
export const TheSvg = ({x, y, w, h, r = 34, vien = '#efe2cb', nen = '#fffdf8', children}: {x: number; y: number; w: number; h: number; r?: number; vien?: string; nen?: string; children?: ReactNode}) => (
  <g>
    <rect x={x + 4} y={y + 14} width={w} height={h} rx={r} fill="#5a3d22" opacity={0.13} />
    <rect x={x} y={y} width={w} height={h} rx={r} fill={nen} stroke={vien} strokeWidth={3} />
    {children}
  </g>
);

/* ---------- bong bóng lời thì thầm ---------- */
export const BongNoi = ({x, y, w = 150, h = 90, huong = 1, t = 0, mau = '#ffffff'}: {x: number; y: number; w?: number; h?: number; huong?: 1 | -1; t?: number; mau?: string}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={4} cy={h / 2 + 8} rx={w / 2} ry={h / 2} fill="#5a3d22" opacity={0.1} />
    <ellipse cx={0} cy={h / 2} rx={w / 2} ry={h / 2} fill={mau} stroke="#e7d6b8" strokeWidth={3} />
    <path d={`M ${huong * (w / 2 - 36)} ${h - 8} L ${huong * (w / 2 - 6)} ${h + 30} L ${huong * (w / 2 - 66)} ${h - 2} Z`} fill={mau} stroke="#e7d6b8" strokeWidth={3} strokeLinejoin="round" />
    <ellipse cx={0} cy={h / 2} rx={w / 2 - 3} ry={h / 2 - 3} fill={mau} />
    {[-1, 0, 1].map((i) => (
      <circle key={i} cx={i * 30} cy={h / 2 + 2 * Math.sin(t * 5 + i)} r={7} fill="#b9a37c" opacity={0.6 + 0.4 * Math.sin(t * 4 + i * 1.2)} />
    ))}
  </g>
);

/* ---------- đồ nội thất ---------- */
/** Ghế bành sau người ngồi (gốc: giữa, chạm đất). Người ngồi (ngoi) đặt cùng gốc, vẽ sau. */
export const GheBanh = ({s = 1, mau = '#b4764d'}: {s?: number; mau?: string}) => (
  <g transform={`scale(${s})`}>
    <Bong x={0} y={6} rx={170} ry={22} />
    <rect x={-104} y={-140} width={14} height={140} rx={5} fill="#7a4d2f" />
    <rect x={90} y={-140} width={14} height={140} rx={5} fill="#7a4d2f" />
    <rect x={-126} y={-488} width={252} height={350} rx={50} fill={mau} />
    <rect x={-106} y={-468} width={212} height={304} rx={38} fill="#fff" opacity={0.13} />
    <g stroke="#000" strokeOpacity={0.1} strokeWidth={4} strokeLinecap="round" fill="none">
      <path d="M -50 -440 V -190 M 0 -440 V -190 M 50 -440 V -190" />
    </g>
    <rect x={-160} y={-270} width={62} height={170} rx={26} fill={mau} />
    <rect x={98} y={-270} width={62} height={170} rx={26} fill={mau} />
    <rect x={-152} y={-264} width={20} height={150} rx={10} fill="#fff" opacity={0.16} />
    <rect x={-140} y={-210} width={280} height={72} rx={28} fill="#c98a5d" />
    <rect x={-140} y={-210} width={280} height={14} rx={7} fill="#fff" opacity={0.2} />
  </g>
);

/** Ghế đẩu nhỏ / bàn tròn nhỏ (mặt bàn ở y = 0, gốc giữa mặt bàn) */
export const BanTron = ({r = 120, cao = 190}: {r?: number; cao?: number}) => (
  <g>
    <Bong x={0} y={cao + 4} rx={r * 0.9} ry={14} />
    <rect x={-8} y={10} width={16} height={cao - 10} fill="#8a5a36" />
    <ellipse cx={0} cy={cao} rx={r * 0.55} ry={10} fill="#8a5a36" />
    <ellipse cx={0} cy={8} rx={r} ry={20} fill="#9a6a44" />
    <ellipse cx={0} cy={0} rx={r} ry={20} fill="url(#d2-ban-go)" />
    <ellipse cx={-r * 0.25} cy={-4} rx={r * 0.5} ry={7} fill="#fff" opacity={0.22} />
  </g>
);

/* ---------- đồng hồ treo tường ---------- */
export const DongHoTuong = ({r = 100, t = 0}: {r?: number; t?: number}) => {
  const phut = t * 38;
  const giay = Math.floor(t * 3) * 6 * 5;
  const mau = (rr: number, a: number): [number, number] => [rr * Math.sin((a * Math.PI) / 180), -rr * Math.cos((a * Math.PI) / 180)];
  const a = phut % 360;
  const [px, py] = mau(r * 0.62, a);
  const [gx, gy] = mau(r * 0.4, a / 12 + 30);
  const [sx, sy] = mau(r * 0.7, giay);
  const [ax, ay] = mau(r * 0.78, a);
  return (
    <g>
      <ellipse cx={6} cy={r + 6} rx={r} ry={r * 0.22} fill="url(#vg-bong)" />
      <circle r={r + 14} fill="#8a6a4a" />
      <circle r={r + 14} fill="none" stroke="#fff" strokeOpacity={0.22} strokeWidth={4} />
      <circle r={r} fill="#fffaf2" />
      <path d={`M 0 0 L 0 ${-r * 0.78} A ${r * 0.78} ${r * 0.78} 0 ${a > 180 ? 1 : 0} 1 ${ax} ${ay} Z`} fill={DO} opacity={0.2} />
      {Array.from({length: 12}, (_, i) => (
        <line key={i} x1={0} y1={-r * (i % 3 === 0 ? 0.8 : 0.86)} x2={0} y2={-r * 0.93} stroke={NAVY} strokeWidth={i % 3 === 0 ? 7 : 4} strokeLinecap="round" transform={`rotate(${i * 30})`} />
      ))}
      <line x1={0} y1={0} x2={gx} y2={gy} stroke={NAVY} strokeWidth={9} strokeLinecap="round" />
      <line x1={0} y1={0} x2={px} y2={py} stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
      <line x1={0} y1={0} x2={sx} y2={sy} stroke={DO} strokeWidth={3} strokeLinecap="round" />
      <circle r={9} fill={DO} />
      <path d={`M ${-r * 0.6} ${-r * 0.5} A ${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.2} ${-r * 0.78}`} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};

/* ---------- bàn tay, tai, kim lể ---------- */
/** Bàn tay nhìn từ mu bàn tay, ngón hướng lên: có móng, nếp khớp, gân, cổ tay và cổ tay áo. Cao ~ 470 (y từ -172 đến 300). Đầu ngón trỏ ở (-72, -150). */
export const BanTayDep = () => {
  const ngon = [
    {x: -72, top: -150, w: 42},
    {x: -22, top: -172, w: 44},
    {x: 28, top: -156, w: 42},
    {x: 72, top: -112, w: 38},
  ];
  const capsule = (x: number, top: number, w: number, day = 30) => `M ${x - w / 2} ${day} V ${top + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${top + w / 2} V ${day} Z`;
  return (
    <g>
      {/* cổ tay + tay áo */}
      <path d="M -84 110 L -78 290 L 78 290 L 84 110 Z" fill={DA} stroke={DA_VIEN} strokeWidth={4} />
      <path d="M -100 236 L 100 236 L 108 330 L -108 330 Z" fill="#8fb3d9" />
      <path d="M -100 236 L 100 236 L 100 250 L -100 250 Z" fill="#6f93bd" />
      <path d="M -70 262 Q -60 300 -70 326 M 10 258 Q 20 296 12 328 M 72 262 Q 82 296 76 324" stroke="#000" strokeOpacity={0.12} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* ngón cái */}
      <g transform="rotate(-38 -90 74)">
        <path d={capsule(-90, -36, 48, 90)} fill={DA} stroke={DA_VIEN} strokeWidth={4} />
        <rect x={-102} y={-30} width={24} height={36} rx={12} fill="#fbe3d6" stroke={DA_VIEN} strokeWidth={2.5} />
        <path d="M -104 22 q 14 7 28 0" stroke={DA_VIEN} strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
      {/* lòng bàn */}
      <rect x={-98} y={-8} width={196} height={160} rx={62} fill={DA} stroke={DA_VIEN} strokeWidth={4} />
      <rect x={-90} y={-14} width={180} height={50} fill={DA} />
      <path d="M 70 20 C 96 50 98 110 66 150 C 92 120 100 60 84 14 Z" fill="#000" opacity={0.06} />
      {/* ngón */}
      {ngon.map((f, i) => (
        <g key={i}>
          <path d={capsule(f.x, f.top, f.w)} fill={DA} stroke={DA_VIEN} strokeWidth={4} />
          <path d={`M ${f.x + f.w * 0.22} ${f.top + 26} V 26`} stroke="#000" strokeOpacity={0.05} strokeWidth={f.w * 0.3} strokeLinecap="round" />
          <rect x={f.x - f.w * 0.3} y={f.top + 6} width={f.w * 0.6} height={36} rx={f.w * 0.26} fill="#fbe3d6" stroke={DA_VIEN} strokeWidth={2.5} />
          <rect x={f.x - f.w * 0.2} y={f.top + 10} width={f.w * 0.16} height={20} rx={4} fill="#fff" opacity={0.6} />
          <path d={`M ${f.x - 10} ${f.top + (30 - f.top) * 0.42} q 10 6 20 0 M ${f.x - 10} ${f.top + (30 - f.top) * 0.74} q 10 6 20 0`} stroke={DA_VIEN} strokeWidth={3} fill="none" strokeLinecap="round" />
          <path d={`M ${f.x} 40 L ${f.x * 0.92} 120`} stroke={DA_VIEN} strokeWidth={3} opacity={0.35} strokeLinecap="round" />
        </g>
      ))}
      <path d="M -60 6 q 12 8 24 0 M -10 6 q 12 8 24 0 M 40 6 q 12 8 24 0" stroke={DA_VIEN} strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" />
    </g>
  );
};

/** Kim lể: đầu nhọn ở gốc (0, 0), thân toả theo +x (xoay bằng transform bên ngoài) */
export const KimLe = ({dai = 190}: {dai?: number}) => (
  <g>
    <rect x={0} y={-2.5} width={dai * 0.58} height={5} rx={2.5} fill="url(#d2-kim-loai)" />
    <path d={`M 0 0 L 22 -2.5 L 22 2.5 Z`} fill="#7f8b99" />
    <rect x={dai * 0.58} y={-13} width={dai * 0.42} height={26} rx={9} fill={NAVY} />
    {[0.66, 0.74, 0.82, 0.9].map((u, i) => <rect key={i} x={dai * u} y={-13} width={4} height={26} fill="#fff" opacity={0.28} />)}
    <rect x={dai * 0.58} y={-11} width={dai * 0.42} height={6} rx={3} fill="#fff" opacity={0.25} />
  </g>
);

/** Tai nhìn nghiêng trên mảng đầu có tóc, kim chạm dái tai, giọt đỏ phẳng nhỏ (cao ~ 520; tai ở quanh (0, 20), dái tai ở (6, 128)) */
export const TaiDep = ({p = 1}: {p?: number}) => (
  <g>
    <path d="M -300 -150 C -280 -290 -60 -330 70 -240 C 140 -190 150 -100 156 -20 L 170 150 C 170 250 100 330 -30 350 L -300 350 Z" fill={DA} stroke={DA_VIEN} strokeWidth={5} />
    <path d="M -300 -150 C -280 -290 -60 -330 70 -240 C 20 -200 -40 -150 -70 -70 C -100 -20 -190 -30 -300 -40 Z" fill={TOC_NAU} />
    <path d="M -240 -200 C -180 -260 -80 -280 0 -250" stroke="#fff" strokeOpacity={0.22} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M 0 -110 C 78 -122 118 -46 86 22 C 70 62 54 100 28 126 C 2 148 -30 126 -34 92 C -38 62 -62 44 -64 -6 C -62 -70 -32 -104 0 -110 Z" fill="#efbf98" stroke={DA_VIEN} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 2 -80 C 54 -84 76 -28 52 20 C 42 44 30 66 14 82" fill="none" stroke={DA_VIEN} strokeWidth={6} strokeLinecap="round" />
    <path d="M -18 -22 C -40 -8 -34 30 -18 44 C -2 56 18 40 14 16 C 10 -2 -4 -10 -18 -22 Z" fill="#c98f64" opacity={0.65} />
    <path d="M -34 40 C -48 52 -44 78 -30 84" fill="none" stroke={DA_VIEN} strokeWidth={5} strokeLinecap="round" />
    <path d="M -50 -40 C -64 -10 -60 24 -50 40" fill="none" stroke={DA_VIEN} strokeWidth={5} strokeLinecap="round" opacity={0.6} />
    <g opacity={smooth(p)}>
      <path d="M 14 140 C 14 140 4 158 4 166 C 4 173 9 178 14 178 C 19 178 24 173 24 166 C 24 158 14 140 14 140 Z" fill={MAU_MAU} />
    </g>
  </g>
);

/* ---------- ăn uống ---------- */
export const LyNuocDep = ({t = 0}: {t?: number}) => (
  <g>
    <Bong x={0} y={104} rx={60} ry={10} />
    <path d="M -50 -96 L 50 -96 L 40 92 Q 39 104 27 104 L -27 104 Q -39 104 -40 92 Z" fill="#eef8fd" stroke="#9fc5dc" strokeWidth={5} strokeLinejoin="round" />
    <path d={`M -47 -26 Q ${-24} ${-34 + 3 * Math.sin(t * 3)} 0 -26 T 47 -26 L 40 92 Q 39 104 27 104 L -27 104 Q -39 104 -40 92 Z`} fill="#8fc4e8" />
    <path d="M -47 -26 Q -24 -34 0 -26 T 47 -26" fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={4} />
    <path d="M -30 -80 L -24 70" stroke="#fff" strokeOpacity={0.75} strokeWidth={8} strokeLinecap="round" />
    <path d="M 30 -80 L 26 40" stroke="#fff" strokeOpacity={0.35} strokeWidth={4} strokeLinecap="round" />
  </g>
);

export const BatChaoDep = ({t = 0}: {t?: number}) => (
  <g>
    <Bong x={0} y={112} rx={110} ry={14} />
    {[-30, 0, 30].map((x, i) => (
      <path key={i} d={`M ${x} -34 C ${x - 14} -56 ${x + 14} -76 ${x} -100`} fill="none" stroke="#cfc8ba" strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.35 * Math.sin(t * 2 + i)} transform={`translate(0 ${-5 * Math.sin(t * 1.6 + i)})`} />
    ))}
    <path d="M -92 0 H 92 C 92 70 46 112 0 112 C -46 112 -92 70 -92 0 Z" fill="#fbefe0" stroke="#c8a77a" strokeWidth={5} strokeLinejoin="round" />
    <path d="M -80 28 C -40 52 40 52 80 28" fill="none" stroke="#e8b97a" strokeWidth={6} strokeLinecap="round" />
    <path d="M -60 70 C -30 90 30 90 60 70" fill="none" stroke="#e8b97a" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
    <ellipse cx={0} cy={0} rx={92} ry={22} fill="#fff7e8" stroke="#e0c9a0" strokeWidth={4} />
    <ellipse cx={0} cy={2} rx={74} ry={15} fill="#f6e3c0" />
    <path d="M -50 -2 q 14 -6 28 0 M -8 4 q 14 -6 28 0 M 24 -4 q 12 -5 24 0" stroke="#e6cf9c" strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
);

export const ThiaDep = () => (
  <g>
    <rect x={0} y={-5} width={130} height={10} rx={5} fill="url(#d2-kim-loai)" />
    <ellipse cx={142} cy={0} rx={30} ry={20} fill="url(#d2-kim-loai)" stroke="#7f8b99" strokeWidth={3} />
    <ellipse cx={146} cy={-3} rx={20} ry={11} fill="#f6e3c0" />
  </g>
);

/* ---------- thuốc ---------- */
export const ViThuocDep = () => (
  <g>
    <rect x={-96} y={-62} width={192} height={124} rx={18} fill="#e8eef3" stroke={XAM_VIEN} strokeWidth={5} />
    <rect x={-96} y={-62} width={192} height={124} rx={18} fill="url(#vg-sang)" opacity={0.5} />
    {[0, 1].flatMap((h) => [0, 1, 2, 3].map((c) => (
      <g key={`${h}${c}`} transform={`translate(${-66 + c * 44} ${-26 + h * 52})`}>
        <circle r={18} fill="#ffffff" stroke="#b9c3ce" strokeWidth={3.5} />
        <ellipse rx={10} ry={5.5} transform="rotate(-30)" fill={(h + c) % 2 ? '#f2c14e' : '#e58f84'} />
        <path d="M -10 -8 A 14 14 0 0 1 4 -14" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    )))}
  </g>
);

export const LoThuocDep = () => (
  <g>
    <Bong x={0} y={124} rx={64} ry={10} />
    <rect x={-52} y={-38} width={104} height={160} rx={16} fill="#d98c3a" stroke="#a8641f" strokeWidth={5} />
    <rect x={-44} y={-30} width={20} height={146} rx={8} fill="#fff" opacity={0.2} />
    <rect x={-27} y={-76} width={54} height={44} fill="#d98c3a" stroke="#a8641f" strokeWidth={5} />
    <rect x={-37} y={-108} width={74} height={34} rx={8} fill="#ffffff" stroke="#c9c2b4" strokeWidth={5} />
    {[-22, -8, 6, 20].map((x) => <line key={x} x1={x} y1={-104} x2={x} y2={-80} stroke="#e1ddd4" strokeWidth={3} />)}
    <rect x={-42} y={8} width={84} height={76} rx={8} fill="#ffffff" />
    <line x1={-26} y1={30} x2={26} y2={30} stroke="#d5d9de" strokeWidth={7} strokeLinecap="round" />
    <line x1={-26} y1={52} x2={12} y2={52} stroke="#d5d9de" strokeWidth={7} strokeLinecap="round" />
    <path d="M -10 64 h 12 M -4 58 v 12" stroke={XANH_LA} strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** Tủ thuốc treo tường, cửa mở: 3 tầng có lọ, vỉ, hộp, ống. Rộng 520, cao 640, gốc ở giữa-trên. */
export const TuThuoc = ({t = 0}: {t?: number}) => {
  const tang = [-190, 0, 190];
  const mauHop = ['#e8b0a2', '#9fc5dc', '#f2c14e', '#a9cfa4', '#c8b4dc'];
  return (
    <g>
      <rect x={-250} y={-300} width={510} height={640} rx={24} fill="#5a3d22" opacity={0.14} transform="translate(10 18)" />
      <rect x={-260} y={-320} width={520} height={640} rx={24} fill="#a8733f" />
      <rect x={-240} y={-300} width={480} height={600} rx={14} fill="#f6efe2" />
      <rect x={-240} y={-300} width={480} height={600} rx={14} fill="url(#vg-toi)" opacity={0.5} />
      {tang.map((y, i) => (
        <g key={i}>
          <rect x={-240} y={y + 78} width={480} height={14} fill="#c9a679" />
          <rect x={-240} y={y + 78} width={480} height={4} fill="#fff" opacity={0.3} />
          {i === 0 && (
            <g>
              {[-190, -120, -60].map((x, j) => (
                <g key={j} transform={`translate(${x} ${y + 76})`}>
                  <rect x={-24} y={-86} width={48} height={86} rx={8} fill={['#d98c3a', '#9fc5dc', '#d98c3a'][j]} />
                  <rect x={-18} y={-110} width={36} height={26} rx={5} fill="#fff" />
                  <rect x={-20} y={-60} width={40} height={36} rx={4} fill="#fff" opacity={0.9} />
                </g>
              ))}
              {[20, 100, 170].map((x, j) => (
                <rect key={j} x={x - 26} y={y + 76 - 64 - j * 6} width={52} height={64 + j * 6} rx={5} fill={mauHop[j]} stroke="#fff" strokeOpacity={0.4} strokeWidth={3} />
              ))}
            </g>
          )}
          {i === 1 && (
            <g>
              {[-180, -110, -40].map((x, j) => (
                <rect key={j} x={x - 30} y={y + 76 - 70} width={60} height={70} rx={6} fill={mauHop[(j + 2) % 5]} />
              ))}
              {[40, 100, 160, 210].map((x, j) => (
                <rect key={j} x={x - 16} y={y + 76 - 56} width={32} height={56} rx={14} fill={j % 2 ? '#e8b0a2' : '#fff'} stroke="#c9c2b4" strokeWidth={3} />
              ))}
            </g>
          )}
          {i === 2 && (
            <g>
              {[-190, -120].map((x, j) => (
                <g key={j} transform={`translate(${x} ${y + 76})`}>
                  <rect x={-34} y={-30} width={68} height={30} rx={6} fill="#e8eef3" stroke={XAM_VIEN} strokeWidth={3} />
                  {[-18, 0, 18].map((c) => <circle key={c} cx={c} cy={-15} r={6} fill="#f2c14e" />)}
                </g>
              ))}
              {[-30, 40, 110, 180].map((x, j) => (
                <g key={j} transform={`translate(${x} ${y + 76})`}>
                  <rect x={-12} y={-92 + 8 * (j % 2)} width={24} height={92 - 8 * (j % 2)} rx={6} fill={mauHop[(j + 1) % 5]} />
                  <rect x={-9} y={-100 + 8 * (j % 2)} width={18} height={12} rx={3} fill="#fff" />
                </g>
              ))}
            </g>
          )}
        </g>
      ))}
      <rect x={-250} y={-320} width={20} height={640} rx={8} fill="#fff" opacity={0.1} />
      {/* cửa mở nghiêng bên phải */}
      <path d="M 260 -320 L 372 -296 L 372 296 L 260 320 Z" fill="#b9834f" stroke="#8a5a36" strokeWidth={4} strokeLinejoin="round" />
      <path d="M 276 -280 L 356 -262 L 356 262 L 276 280 Z" fill="#d6a26b" opacity={0.8} />
      <circle cx={282 + 4 * Math.sin(t)} cy={0} r={0} fill="none" />
    </g>
  );
};

/** Ô vuông có vạch chữ thập xanh (huy hiệu nhà thuốc), không chữ */
export const BienThuoc = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-60} y={-60} width={120} height={120} rx={22} fill="#fff" stroke="#bfe0c4" strokeWidth={6} />
    <path d="M -16 -42 H 16 V -16 H 42 V 16 H 16 V 42 H -16 V 16 H -42 V -16 H -16 Z" fill={XANH_LA} />
    <path d="M -16 -42 H 16" stroke="#fff" strokeOpacity={0.35} strokeWidth={4} />
  </g>
);

/** Hộp chia thuốc theo ngày: 7 ngăn có nắp màu (rộng 260, cao 80), gốc ở đáy giữa */
export const HopChiaThuoc = ({mo = 0}: {mo?: number}) => {
  const mau = ['#e8b0a2', '#f2c14e', '#a9cfa4', '#9fc5dc', '#c8b4dc', '#f0a77e', '#bfe0c4'];
  return (
    <g>
      <Bong x={0} y={4} rx={150} ry={12} />
      <rect x={-130} y={-72} width={260} height={72} rx={14} fill="#f4f7fb" stroke="#bccad8" strokeWidth={4} />
      {mau.map((m, i) => {
        const x = -118 + i * 33;
        const lat = i === 2 ? mo : 0;
        return (
          <g key={i}>
            <rect x={x} y={-64} width={28} height={56} rx={6} fill="#dde6ee" />
            {lat > 0.1 && <circle cx={x + 14} cy={-34} r={7} fill="#f2c14e" stroke="#fff" strokeWidth={2} />}
            <rect x={x - 1} y={-68 - 20 * lat} width={30} height={20} rx={6} fill={m} transform={lat > 0 ? `rotate(${-30 * lat} ${x} ${-48})` : undefined} />
          </g>
        );
      })}
    </g>
  );
};

/* ---------- huyết áp ---------- */
/** Máy đo huyết áp bắp tay để bàn: thân trắng, màn hình có tim nhấp nháy + vạch, nút bấm, cổng ống. Rộng 220, cao 150; gốc ở đáy giữa. */
export const MayDoHuyetAp = ({t = 0, chay = true}: {t?: number; chay?: boolean}) => {
  const nhip = chay ? 0.5 + 0.5 * Math.sin(t * 6) : 0;
  return (
    <g>
      <Bong x={0} y={6} rx={130} ry={12} />
      <rect x={-110} y={-150} width={220} height={150} rx={24} fill="#f4f7fb" stroke="#bccad8" strokeWidth={5} />
      <rect x={-110} y={-150} width={220} height={150} rx={24} fill="url(#vg-sang)" opacity={0.5} />
      <rect x={-92} y={-132} width={184} height={80} rx={12} fill="#16314d" />
      <rect x={-92} y={-132} width={184} height={80} rx={12} fill="url(#d2-kinh)" opacity={0.4} />
      <g transform={`translate(-52 -92) scale(${1 + 0.12 * nhip})`}>
        <path d="M 0 16 C -26 -2 -18 -22 0 -10 C 18 -22 26 -2 0 16 Z" fill="#ff7b6b" />
      </g>
      {[0, 1, 2].map((i) => <rect key={i} x={-8 + i * 0} y={-120 + i * 22} width={80 - i * 16} height={10} rx={5} fill={i === 2 ? '#5fe08f' : '#7cc4ff'} opacity={0.9} />)}
      <circle cx={-56} cy={-24} r={13} fill="#e3e9f0" stroke="#bccad8" strokeWidth={3} />
      <circle cx={0} cy={-24} r={13} fill={XANH_LA} stroke="#2f6e3e" strokeWidth={3} />
      <circle cx={56} cy={-24} r={13} fill="#e3e9f0" stroke="#bccad8" strokeWidth={3} />
      <rect x={106} y={-100} width={16} height={34} rx={6} fill="#9aa7b5" />
    </g>
  );
};

/** Băng quấn bắp tay (một khoang hình chữ nhật dài w x h, nền xanh đậm, miếng dán, vạch phồng theo `phong` 0..1). Gốc ở tâm, trục dài theo +y. */
export const BangQuanTay = ({w = 86, h = 112, phong = 0}: {w?: number; h?: number; phong?: number}) => (
  <g>
    <rect x={-w / 2 - 3 * phong} y={-h / 2} width={w + 6 * phong} height={h} rx={16} fill="#2f5d8f" stroke="#1e4166" strokeWidth={4} />
    <rect x={-w / 2 - 3 * phong} y={-h / 2} width={w + 6 * phong} height={h} rx={16} fill="url(#d2-kinh)" opacity={0.35} />
    <rect x={-w / 2 + 8} y={h / 2 - 34} width={w - 16} height={20} rx={6} fill="#dbe6f1" opacity={0.85} />
    <path d={`M ${-w / 2 + 10} ${-h / 2 + 22} H ${w / 2 - 10} M ${-w / 2 + 10} ${-h / 2 + 36} H ${w / 2 - 10}`} stroke="#fff" strokeOpacity={0.35} strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** Mạch cắt ngang: ba lớp thành mạch, lòng mạch đầy máu, mũi tên áp lực đẩy ra ngoài theo nhịp. r = bán kính ngoài. */
export const MachCatNgang = ({t = 0, r = 130, cang = 1}: {t?: number; r?: number; cang?: number}) => {
  const nhip = 0.5 + 0.5 * Math.sin(t * 5.2);
  const rl = r * (0.52 + 0.1 * cang * nhip);
  return (
    <g>
      <circle r={r} fill="#e9b6a8" stroke="#c9675d" strokeWidth={4} />
      <circle r={r * 0.82} fill="#e58f84" />
      <circle r={r * 0.66} fill="#f0a59b" />
      <circle r={rl} fill="#d9483b" />
      <circle r={rl} fill="url(#vg-sang)" opacity={0.35} />
      {Array.from({length: 7}, (_, i) => {
        const a = ngau(i + 4) * 6.28 + t * 0.6;
        const d = rl * 0.62 * ngau(i + 9);
        return (
          <g key={i} transform={`translate(${d * Math.cos(a)} ${d * Math.sin(a)}) rotate(${i * 40})`}>
            <ellipse rx={13} ry={8} fill="#ef6a5c" stroke="#a8322b" strokeWidth={2} />
            <ellipse rx={5} ry={3} fill="#c0392b" />
          </g>
        );
      })}
      {Array.from({length: 8}, (_, i) => {
        const a = (i * 45 * Math.PI) / 180;
        const r0 = rl + 6 + 8 * nhip;
        const r1 = r0 + 34;
        return (
          <g key={i} opacity={0.35 + 0.6 * nhip * cang} stroke={DO} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d={`M ${r0 * Math.cos(a)} ${r0 * Math.sin(a)} L ${r1 * Math.cos(a)} ${r1 * Math.sin(a)}`} />
            <path d={`M ${(r1 - 12) * Math.cos(a - 0.2)} ${(r1 - 12) * Math.sin(a - 0.2)} L ${r1 * Math.cos(a)} ${r1 * Math.sin(a)} L ${(r1 - 12) * Math.cos(a + 0.2)} ${(r1 - 12) * Math.sin(a + 0.2)}`} />
          </g>
        );
      })}
    </g>
  );
};

/* ---------- mạch hẹp cắt dọc, tim ---------- */
const profilMang = (x: number) => {
  const u = Math.abs(x) / 200;
  return u >= 1 ? 0 : 88 * Math.pow(1 - u * u, 1.4);
};

/** Động mạch cắt dọc (rộng 760, gốc ở tâm lòng mạch): ba lớp thành, mảng bám (lõi mỡ vàng + mũ xơ), hạt máu bị chặn hẹp, cục máu hình thành trên mảng khi `p` 0..1. */
export const MachHepCatDoc = ({t = 0, p = 0}: {t?: number; p?: number}) => (
  <g>
    <clipPath id="d2-clip-hep">
      <rect x={-380} y={-190} width={760} height={380} rx={22} />
    </clipPath>
    <g clipPath="url(#d2-clip-hep)">
      <rect x={-380} y={-190} width={760} height={380} fill="#f8dcd5" />
      {/* thành trên và dưới */}
      {[1, -1].map((sg) => (
        <g key={sg}>
          <rect x={-380} y={sg === 1 ? 98 : -190} width={760} height={92} fill="#e9b6a8" />
          <rect x={-380} y={sg === 1 ? 98 : -108} width={760} height={sg === 1 ? 52 : 10} fill="#e58f84" opacity={sg === 1 ? 1 : 0} />
          <rect x={-380} y={sg === 1 ? 98 : -150} width={760} height={sg === 1 ? 54 : 52} fill="#e58f84" />
          <rect x={-380} y={sg === 1 ? 92 : -100} width={760} height={10} fill="#f0a59b" />
        </g>
      ))}
      <rect x={-380} y={-190} width={760} height={92} fill="none" />
      <path d="M -380 -190 H 380" stroke="#c9675d" strokeWidth={6} />
      <path d="M -380 190 H 380" stroke="#c9675d" strokeWidth={6} />
      <g stroke="#fff" strokeOpacity={0.25} strokeWidth={4} fill="none" strokeLinecap="round">
        <path d="M -340 -128 H 340 M -340 128 H 340" />
      </g>
      {/* mảng bám */}
      <path d="M -210 98 C -130 98 -90 24 0 10 C 90 24 130 98 210 98 Z" fill="#f3dec0" stroke="#d9b98f" strokeWidth={4} />
      <path d="M -120 98 C -92 60 -44 52 0 52 C 50 52 94 62 120 98 Z" fill="#f2c14e" stroke="#d9a02e" strokeWidth={3} />
      <path d="M -70 80 L -56 66 M -20 74 L -8 58 M 34 76 L 48 60 M 76 84 L 90 70" stroke="#fff4c4" strokeWidth={5} strokeLinecap="round" />
      <path d="M -150 92 C -120 54 -70 30 -10 22" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={6} strokeLinecap="round" />
      {/* hạt máu */}
      {Array.from({length: 16}, (_, i) => {
        const u = (((t * 0.2 + i / 16 + 0.07 * ngau(i)) % 1) + 1) % 1;
        const x = -350 + u * 700;
        const trenMang = 98 - profilMang(x);
        const y = -84 + ((trenMang - 12) + 84) * ngau(i + 2) * 0.9 - 4;
        const vo = Math.abs(x) < 200 ? 1.5 : 1;
        return (
          <g key={i} transform={`translate(${x + (Math.abs(x) < 200 ? 0 : 0)} ${Math.min(y, trenMang - 12)}) rotate(${i * 30 + t * 40})`} opacity={vo > 0 ? 0.95 : 1}>
            <ellipse rx={13} ry={8} fill="#d9483b" stroke="#8f2a24" strokeWidth={2} />
            <ellipse rx={5} ry={3} fill="#a8322b" />
          </g>
        );
      })}
    </g>
    <rect x={-380} y={-190} width={760} height={380} rx={22} fill="none" stroke="#c9675d" strokeWidth={4} opacity={0} />
    {/* cục máu trên mảng bám */}
    <g transform={`translate(0 -20)`}>
      <CucMau s={1.35 * (0.4 + 0.6 * smooth(p))} p={p} />
    </g>
  </g>
);

const bezier = (p0: [number, number], p1: [number, number], p2: [number, number], p3: [number, number], n = 28): [number, number][] =>
  Array.from({length: n + 1}, (_, i) => {
    const u = i / n;
    const a = (1 - u) ** 3;
    const b = 3 * (1 - u) ** 2 * u;
    const c = 3 * (1 - u) * u * u;
    const d = u ** 3;
    return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]];
  });

/** Đường đi từ tim lên não (toạ độ cục bộ của khung tim-não ở c6-3) */
export const DUONG_TIM_NAO = bezier([-169, -5], [-160, -250], [120, -250], [200, 10]);
export const dTimNao = DUONG_TIM_NAO.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
export const diemTimNao = (u: number) => diemTrenDuong(DUONG_TIM_NAO, u);

/** Tim giải phẫu đơn giản, không mặt (cao ~ 380). Đập nhẹ theo `t`. */
export const TimGiaiPhau = ({t = 0}: {t?: number}) => {
  const nhip = Math.pow(Math.max(0, Math.sin(t * 5.5)), 4);
  const sc = 1 + 0.04 * nhip;
  return (
    <g>
      <Bong x={-30} y={200} rx={140} ry={16} />
      <g transform={`rotate(16) scale(${sc})`}>
      {/* động mạch chủ + thân phổi + tĩnh mạch chủ */}
      <path d="M 24 -78 C 24 -150 84 -180 120 -130" fill="none" stroke="#c9675d" strokeWidth={58} strokeLinecap="round" />
      <path d="M 24 -78 C 24 -150 84 -180 120 -130" fill="none" stroke="#f0a59b" strokeWidth={44} strokeLinecap="round" />
      <path d="M -40 -80 C -54 -140 -100 -150 -124 -112" fill="none" stroke="#5f7db2" strokeWidth={42} strokeLinecap="round" />
      <path d="M -40 -80 C -54 -140 -100 -150 -124 -112" fill="none" stroke="#8fa8d4" strokeWidth={30} strokeLinecap="round" />
      <path d="M -108 -40 C -130 -90 -150 -120 -150 -170" fill="none" stroke="#5f7db2" strokeWidth={34} strokeLinecap="round" />
      <path d="M -108 -40 C -130 -90 -150 -120 -150 -170" fill="none" stroke="#8fa8d4" strokeWidth={22} strokeLinecap="round" />
      {/* thân tim */}
      <path d="M -26 -78 C -140 -100 -176 10 -122 94 C -78 158 -8 196 22 206 C 108 158 166 64 142 -24 C 120 -100 44 -98 -26 -78 Z" fill="#cf4f43" stroke="#8f2a24" strokeWidth={6} strokeLinejoin="round" />
      <path d="M -122 94 C -78 158 -8 196 22 206 C 40 196 60 180 76 164 C 30 176 -40 150 -84 92 Z" fill="#a8322b" opacity={0.45} />
      <path d="M -8 -70 C -4 20 14 130 22 200" fill="none" stroke="#8f2a24" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      {/* tâm nhĩ (tai nhĩ) */}
      <path d="M -126 -40 C -176 -50 -172 38 -120 40 C -100 20 -106 -20 -126 -40 Z" fill="#e0645a" stroke="#8f2a24" strokeWidth={4} />
      <path d="M 132 -34 C 176 -50 186 36 136 44 C 120 20 122 -16 132 -34 Z" fill="#e0645a" stroke="#8f2a24" strokeWidth={4} />
      {/* mạch vành */}
      <path d="M -60 -50 C -96 0 -78 70 -40 118 M 70 -40 C 108 10 96 80 60 130" fill="none" stroke="#7d2420" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
      <path d="M -70 -26 C -94 10 -86 50 -64 84" fill="none" stroke="#f2c14e" strokeWidth={4} strokeLinecap="round" opacity={0.85} />
      <ellipse cx={-70} cy={-24} rx={34} ry={20} transform="rotate(-30 -70 -24)" fill="#fff" opacity={0.2} />
      </g>
    </g>
  );
};

/* ---------- pictogram người (c6-4) ---------- */
export const NguoiPicto = ({x, y, s = 1, mau, vien, nua = false, bay = 0}: {x: number; y: number; s?: number; mau: string; vien?: string; nua?: boolean; bay?: number}) => (
  <g transform={`translate(${x} ${y + bay}) scale(${s})`}>
    <clipPath id="d2-clip-nua">
      <rect x={-30} y={-90} width={30} height={180} />
    </clipPath>
    <ellipse cx={0} cy={90} rx={30} ry={7} fill="url(#vg-bong)" />
    <g fill={mau} stroke={vien} strokeWidth={vien ? 4 : 0}>
      <circle cx={0} cy={-62} r={22} />
      <path d="M -34 -32 H 34 C 40 -32 42 -26 42 -20 V 30 C 42 36 38 38 34 38 H 24 V 84 C 24 90 20 92 16 92 H 4 V 40 H -4 V 92 H -16 C -20 92 -24 90 -24 84 V 38 H -34 C -38 38 -42 36 -42 30 V -20 C -42 -26 -40 -32 -34 -32 Z" />
    </g>
    {nua && (
      <g clipPath="url(#d2-clip-nua)">
        <circle cx={0} cy={-62} r={22} fill="#f6efe2" />
        <path d="M -34 -32 H 34 C 40 -32 42 -26 42 -20 V 30 C 42 36 38 38 34 38 H 24 V 84 C 24 90 20 92 16 92 H 4 V 40 H -4 V 92 H -16 C -20 92 -24 90 -24 84 V 38 H -34 C -38 38 -42 36 -42 30 V -20 C -42 -26 -40 -32 -34 -32 Z" fill="#f6efe2" />
      </g>
    )}
  </g>
);

/* ---------- chín biểu tượng nguy cơ (khung -70..70) ---------- */
export const NguyCo = ({loai, t = 0}: {loai: 'duong' | 'momau' | 'tim' | 'thuocla' | 'can' | 'ngoi' | 'muoi' | 'bia' | 'tia'; t?: number}) => {
  switch (loai) {
    case 'duong':
      return (
        <g>
          <rect x={-34} y={-64} width={68} height={116} rx={16} fill="#3f5f86" stroke="#27405d" strokeWidth={4} />
          <rect x={-26} y={-54} width={52} height={40} rx={7} fill="#cfe7f5" />
          <path d="M -20 -30 L -8 -40 L 2 -26 L 12 -36 L 20 -30" fill="none" stroke={NAVY} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={0} cy={18} r={12} fill="#7fc08b" stroke="#fff" strokeWidth={3} />
          <rect x={-8} y={52} width={16} height={22} rx={3} fill="#e3e9f0" stroke="#bccad8" strokeWidth={2.5} />
          <path d="M 0 -100 C 0 -100 -16 -76 -16 -66 C -16 -58 -9 -52 0 -52 C 9 -52 16 -58 16 -66 C 16 -76 0 -100 0 -100 Z" fill={MAU_MAU} stroke={MAU_MAU_TOI} strokeWidth={2.5} transform="translate(0 6)" />
        </g>
      );
    case 'momau':
      return (
        <g>
          <circle r={62} fill="#e9b6a8" stroke="#c9675d" strokeWidth={4} />
          <circle r={50} fill="#e58f84" />
          <circle r={36} fill="#d9483b" />
          {[[-12, 6, 12], [14, -8, 9], [8, 16, 10], [-16, -14, 7], [22, 12, 7]].map(([x, y, r], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={r} fill="#f2c14e" stroke="#d9a02e" strokeWidth={2} />
              <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.28} fill="#fff" opacity={0.7} />
            </g>
          ))}
        </g>
      );
    case 'tim':
      return (
        <g transform="scale(0.34) translate(0 -10)">
          <TimGiaiPhau t={t * 0.5} />
        </g>
      );
    case 'thuocla':
      return (
        <g>
          {[0, 1].map((i) => (
            <path key={i} d={`M ${40 + i * 14} -16 C ${22 + i * 14} -42 ${66 + i * 14} -52 ${46 + i * 14} ${-84 - 6 * Math.sin(t * 1.6 + i)}`} fill="none" stroke="#b9b2a8" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
          ))}
          <g transform="rotate(-14) translate(0 30)">
            <rect x={-70} y={-12} width={112} height={24} rx={5} fill="#fffaf2" stroke="#c9c2b4" strokeWidth={4} />
            <rect x={-70} y={-12} width={26} height={24} rx={5} fill="#e0a94a" stroke="#c9902e" strokeWidth={3} />
            <rect x={42} y={-12} width={16} height={24} rx={4} fill="#f06a3c" />
            <rect x={44} y={-9} width={5} height={18} fill="#ffd27a" />
          </g>
          <rect x={-62} y={52} width={124} height={16} rx={8} fill="#9aa7b5" opacity={0.8} />
          <ellipse cx={-10} cy={50} rx={40} ry={8} fill="#c9c2b4" opacity={0.7} />
        </g>
      );
    case 'can':
      return (
        <g>
          <rect x={-62} y={-44} width={124} height={92} rx={22} fill="#dfe6ec" stroke={XAM_VIEN} strokeWidth={5} />
          <rect x={-62} y={-44} width={124} height={40} rx={22} fill="url(#vg-sang)" opacity={0.7} />
          <path d="M -34 -4 A 34 34 0 0 1 34 -4 Z" fill="#fffaf2" stroke={XAM_VIEN} strokeWidth={4} />
          <path d="M 14 -6 A 20 20 0 0 1 28 -6 L 20 -6 Z" fill={DO} opacity={0.9} />
          <line x1={0} y1={-4} x2={20 * Math.sin(0.9 + 0.12 * Math.sin(t * 2))} y2={-4 - 24 * Math.cos(0.9 + 0.12 * Math.sin(t * 2))} stroke={DO} strokeWidth={5} strokeLinecap="round" />
          <circle cx={0} cy={-4} r={5} fill={NAVY} />
          <rect x={-52} y={48} width={22} height={10} rx={4} fill={XAM_VIEN} />
          <rect x={30} y={48} width={22} height={10} rx={4} fill={XAM_VIEN} />
          <path d="M -50 66 H 50" stroke="#f2c14e" strokeWidth={9} strokeLinecap="round" opacity={0.9} />
        </g>
      );
    case 'ngoi':
      return (
        <g transform="translate(0 66) scale(0.2)">
          <rect x={-180} y={-380} width={360} height={380} rx={60} fill="#b4764d" />
          <rect x={-220} y={-250} width={80} height={250} rx={34} fill="#9a6340" />
          <rect x={140} y={-250} width={80} height={250} rx={34} fill="#9a6340" />
          <rect x={-180} y={-190} width={360} height={110} rx={40} fill="#c98a5d" />
          <NguoiDung ngoi ao="#8fb3d9" quan="#4f5d75" toc="nam" mat="binh" tayT={[12, 60]} tayP={[12, 60]} />
        </g>
      );
    case 'muoi':
      return (
        <g>
          <g transform="rotate(24 0 10)">
            <path d="M -36 -24 L 36 -24 L 44 70 Q 44 82 32 82 L -32 82 Q -44 82 -44 70 Z" fill="#eaf3fa" stroke="#9bb6cc" strokeWidth={5} strokeLinejoin="round" />
            <path d="M -40 26 L 40 26 L 44 70 Q 44 82 32 82 L -32 82 Q -44 82 -44 70 Z" fill="#fff" />
            <path d="M -40 -24 L 40 -24 L 30 -62 Q 0 -78 -30 -62 Z" fill="#b9c3ce" stroke={XAM_VIEN} strokeWidth={4} strokeLinejoin="round" />
            {[-12, 0, 12].map((x) => <circle key={x} cx={x} cy={-46} r={3.5} fill="#fffaf2" />)}
            <path d="M -30 -10 L -26 62" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
          </g>
          {[[52, 58], [66, 76], [36, 78], [72, 52], [24, 88]].map(([x, y], i) => (
            <rect key={i} x={x - 5} y={y - 5 + 4 * Math.sin(t * 3 + i)} width={10} height={10} rx={2} transform={`rotate(${20 + i * 17} ${x} ${y})`} fill="#fff" stroke="#c9c2b4" strokeWidth={2.5} />
          ))}
        </g>
      );
    case 'bia':
      return (
        <g>
          <path d="M 34 -30 C 90 -30 90 48 34 48" fill="none" stroke="#c9902e" strokeWidth={13} strokeLinecap="round" />
          <rect x={-50} y={-48} width={84} height={120} rx={12} fill="#f2c14e" stroke="#c9902e" strokeWidth={5} />
          <rect x={-50} y={-48} width={84} height={120} rx={12} fill="url(#d2-kinh)" opacity={0.5} />
          {[-28, -8, 12].map((x) => <line key={x} x1={x} y1={-24} x2={x} y2={52} stroke="#f8dc86" strokeWidth={5} strokeLinecap="round" />)}
          {[[-36, -54, 17], [-12, -64, 19], [12, -60, 17], [28, -50, 13]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" stroke="#e7d6b8" strokeWidth={3} />)}
          {[0, 1, 2].map((i) => <circle key={i} cx={-30 + i * 22} cy={60 - ((t * 20 + i * 18) % 70)} r={3} fill="#fff" opacity={0.7} />)}
        </g>
      );
    default:
      return (
        <g>
          <g transform="translate(0 -6) scale(0.3)">
            <path d="M -190 20 C -222 -45, -190 -130, -112 -146 C -72 -184, 22 -190, 78 -158 C 142 -164, 205 -112, 192 -42 C 218 2, 198 66, 152 82 C 142 130, 78 142, 44 114 C 12 146, -52 140, -78 108 C -134 124, -190 86, -190 20 Z" fill="#f3b4a8" stroke="#e58f84" strokeWidth={10} />
            <path d="M -160 52 C -110 30 -50 14 10 -6 M 22 -184 C 2 -142 22 -112 -4 -72 M -32 -178 C -52 -140 -30 -110 -56 -72" fill="none" stroke="#e58f84" strokeWidth={9} strokeLinecap="round" />
            <path d="M 62 -156 C 142 -164 205 -112 192 -42 C 218 2 198 66 152 82 C 140 40 110 -20 62 -156 Z" fill="#b9b2a8" opacity={0.4 + 0.4 * (0.5 + 0.5 * Math.sin(t * 3))} />
          </g>
          <path d="M -60 62 Q -45 46 -30 62 T 0 62 T 30 62 T 60 62" fill="none" stroke={NAVY} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 12" />
        </g>
      );
  }
};

/* ---------- thói quen tốt (khung -150..150 x -110..110) ---------- */
export const ThoiQuen = ({loai, t = 0}: {loai: 'do' | 'khongHut' | 'an' | 'vanDong' | 'ruou'; t?: number}) => {
  switch (loai) {
    case 'do':
      return (
        <g>
          <g transform="translate(-72 30) scale(0.85)">
            <MayDoHuyetAp t={t} />
          </g>
          <g transform="translate(66 -6) scale(0.85)">
            <path d="M -70 52 L 64 52" stroke={DA_VIEN} strokeWidth={70} strokeLinecap="round" />
            <path d="M -70 52 L 64 52" stroke={DA} strokeWidth={62} strokeLinecap="round" />
            <g transform="translate(20 52) rotate(90)">
              <BangQuanTay w={90} h={94} phong={0.5 + 0.5 * Math.sin(t * 2)} />
            </g>
            <path d="M -100 52 C -150 100 -160 130 -120 140" fill="none" stroke="#3f5f86" strokeWidth={7} strokeLinecap="round" opacity={0} />
          </g>
          <path d="M -76 -56 C -76 -100 30 -110 40 -6" fill="none" stroke="#3f5f86" strokeWidth={6} strokeLinecap="round" opacity={0} />
        </g>
      );
    case 'khongHut':
      return (
        <g>
          <g transform="translate(0 6) scale(1.5)">
            <NguyCo loai="thuocla" t={t} />
          </g>
          <circle r={96} fill="none" stroke={DO} strokeWidth={12} />
          <line x1={-68} y1={-68} x2={68} y2={68} stroke={DO} strokeWidth={12} strokeLinecap="round" />
        </g>
      );
    case 'an':
      return (
        <g>
          <Bong x={-20} y={90} rx={130} ry={14} />
          {/* rau củ trên bát */}
          <g transform="translate(-20 0)">
            <circle cx={-40} cy={-30} r={34} fill="#4f9a57" />
            <circle cx={-8} cy={-52} r={36} fill="#5cae64" />
            <circle cx={26} cy={-30} r={32} fill="#4f9a57" />
            <path d="M -8 -20 V 20" stroke="#6bb06f" strokeWidth={14} strokeLinecap="round" />
            <circle cx={58} cy={-6} r={24} fill={MAU_MAU} stroke={MAU_MAU_TOI} strokeWidth={3} />
            <path d="M 50 -26 C 54 -36 62 -36 66 -26 L 58 -20 Z" fill="#3d8b4f" />
            <path d="M -76 -4 L -30 -4 L -50 40 Z" fill="#f0a145" stroke="#c97a22" strokeWidth={3} strokeLinejoin="round" />
            <path d="M -84 -10 q 10 -22 22 -4" fill="none" stroke="#5cae64" strokeWidth={5} strokeLinecap="round" />
            <path d="M -92 20 C -116 -20 -96 -80 -70 -86 C -60 -50 -66 -6 -92 20 Z" fill="#7fc08b" stroke="#3d8b4f" strokeWidth={3} />
            <path d="M -92 18 C -86 -20 -78 -50 -70 -80" fill="none" stroke="#3d8b4f" strokeWidth={2.5} />
          </g>
          <path d="M -130 6 H 90 C 90 70 50 96 -20 96 C -90 96 -130 70 -130 6 Z" fill="#fbefe0" stroke="#c8a77a" strokeWidth={5} strokeLinejoin="round" />
          <path d="M -112 36 C -60 56 20 56 74 36" fill="none" stroke="#7fc08b" strokeWidth={6} strokeLinecap="round" />
          {/* bông lúa */}
          <g transform="translate(112 -20) rotate(14)">
            <path d="M 0 90 V -70" stroke="#b07a3c" strokeWidth={5} strokeLinecap="round" />
            {[-60, -36, -12, 12, 36].map((y, i) => (
              <g key={i}>
                <ellipse cx={-11} cy={y} rx={9} ry={17} transform={`rotate(-28 -11 ${y})`} fill="#e0b25a" stroke="#b07a3c" strokeWidth={2.5} />
                <ellipse cx={11} cy={y + 8} rx={9} ry={17} transform={`rotate(28 11 ${y + 8})`} fill="#e8c06a" stroke="#b07a3c" strokeWidth={2.5} />
              </g>
            ))}
          </g>
        </g>
      );
    case 'vanDong': {
      const bay = Math.sin(t * 6);
      return (
        <g>
          <path d="M -150 94 H 150" stroke="#b9a37c" strokeWidth={8} strokeLinecap="round" />
          <circle cx={92} cy={-70} r={30} fill="#ffd27a" opacity={0.85} />
          {[0, 1, 2].map((i) => <path key={i} d={`M ${-136 + i * 10} ${-40 + i * 24} h ${50 - i * 10}`} stroke="#c9b48a" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
          <g transform={`translate(0 ${-4 * Math.abs(bay)})`}>
            <path d="M 10 -20 L 4 34" stroke="#4f8f5a" strokeWidth={40} strokeLinecap="round" />
            <path d="M 4 34 L -34 84" stroke="#3d6f9a" strokeWidth={28} strokeLinecap="round" />
            <path d="M 4 34 L 48 70 L 60 94" stroke="#3d6f9a" strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M -52 90 h 34 q 8 0 8 -8 v -8 h -28 z" fill={CAM} stroke="#b8561f" strokeWidth={3} />
            <path d="M 52 98 h 34 q 8 0 8 -8 v -8 h -28 z" fill={CAM} stroke="#b8561f" strokeWidth={3} />
            <path d="M 8 -18 L -34 10 L -56 -8" stroke={DA} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M 10 -18 L 52 -4 L 70 -30" stroke={DA} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx={16} cy={-62} r={26} fill={DA} stroke={DA_VIEN} strokeWidth={3} />
            <path d="M -10 -70 C -6 -96 38 -96 40 -66 C 30 -76 6 -76 -10 -70 Z" fill={TOC_NAU} />
          </g>
        </g>
      );
    }
    default:
      return (
        <g>
          <g transform="translate(-20 4) scale(1.5)">
            <NguyCo loai="bia" t={t} />
          </g>
          <g transform="translate(110 -10)">
            <path d="M 0 -56 V 60" stroke="#3d8b4f" strokeWidth={14} strokeLinecap="round" />
            <path d="M -34 28 L 0 66 L 34 28" fill="none" stroke="#3d8b4f" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <path d="M -110 -30 H 40" stroke="#3d8b4f" strokeWidth={5} strokeDasharray="10 10" strokeLinecap="round" opacity={0.7} />
        </g>
      );
  }
};

/* ---------- quầy thuốc (nền) ---------- */
/** Nhà thuốc phủ cả khung: tường bạc hà, kệ thuốc 3 tầng, biển chữ thập xanh, quầy gỗ mặt đá, sàn gạch sáng. `quay` là y mặt quầy. */
export const QuayThuoc = ({quay = 700, phan = 'het'}: {t?: number; quay?: number; phan?: 'nen' | 'quay' | 'het'}) => (
  <g>
    {phan !== 'quay' && <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#e6f1ec" />
    <rect x={0} y={0} width={1920} height={quay} fill="url(#vg-toi)" opacity={0.45} />
    {/* kệ */}
    {[0, 1].map((k) => (
      <g key={k} transform={`translate(${k === 0 ? 70 : 1010} 0)`}>
        <rect x={0} y={250} width={840} height={400} rx={14} fill="#f6efe2" stroke="#d9c4a2" strokeWidth={5} />
        {[0, 1, 2].map((r) => {
          const y = 250 + 130 * (r + 1);
          return (
            <g key={r}>
              <rect x={10} y={y - 12} width={820} height={14} fill="#d6a26b" />
              {Array.from({length: 11}, (_, i) => {
                const h = 54 + 38 * ngau(i + r * 11 + k * 40);
                const mau = ['#9fc5dc', '#e8b0a2', '#a9cfa4', '#f2c14e', '#c8b4dc', '#f0a77e'][Math.floor(ngau(i * 3 + r + k) * 6)];
                const tru = ngau(i + r * 5 + k) > 0.6;
                return (
                  <g key={i} transform={`translate(${34 + i * 72} ${y - 14})`}>
                    {tru ? (
                      <g>
                        <rect x={-18} y={-h} width={36} height={h} rx={7} fill={mau} />
                        <rect x={-14} y={-h - 14} width={28} height={16} rx={4} fill="#fff" />
                        <rect x={-14} y={-h * 0.6} width={28} height={h * 0.3} rx={3} fill="#fff" opacity={0.85} />
                      </g>
                    ) : (
                      <g>
                        <rect x={-26} y={-h} width={52} height={h} rx={5} fill={mau} />
                        <rect x={-26} y={-h} width={52} height={10} fill="#fff" opacity={0.3} />
                        <rect x={-18} y={-h * 0.55} width={36} height={6} rx={3} fill="#fff" opacity={0.8} />
                        <rect x={-18} y={-h * 0.35} width={24} height={6} rx={3} fill="#fff" opacity={0.6} />
                      </g>
                    )}
                  </g>
                );
              })}
            </g>
          );
        })}
      </g>
    ))}
    <rect x={0} y={250} width={1920} height={400} fill={KEM} opacity={0.22} />
    {/* biển thuốc */}
    <g transform="translate(960 188)">
      <BienThuoc s={0.62} />
    </g>
    <path d="M 930 150 L 930 130 M 990 150 L 990 130" stroke="#9aa7b5" strokeWidth={4} />
    <rect x={0} y={quay + 30} width={1920} height={1080 - quay - 30} fill="#efe6d6" />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 180} y1={quay + 240} x2={i * 180 - 60 + (i - 6) * 30} y2={1080} stroke="#e0d5c0" strokeWidth={3} />)}
    </g>}
    {phan !== 'nen' && <g>
    <rect x={-20} y={quay + 54} width={1960} height={190} fill="#b9834f" />
    <rect x={-20} y={quay + 54} width={1960} height={16} fill="#fff" opacity={0.18} />
    {Array.from({length: 7}, (_, i) => (
      <g key={i}>
        <rect x={30 + i * 280} y={quay + 86} width={236} height={130} rx={10} fill="#a8733f" stroke="#8a5a36" strokeWidth={3} />
        <rect x={120 + i * 280} y={quay + 142} width={56} height={10} rx={5} fill="#e8d7b8" />
      </g>
    ))}
    <rect x={-20} y={quay} width={1960} height={58} rx={8} fill="#f4f1ec" />
    <rect x={-20} y={quay} width={1960} height={12} rx={6} fill="#fff" />
    <rect x={-20} y={quay + 50} width={1960} height={8} fill="#cfc5b3" />
    <Bong x={960} y={quay + 250} rx={900} ry={20} op={0.6} />
    </g>}
  </g>
);

/** Điện thoại nhỏ cầm tay (rộng 40, cao 84, gốc ở giữa) */
export const DienThoaiNho = ({t = 0, sang = 1}: {t?: number; sang?: number}) => (
  <g>
    <rect x={-20} y={-42} width={40} height={84} rx={9} fill="#2a3a4d" stroke="#1a2736" strokeWidth={3} />
    <rect x={-15} y={-34} width={30} height={64} rx={5} fill="#dfeef8" opacity={0.6 + 0.4 * sang} />
    <circle cx={0} cy={-2} r={9 + 1.5 * Math.sin(t * 8)} fill={XANH_LA} opacity={0.85} />
    <rect x={-6} y={-38} width={12} height={3} rx={1.5} fill="#556b82" />
  </g>
);
