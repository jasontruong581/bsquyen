/* Vật vẽ riêng của khe B (Chương 2 BE-FAST): huy hiệu sáu chữ cái, người đầy đủ, khuôn mặt, con mắt và cảnh nhìn, đồng hồ báo thức, điện thoại, vòng phần trăm,
   dải theo dõi sáu chữ. SVG phẳng, nét dày, màu ấm; toạ độ khung 1920x1080 (khi đặt trong <Svg>), tâm vật là gốc của nhóm. */
import type {ReactNode} from 'react';
import {CAM, DO, FONT, NAVY, XANH_LA, an, hien, nay} from './ve-chung';

export const CHU_CAI = ['B', 'E', 'F', 'A', 'S', 'T'];
export const MAU_CHU = ['#3b7dd8', '#8a5bbf', '#e07a2f', '#3d8b4f', '#d6568a', '#d6452f'];
const DA = '#f5cfa8';
const VIEN_DA = '#c99a6c';
const AO = '#7f9cc0';
const TAY_AO = '#6786ab';
const QUAN = '#4a5b78';
const TOI = '#2b2f3a';
const VIEN_GIAY = '#b9a37c';

const rad = (d: number) => (d * Math.PI) / 180;

/* ---------- chữ ngoài SVG ---------- */
/** Chữ cái lớn tròn + tên chữ, đặt (x, y) là góc trái trên */
export const TieuChu = ({t, at, x, y, i, ten}: {t: number; at: number; x: number; y: number; i: number; ten: string}) => {
  const s = nay(t, at, 0.5);
  const op = hien(t, at, 0.25);
  if (op <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 28, opacity: op, transform: `scale(${0.8 + 0.2 * s})`, transformOrigin: '0 50%', fontFamily: FONT}}>
      <div style={{width: 132, height: 132, borderRadius: '50%', background: MAU_CHU[i], color: '#fff', fontSize: 92, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 22px rgba(90,61,34,0.25)', flex: 'none'}}>{CHU_CAI[i]}</div>
      <div style={{fontSize: 80, fontWeight: 900, color: NAVY, whiteSpace: 'nowrap'}}>{ten}</div>
    </div>
  );
};

/** Dòng chữ có chấm tròn đầu dòng, trượt vào từ phải */
export const Dong = ({t, at, x, y, w = 700, text, co = 54, mau = NAVY, dau = NAVY, an: anLuc}: {t: number; at: number; x: number; y: number; w?: number; text: string; co?: number; mau?: string; dau?: string | null; an?: number}) => {
  const p = hien(t, at, 0.4) * (anLuc !== undefined ? an(t, anLuc) : 1);
  if (p <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, transform: `translateX(${30 * (1 - hien(t, at, 0.4))}px)`, fontFamily: FONT, fontWeight: 800, fontSize: co, lineHeight: 1.2, color: mau, display: 'flex', gap: 22, alignItems: 'flex-start'}}>
      {dau !== null && <div style={{width: co * 0.42, height: co * 0.42, borderRadius: "50%", background: dau, marginTop: co * 0.3, flex: "none"}} />}
      <div>{text}</div>
    </div>
  );
};

/* ---------- biểu tượng nhỏ trong huy hiệu (khung ~ ±42) ---------- */
export const BieuTuong = ({i, mau = '#fff'}: {i: number; mau?: string}) => {
  const net = {stroke: mau, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
  switch (i) {
    case 0: // người chao nghiêng
      return (
        <g transform="rotate(14)">
          <circle cx={0} cy={-28} r={11} fill={mau} />
          <path d="M 0 -14 V 16 M 0 16 L -15 40 M 0 16 L 15 40 M 0 -6 L -24 12 M 0 -6 L 24 4" {...net} />
        </g>
      );
    case 1: // mắt
      return (
        <g>
          <path d="M -42 0 Q 0 -38 42 0 Q 0 38 -42 0 Z" {...net} />
          <circle cx={0} cy={0} r={13} fill={mau} />
        </g>
      );
    case 2: // mặt, miệng lệch
      return (
        <g>
          <circle cx={0} cy={0} r={36} {...net} />
          <circle cx={-12} cy={-8} r={4.5} fill={mau} />
          <circle cx={12} cy={-8} r={4.5} fill={mau} />
          <path d="M -15 12 Q 2 26 15 22" {...net} strokeWidth={6} />
        </g>
      );
    case 3: // cánh tay giơ lên
      return (
        <g>
          <path d="M -12 40 L 0 -6 L 16 -28" {...net} strokeWidth={13} />
          <circle cx={19} cy={-34} r={10} fill={mau} />
        </g>
      );
    case 4: // bong bóng thoại
      return (
        <g>
          <path d="M -36 -26 H 36 Q 44 -26 44 -18 V 10 Q 44 18 36 18 H 6 L -14 38 L -12 18 H -36 Q -44 18 -44 10 V -18 Q -44 -26 -36 -26 Z" {...net} />
          <circle cx={-16} cy={-4} r={4.5} fill={mau} />
          <circle cx={0} cy={-4} r={4.5} fill={mau} />
          <circle cx={16} cy={-4} r={4.5} fill={mau} />
        </g>
      );
    default: // đồng hồ
      return (
        <g>
          <circle cx={0} cy={0} r={36} {...net} />
          <path d="M 0 0 V -22 M 0 0 L 17 9" {...net} />
        </g>
      );
  }
};

/** Huy hiệu tròn lớn: chữ cái + biểu tượng nhỏ (c2-1) */
export const HuyHieuLon = ({x, y, r = 110, i}: {x: number; y: number; r?: number; i: number}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r + 8} fill="#000" opacity={0.08} cy={8} />
    <circle r={r} fill={MAU_CHU[i]} stroke="#fff" strokeWidth={8} />
    <text y={-24} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={r * 1.12} fill="#fff">
      {CHU_CAI[i]}
    </text>
    <g transform={`translate(0 ${r * 0.6}) scale(${r / 150})`}>
      <BieuTuong i={i} />
    </g>
  </g>
);

/** Huy hiệu nhỏ chỉ có chữ (c2-8) */
export const HuyHieuNho = ({x, y, r = 54, i, sang = 1, vien}: {x: number; y: number; r?: number; i: number; sang?: number; vien?: string}) => (
  <g transform={`translate(${x} ${y})`} opacity={sang}>
    {vien && <circle r={r + 14} fill="none" stroke={vien} strokeWidth={8} strokeDasharray="3 14" strokeLinecap="round" />}
    <circle r={r} fill={MAU_CHU[i]} stroke="#fff" strokeWidth={6} />
    <text y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={r * 1.1} fill="#fff">
      {CHU_CAI[i]}
    </text>
  </g>
);

/* ---------- người đầy đủ ---------- */
export type MatNguoi = 'binh' | 'lo' | 'noi' | 'dau';

const VeTay = ({side, goc}: {side: -1 | 1; goc: number}) => {
  const L = 140;
  const sx = side * 44;
  const sy = -238;
  const ex = sx + side * L * Math.sin(rad(goc));
  const ey = sy + L * Math.cos(rad(goc));
  return (
    <g>
      <path d={`M ${sx} ${sy} L ${ex} ${ey}`} stroke={TAY_AO} strokeWidth={32} strokeLinecap="round" />
      <circle cx={ex} cy={ey} r={21} fill={DA} stroke={VIEN_DA} strokeWidth={4} />
    </g>
  );
};

/** Vị trí bàn tay (toạ độ cục bộ) khi tay giơ một góc: 0 buông xuống, 90 ngang, 168 gần thẳng lên */
export const banTay = (side: -1 | 1, goc: number) => ({x: side * 44 + side * 140 * Math.sin(rad(goc)), y: -238 + 140 * Math.cos(rad(goc))});

/** Người đứng, chân chạm y=0 tại gốc (x, y); `tayT`: tay bên trái màn hình, `tayP`: tay bên phải (độ: 0 buông, 168 giơ cao); `oDau`: hai tay ôm đầu */
export const NguoiDai = ({x, y, s = 1, tilt = 0, tayT = 0, tayP = 0, oDau = false, mat = 'binh', children}: {x: number; y: number; s?: number; tilt?: number; tayT?: number; tayP?: number; oDau?: boolean; mat?: MatNguoi; children?: ReactNode}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <path d="M -22 -140 L -28 -10 M 22 -140 L 28 -10" stroke={QUAN} strokeWidth={38} strokeLinecap="round" />
    <ellipse cx={-34} cy={-2} rx={32} ry={13} fill="#39435a" />
    <ellipse cx={34} cy={-2} rx={32} ry={13} fill="#39435a" />
    <path d="M 0 -250 L 0 -150" stroke={AO} strokeWidth={98} strokeLinecap="round" />
    {oDau ? (
      <g fill="none" stroke={TAY_AO} strokeWidth={32} strokeLinecap="round" strokeLinejoin="round">
        <path d="M -44 -238 L -108 -268 L -64 -322" />
        <path d="M 44 -238 L 108 -268 L 64 -322" />
        <circle cx={-64} cy={-322} r={20} fill={DA} stroke={VIEN_DA} strokeWidth={4} />
        <circle cx={64} cy={-322} r={20} fill={DA} stroke={VIEN_DA} strokeWidth={4} />
      </g>
    ) : (
      <>
        <VeTay side={-1} goc={tayT} />
        <VeTay side={1} goc={tayP} />
      </>
    )}
    <rect x={-13} y={-272} width={26} height={34} fill={DA} />
    <circle cx={0} cy={-314} r={48} fill={DA} stroke={VIEN_DA} strokeWidth={4} />
    <path d="M -49 -322 C -52 -384, 52 -384, 49 -322 C 34 -350, -34 -350, -49 -322 Z" fill="#5b3a29" />
    {mat === 'binh' && (
      <g fill={TOI}>
        <circle cx={-17} cy={-318} r={5.5} />
        <circle cx={17} cy={-318} r={5.5} />
        <path d="M -14 -294 Q 0 -282 14 -294" fill="none" stroke={TOI} strokeWidth={5} strokeLinecap="round" />
      </g>
    )}
    {mat === 'noi' && (
      <g fill={TOI}>
        <circle cx={-17} cy={-318} r={5.5} />
        <circle cx={17} cy={-318} r={5.5} />
        <ellipse cx={0} cy={-291} rx={11} ry={9} />
      </g>
    )}
    {(mat === 'lo' || mat === 'dau') && (
      <g fill="none" stroke={TOI} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M -26 -326 L -10 -318 L -26 -310 M 26 -326 L 10 -318 L 26 -310" />
        <path d="M -14 -286 Q 0 -298 14 -286" />
      </g>
    )}
    {children}
  </g>
);

/** Vòng xoáy chóng mặt (xoay chậm), gốc ở tâm xoáy */
export const XoayChongMat = ({t, r = 64, mau = '#8a5bbf'}: {t: number; r?: number; mau?: string}) => {
  const pts: string[] = [];
  for (let a = 0; a <= 4 * Math.PI; a += 0.25) {
    const rr = 6 + (r - 6) * (a / (4 * Math.PI));
    pts.push(`${(rr * Math.cos(a)).toFixed(1)},${(rr * Math.sin(a)).toFixed(1)}`);
  }
  return (
    <g transform={`rotate(${t * 140})`}>
      <polyline points={pts.join(' ')} fill="none" stroke={mau} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** Nền đất: bóng và đường chân */
export const MatDat = ({x1, x2, y}: {x1: number; x2: number; y: number}) => (
  <g>
    <path d={`M ${x1} ${y} H ${x2}`} stroke={VIEN_GIAY} strokeWidth={8} strokeLinecap="round" />
  </g>
);

/* ---------- khuôn mặt lớn (c2-4) ---------- */
/** Mặt tròn lớn, tâm gốc. `xe` 0..1: bên phải màn hình xệ (mắt, mày, khoé miệng); `cuoi` 0..1: cố mỉm cười (khoé trái nhếch lên, khoé phải không theo) */
export const MatLon = ({xe, cuoi, r = 280}: {xe: number; cuoi: number; r?: number}) => {
  const yl = 112 - 38 * cuoi;
  const yr = 112 + 74 * xe - 6 * cuoi;
  const yc = 196 + 22 * cuoi + 8 * xe;
  const eyR = 28 * (1 - 0.45 * xe);
  return (
    <g>
      <circle cx={-r - 6} cy={20} r={44} fill={DA} stroke={VIEN_DA} strokeWidth={8} />
      <circle cx={r + 6} cy={20} r={44} fill={DA} stroke={VIEN_DA} strokeWidth={8} />
      <circle r={r} fill={DA} stroke={VIEN_DA} strokeWidth={10} />
      <path d={`M ${-r + 8} -70 C ${-r - 10} -${r + 120}, ${r + 10} -${r + 120}, ${r - 8} -70 C ${r - 80} -${r - 70}, ${-r + 80} -${r - 70}, ${-r + 8} -70 Z`} fill="#5b3a29" />
      {/* mày */}
      <path d="M -150 -112 Q -100 -138 -52 -116" fill="none" stroke="#5b3a29" strokeWidth={16} strokeLinecap="round" />
      <path d={`M 52 ${-116 + 20 * xe} Q 100 ${-138 + 24 * xe} 150 ${-112 + 28 * xe}`} fill="none" stroke="#5b3a29" strokeWidth={16} strokeLinecap="round" />
      {/* mắt trái */}
      <ellipse cx={-100} cy={-40} rx={36} ry={28} fill="#fff" stroke={TOI} strokeWidth={6} />
      <circle cx={-100} cy={-40} r={15} fill={TOI} />
      {/* mắt phải (xệ) */}
      <ellipse cx={100} cy={-40 + 14 * xe} rx={36} ry={eyR} fill="#fff" stroke={TOI} strokeWidth={6} />
      <circle cx={100} cy={-38 + 16 * xe} r={15} fill={TOI} />
      <path d={`M 62 ${-40 + 14 * xe - eyR * 0.2} Q 100 ${-40 + 14 * xe - eyR - 8 + 14 * xe} 138 ${-40 + 14 * xe - eyR * 0.2}`} fill="none" stroke={VIEN_DA} strokeWidth={9} strokeLinecap="round" opacity={xe} />
      {/* mũi */}
      <path d="M 0 -6 Q -22 50 8 62" fill="none" stroke={VIEN_DA} strokeWidth={8} strokeLinecap="round" />
      {/* miệng */}
      <path d={`M -120 ${yl} Q 0 ${yc} 120 ${yr}`} fill="none" stroke="#a8473d" strokeWidth={20} strokeLinecap="round" />
    </g>
  );
};

/* ---------- con mắt và cảnh nhìn (c2-3) ---------- */
/** Mắt rất lớn, tâm gốc, rộng ~ 2*w; con ngươi trôi nhẹ */
export const ConMat = ({t, w = 380}: {t: number; w?: number}) => {
  const gx = 34 * Math.sin(t * 0.9);
  const gy = 12 * Math.sin(t * 0.6);
  const h = w * 0.95;
  const chuMat = `M ${-w} 0 Q 0 ${-h} ${w} 0 Q 0 ${h} ${-w} 0 Z`;
  return (
    <g>
      <defs>
        <clipPath id="b-cat-mat">
          <path d={chuMat} />
        </clipPath>
      </defs>
      <path d={`M ${-w * 0.8} ${-h * 0.82} Q 0 ${-h * 1.12} ${w * 0.8} ${-h * 0.82}`} fill="none" stroke="#5b3a29" strokeWidth={26} strokeLinecap="round" />
      <path d={chuMat} fill="#fff" />
      <g clipPath="url(#b-cat-mat)">
        <circle cx={gx} cy={gy} r={150} fill="#8a5a2b" />
        <circle cx={gx} cy={gy} r={118} fill="#b27a3d" />
        <circle cx={gx} cy={gy} r={62} fill="#1d2a44" />
        <circle cx={gx - 40} cy={gy - 46} r={24} fill="#fff" opacity={0.95} />
        <circle cx={gx + 34} cy={gy + 40} r={11} fill="#fff" opacity={0.7} />
      </g>
      <path d={chuMat} fill="none" stroke={NAVY} strokeWidth={16} strokeLinejoin="round" />
    </g>
  );
};

/** Cảnh nhìn trong cửa sổ tròn (bán kính 1 đơn vị = r px): trời, đồi, nhà, cây, mặt trời */
const CanhNgoai = ({r}: {r: number}) => (
  <g>
    <rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#cfe8f7" />
    <circle cx={r * 0.45} cy={-r * 0.4} r={r * 0.2} fill="#f6b83d" />
    <path d={`M ${-r} ${r * 0.35} Q ${-r * 0.3} ${-r * 0.15} ${r * 0.5} ${r * 0.3} Q ${r * 0.8} ${r * 0.15} ${r} ${r * 0.28} V ${r} H ${-r} Z`} fill="#8cc08a" />
    <rect x={-r * 0.62} y={-r * 0.02} width={r * 0.5} height={r * 0.42} fill="#e9b38a" />
    <path d={`M ${-r * 0.7} ${-r * 0.02} L ${-r * 0.37} ${-r * 0.34} L ${-r * 0.04} ${-r * 0.02} Z`} fill="#c0563b" />
    <rect x={-r * 0.43} y={r * 0.16} width={r * 0.12} height={r * 0.24} fill="#8a5a2b" />
    <rect x={r * 0.42} y={r * 0.12} width={r * 0.08} height={r * 0.3} fill="#8a5a2b" />
    <circle cx={r * 0.46} cy={r * 0.02} r={r * 0.24} fill="#3d8b4f" />
  </g>
);

/** Cửa sổ tròn "thứ người đó nhìn thấy": rõ → mờ → nhìn đôi → tối một nửa → tối cả khung */
export const CuaSoNhin = ({t, tMo, tDoi, tMat, tHai, r = 170}: {t: number; tMo: number; tDoi: number; tMat: number; tHai: number; r?: number}) => {
  const mo = hien(t, tMo, 0.6);
  const doi = hien(t, tDoi, 0.5);
  const roiDoi = hien(t, tMat, 0.4);
  const blur = 15 * mo * (1 - hien(t, tDoi, 0.4)) + 2.5 * hien(t, tDoi, 0.4) * (1 - roiDoi);
  const lech = 44 * doi * (1 - roiDoi);
  const toi1 = hien(t, tMat, 0.5);
  const toi2 = hien(t, tHai, 0.6);
  return (
    <g>
      <defs>
        <clipPath id="b-cat-cua">
          <circle r={r} />
        </clipPath>
        <filter id="b-mo-nhin" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={blur} />
        </filter>
      </defs>
      <circle r={r + 14} fill="#fff" />
      <g clipPath="url(#b-cat-cua)">
        <g filter="url(#b-mo-nhin)">
          <g opacity={1 - 0.38 * doi * (1 - roiDoi)}>
            <CanhNgoai r={r} />
          </g>
          <g transform={`translate(${lech} ${lech * 0.25})`} opacity={0.55 * doi * (1 - roiDoi)}>
            <CanhNgoai r={r} />
          </g>
        </g>
        <rect x={0} y={-r} width={r} height={2 * r} fill="#232938" opacity={0.94 * toi1} />
        <rect x={-r} y={-r} width={r} height={2 * r} fill="#232938" opacity={0.94 * toi2} />
      </g>
      <circle r={r + 7} fill="none" stroke={NAVY} strokeWidth={14} />
    </g>
  );
};

/* ---------- đồng hồ báo thức và điện thoại (c2-7) ---------- */
export const DongHo = ({t, at, rung = 0, r = 240}: {t: number; at: number; rung?: number; r?: number}) => {
  const lac = rung * 2.4 * Math.sin(t * 36);
  const phut = (t - at) * 210;
  const gio = (t - at) * 17.5 + 40;
  return (
    <g transform={`rotate(${lac})`}>
      {/* chuông và chân */}
      <circle cx={-r * 0.66} cy={-r * 0.82} r={r * 0.24} fill="#e0623d" stroke={NAVY} strokeWidth={12} />
      <circle cx={r * 0.66} cy={-r * 0.82} r={r * 0.24} fill="#e0623d" stroke={NAVY} strokeWidth={12} />
      <path d={`M -${r * 0.5} ${r * 0.88} L -${r * 0.7} ${r * 1.12} M ${r * 0.5} ${r * 0.88} L ${r * 0.7} ${r * 1.12}`} stroke={NAVY} strokeWidth={22} strokeLinecap="round" />
      <path d={`M ${-r * 0.2} ${-r * 1.08} H ${r * 0.2}`} stroke={NAVY} strokeWidth={18} strokeLinecap="round" />
      <circle r={r} fill="#fff6e6" stroke={NAVY} strokeWidth={18} />
      <circle r={r * 0.86} fill="none" stroke="#f0e2c8" strokeWidth={10} />
      {Array.from({length: 12}, (_, j) => (
        <path key={j} d={`M 0 ${-r * 0.74} V ${-r * (j % 3 === 0 ? 0.62 : 0.68)}`} stroke={NAVY} strokeWidth={j % 3 === 0 ? 12 : 7} strokeLinecap="round" transform={`rotate(${j * 30})`} />
      ))}
      <path d={`M 0 0 V ${-r * 0.44}`} stroke={NAVY} strokeWidth={20} strokeLinecap="round" transform={`rotate(${gio})`} />
      <path d={`M 0 0 V ${-r * 0.66}`} stroke={DO} strokeWidth={13} strokeLinecap="round" transform={`rotate(${phut})`} />
      <circle r={r * 0.07} fill={NAVY} />
      {/* vạch tiếng chuông */}
      {rung > 0 && (
        <g stroke={CAM} strokeWidth={9} strokeLinecap="round" fill="none" opacity={rung * (0.55 + 0.45 * Math.sin(t * 24))}>
          <path d={`M ${-r * 1.18} ${-r * 0.9} Q ${-r * 1.34} ${-r * 0.7} ${-r * 1.28} ${-r * 0.48}`} />
          <path d={`M ${r * 1.18} ${-r * 0.9} Q ${r * 1.34} ${-r * 0.7} ${r * 1.28} ${-r * 0.48}`} />
        </g>
      )}
    </g>
  );
};

/** Điện thoại sáng số, sóng gọi lan ra */
export const DienThoai = ({t, at, so, s = 1}: {t: number; at: number; so: string; s?: number}) => {
  const sg = (t - at) * 0.9;
  return (
    <g transform={`scale(${s})`}>
      {[0, 1, 2].map((j) => {
        const ph = (((sg + j / 3) % 1) + 1) % 1;
        return <circle key={j} cy={-20} r={140 + 100 * ph} fill="none" stroke={XANH_LA} strokeWidth={10} opacity={0.4 * (1 - ph)} />;
      })}
      <rect x={-125} y={-235} width={250} height={470} rx={46} fill={NAVY} />
      <rect x={-105} y={-205} width={210} height={400} rx={26} fill="#16314f" />
      <text y={-60} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={98} fill="#fff">
        {so}
      </text>
      <circle cy={110} r={46} fill={XANH_LA} />
      <rect x={-11} y={-27} width={22} height={54} rx={11} fill="#fff" transform="translate(0 110) rotate(40)" />
    </g>
  );
};

/* ---------- vòng phần trăm (c2-8) ---------- */
/** Vòng tròn: phần `phan` (0..1) tô màu, nền xám; tâm gốc */
export const VongPhanTram = ({phan, r = 100, rong = 38}: {phan: number; r?: number; rong?: number}) => {
  const C = 2 * Math.PI * r;
  return (
    <g>
      <circle r={r} fill="none" stroke="#e3d9c3" strokeWidth={rong} />
      <circle r={r} fill="none" stroke={CAM} strokeWidth={rong} strokeDasharray={`${C * phan} ${C}`} transform="rotate(-90)" />
      <circle r={r - rong} fill="#fffaf2" />
    </g>
  );
};

/* ---------- ôm đầu đau dữ dội (c2-9) ---------- */
/** Vòng và tia nhẹ quanh đầu (toạ độ cục bộ của NguoiDai, tâm đầu (0,-314)); gợi cảm giác đau, không ghê rợn */
export const DauDau = ({t, at}: {t: number; at: number}) => {
  const p = hien(t, at, 0.5);
  if (p <= 0) return null;
  return (
    <g transform="translate(0 -314)" opacity={p}>
      {[0, 1, 2].map((j) => {
        const ph = (((t - at) * 0.7 + j / 3) % 1 + 1) % 1;
        return <circle key={j} r={78 + 70 * ph} fill="none" stroke="#e0623d" strokeWidth={9} opacity={0.55 * (1 - ph)} />;
      })}
      {Array.from({length: 10}, (_, j) => {
        const a = (j / 10) * 2 * Math.PI + 0.3;
        const d1 = 92 + 6 * Math.sin(t * 7 + j * 2);
        const d2 = 120 + 10 * Math.sin(t * 7 + j * 2);
        return <path key={j} d={`M ${d1 * Math.cos(a)} ${d1 * Math.sin(a)} L ${d2 * Math.cos(a)} ${d2 * Math.sin(a)}`} stroke="#e0623d" strokeWidth={9} strokeLinecap="round" opacity={0.85} />;
      })}
    </g>
  );
};

/* ---------- dải theo dõi sáu chữ ---------- */
/** Dải nhỏ ở đỉnh vùng hình (y ~ 212): chữ đang nói sáng và to, chữ đã qua mờ màu, chữ chưa tới xám.
 *  `moc[i]` giây chữ i bắt đầu; `vao`/`ra` giây dải hiện và ẩn. Vẽ trên khung, KHÔNG chịu camera của bảng cảnh. */
export const TheoDoi = ({t, moc, vao, ra}: {t: number; moc: number[]; vao: number; ra: number}) => {
  const op = hien(t, vao, 0.4) * an(t, ra, 0.4);
  if (op <= 0) return null;
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: op}}>
      <rect x={560} y={166} width={800} height={94} rx={47} fill="#fffaf2" opacity={0.7} stroke="#e7d6b8" strokeWidth={4} />
      {CHU_CAI.map((c, i) => {
        const x = 960 + (i - 2.5) * 120;
        const tuLuc = moc[i];
        const denLuc = i + 1 < moc.length ? moc[i + 1] : ra;
        const dang = hien(t, tuLuc, 0.35) * an(t, denLuc, 0.35);
        const da = t >= tuLuc;
        const sc = 1 + 0.3 * dang;
        const mau = da ? MAU_CHU[i] : '#d9ceb6';
        return (
          <g key={c} transform={`translate(${x} 213) scale(${sc})`} opacity={da ? 0.55 + 0.45 * dang : 1}>
            {dang > 0.05 && <circle r={31} fill="none" stroke={mau} strokeWidth={5} opacity={0.5 * dang} transform="scale(1.18)" />}
            <circle r={31} fill={mau} stroke="#fff" strokeWidth={4} />
            <text y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={38} fill={da ? '#fff' : '#9b8a6d'}>
              {c}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

