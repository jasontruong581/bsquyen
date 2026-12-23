/* Vật vẽ riêng của khe D (V038, Chương 5 và 6): bàn tay, kim lể, tai, cốc, bát cháo, vỉ và lọ thuốc không tên, ngón bấm huyệt, điện thoại 115,
   đồng hồ huyết áp, ống mạch căng, chín biểu tượng nguy cơ, giày, rau hạt, người và bác sĩ đơn giản. Mọi vật quanh gốc (0, 0); đặt bằng <g transform="translate(x y) scale(s)">.
   Tô phẳng, nét dày, màu ấm; không chữ số ngoài chữ đặt trong chu-d.ts; không máu me (giọt đỏ phẳng nhỏ). */
import type {ReactNode} from 'react';
import {clamp01, smooth} from '../../src/dai/the-gioi';
import {CAM, DO, FONT, KEM, NAVY, Nguoi, XANH_LA, hien, ve} from './ve-chung';
import {MAU_MAU, MAU_MAU_TOI, Nao} from './vat-nao';
import {CHU_D as D} from './chu-d';

export const DA = '#f2c9a0';
export const DA_VIEN = '#d9a574';
export const XAM_VIEN = '#9aa7b5';

/* ---------- dấu chéo đỏ lớn ---------- */
/** Vòng tròn đỏ + hai nét chéo, vẽ dần từ `at`. `op` để mờ đi (c5-6). */
export const DauCheoLon = ({t, at, x, y, r = 240, w, op = 1}: {t: number; at: number; x: number; y: number; r?: number; w?: number; op?: number}) => {
  const p = ve(t, at, 0.55);
  if (p <= 0 || op <= 0) return null;
  const lw = w ?? r * 0.085;
  const a = r * 0.62;
  const pv = clamp01(p / 0.4);
  const pa = clamp01((p - 0.35) / 0.35);
  const pb = clamp01((p - 0.65) / 0.35);
  const net = (extra: number, mau: string) => ({stroke: mau, strokeWidth: lw + extra, strokeLinecap: 'round' as const, fill: 'none'});
  return (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      <circle r={r} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pv} transform="rotate(-90)" {...net(12, '#ffffff')} opacity={0.7} />
      <circle r={r} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pv} transform="rotate(-90)" {...net(0, DO)} />
      <line x1={-a} y1={-a} x2={a} y2={a} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pa} {...net(12, '#ffffff')} opacity={0.7} />
      <line x1={-a} y1={-a} x2={a} y2={a} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pa} {...net(0, DO)} />
      <line x1={a} y1={-a} x2={-a} y2={a} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pb} {...net(12, '#ffffff')} opacity={0.7} />
      <line x1={a} y1={-a} x2={-a} y2={a} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pb} {...net(0, DO)} />
    </g>
  );
};

/* ---------- khối chữ (HTML, toạ độ tuyệt đối 1920x1080) ---------- */
export const ChuGiua = ({t, at, x, y, text, co = 44, mau = NAVY, dam = 800, w = 800, canh = 'giua', nghieng = false}: {t: number; at: number; x: number; y: number; text: string; co?: number; mau?: string; dam?: number; w?: number; canh?: 'giua' | 'trai'; nghieng?: boolean}) => {
  const p = hien(t, at, 0.45);
  if (p <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute', left: canh === 'trai' ? x : x - w / 2, top: y, width: w, textAlign: canh === 'trai' ? 'left' : 'center', opacity: p,
        transform: `translateY(${16 * (1 - p)}px)`, fontFamily: FONT, fontWeight: dam, fontSize: co, lineHeight: 1.22, color: mau, fontStyle: nghieng ? 'italic' : 'normal',
      }}
    >
      {text}
    </div>
  );
};

/* ---------- bàn tay, kim, tai ---------- */
const Ong = ({x1, y1, x2, y2, w, mau = DA, vien = DA_VIEN}: {x1: number; y1: number; x2: number; y2: number; w: number; mau?: string; vien?: string}) => (
  <>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={vien} strokeWidth={w + 8} strokeLinecap="round" />
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={mau} strokeWidth={w} strokeLinecap="round" />
  </>
);

/** Bàn tay xoè, ngón hướng lên (rộng khoảng 260, cao 330, đầu ngón trỏ ở (-75, -122)) */
export const BanTay = () => (
  <g>
    {[[-75, -100], [-25, -140], [25, -125], [75, -85]].map(([cx, top], i) => (
      <Ong key={i} x1={cx} y1={30} x2={cx} y2={top} w={44} />
    ))}
    <Ong x1={-100} y1={90} x2={-155} y2={20} w={44} />
    <rect x={-100} y={20} width={200} height={140} rx={56} fill={DA} stroke={DA_VIEN} strokeWidth={4} />
    <rect x={-92} y={8} width={184} height={46} fill={DA} />
  </g>
);

/** Bàn tay có kim lể chạm đầu ngón trỏ, một giọt đỏ phẳng nhỏ (nhẹ nhàng, không máu me). `p` 0..1: mức hiện của kim và giọt. */
export const ChichNgon = ({p = 1}: {p?: number}) => (
  <g>
    <BanTay />
    <g opacity={smooth(p)} transform={`translate(${14 * (1 - smooth(p))} ${-18 * (1 - smooth(p))})`}>
      <line x1={-70} y1={-132} x2={-16} y2={-208} stroke="#8a98a8" strokeWidth={8} strokeLinecap="round" />
      <line x1={-16} y1={-208} x2={4} y2={-236} stroke={NAVY} strokeWidth={26} strokeLinecap="round" />
    </g>
    <path d="M -75 -128 C -75 -128 -88 -108 -88 -98 C -88 -90 -82 -84 -75 -84 C -68 -84 -62 -90 -62 -98 C -62 -108 -75 -128 -75 -128 Z" fill={MAU_MAU} opacity={smooth(p)} />
  </g>
);

/** Tai nhìn nghiêng (rộng khoảng 130, cao 300) với một giọt đỏ phẳng nhỏ ở dái tai */
export const Tai = ({p = 1}: {p?: number}) => (
  <g>
    <path d="M -20 -130 C 80 -150 130 -40 90 50 C 70 100 40 150 -10 150 C -50 150 -55 110 -40 70 C -60 20 -70 -100 -20 -130 Z" fill={DA} stroke={DA_VIEN} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 0 -92 C 54 -92 72 -20 40 30 C 30 50 20 72 10 92" fill="none" stroke={DA_VIEN} strokeWidth={6} strokeLinecap="round" />
    <path d="M -22 -2 C -40 20 -34 56 -20 70" fill="none" stroke={DA_VIEN} strokeWidth={5} strokeLinecap="round" />
    <g opacity={smooth(p)}>
      <path d="M -12 160 C -12 160 -24 180 -24 190 C -24 198 -18 204 -12 204 C -6 204 0 198 0 190 C 0 180 -12 160 -12 160 Z" fill={MAU_MAU} />
    </g>
  </g>
);

/* ---------- ăn uống ---------- */
export const CocNuoc = () => (
  <g>
    <path d="M 56 -50 C 104 -50 104 40 52 40" fill="none" stroke="#8fb3d9" strokeWidth={12} strokeLinecap="round" />
    <path d="M -60 -90 L 60 -90 L 48 90 Q 47 100 37 100 L -37 100 Q -47 100 -48 90 Z" fill="#eaf5fc" stroke="#8fb3d9" strokeWidth={6} strokeLinejoin="round" />
    <path d="M -56 -30 Q -28 -40 0 -30 T 56 -30 L 48 90 Q 47 100 37 100 L -37 100 Q -47 100 -48 90 Z" fill="#8fc4e8" />
    <path d="M -34 -4 L -30 70" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.7} />
  </g>
);

export const BatChao = ({t = 0}: {t?: number}) => (
  <g>
    {[-34, 0, 34].map((x, i) => (
      <path key={i} d={`M ${x} -46 C ${x - 14} -66 ${x + 14} -84 ${x} -106`} fill="none" stroke="#c9c2b4" strokeWidth={7} strokeLinecap="round" opacity={0.6 + 0.3 * Math.sin(t * 2 + i)} transform={`translate(0 ${-4 * Math.sin(t * 1.6 + i)})`} />
    ))}
    <ellipse cx={0} cy={0} rx={88} ry={22} fill="#fff7e8" />
    <path d="M -90 0 H 90 C 90 80 40 110 0 110 C -40 110 -90 80 -90 0 Z" fill="#f4e4cf" stroke="#c8a77a" strokeWidth={6} strokeLinejoin="round" />
    <path d="M -70 -4 C -40 -30 40 -30 70 -4 C 40 18 -40 18 -70 -4 Z" fill="#fff7e8" stroke="#e7d6b8" strokeWidth={4} />
    <line x1={30} y1={-14} x2={128} y2={-150} stroke="#9aa7b5" strokeWidth={12} strokeLinecap="round" />
    <ellipse cx={22} cy={-6} rx={26} ry={15} transform="rotate(-35 22 -6)" fill="#b9c3ce" stroke="#9aa7b5" strokeWidth={4} />
  </g>
);

/* ---------- thuốc không tên ---------- */
export const ViThuoc = () => (
  <g>
    <rect x={-110} y={-75} width={220} height={150} rx={22} fill="#dfe6ec" stroke={XAM_VIEN} strokeWidth={6} />
    {[0, 1].flatMap((h) => [0, 1, 2, 3].map((c) => (
      <g key={`${h}${c}`} transform={`translate(${-75 + c * 50} ${-30 + h * 60})`}>
        <circle r={20} fill="#ffffff" stroke="#b9c3ce" strokeWidth={4} />
        <ellipse rx={11} ry={6} transform="rotate(-30)" fill="#f2c14e" />
      </g>
    )))}
  </g>
);

export const LoThuoc = () => (
  <g>
    <rect x={-55} y={-40} width={110} height={160} rx={16} fill="#d98c3a" stroke="#a8641f" strokeWidth={5} />
    <rect x={-28} y={-80} width={56} height={44} fill="#d98c3a" stroke="#a8641f" strokeWidth={5} />
    <rect x={-38} y={-112} width={76} height={34} rx={8} fill="#ffffff" stroke="#c9c2b4" strokeWidth={5} />
    <rect x={-44} y={6} width={88} height={78} rx={8} fill="#ffffff" />
    <line x1={-28} y1={32} x2={28} y2={32} stroke="#d5d9de" strokeWidth={8} strokeLinecap="round" />
    <line x1={-28} y1={56} x2={14} y2={56} stroke="#d5d9de" strokeWidth={8} strokeLinecap="round" />
  </g>
);

/* ---------- xoa bóp, bấm huyệt ---------- */
/** Cẳng tay nằm ngang, bàn tay từ trên đưa một ngón ấn xuống một điểm, có vòng gợn. `t` giây để ấn nhấp nhô. */
export const AnHuyet = ({t = 0}: {t?: number}) => {
  const ay = 6 * Math.sin(t * 5);
  const ring = (ph: number) => {
    const u = (((t * 0.9 + ph) % 1) + 1) % 1;
    return <circle key={ph} cx={-20} cy={35} r={14 + 56 * u} fill="none" stroke={DO} strokeWidth={5} opacity={0.6 * (1 - u)} />;
  };
  return (
    <g>
      <line x1={-220} y1={90} x2={230} y2={90} stroke={DA_VIEN} strokeWidth={118} strokeLinecap="round" />
      <line x1={-220} y1={90} x2={230} y2={90} stroke={DA} strokeWidth={110} strokeLinecap="round" />
      <g transform={`translate(0 ${ay})`}>
        <Ong x1={-20} y1={-190} x2={-20} y2={9} w={46} />
        <rect x={-100} y={-310} width={190} height={130} rx={50} fill={DA} stroke={DA_VIEN} strokeWidth={4} />
        {[24, 56, 88].map((cx, i) => <circle key={i} cx={cx} cy={-170 + i * 6} r={26} fill={DA} stroke={DA_VIEN} strokeWidth={4} />)}
        <ellipse cx={-105} cy={-215} rx={24} ry={44} transform="rotate(14 -105 -215)" fill={DA} stroke={DA_VIEN} strokeWidth={4} />
      </g>
      {ring(0)}
      {ring(0.5)}
      <circle cx={-20} cy={35} r={11} fill={DO} />
    </g>
  );
};

/* ---------- điện thoại ---------- */
/** Điện thoại đứng (rộng 260, cao 500): màn hình hiện 115 và nút gọi xanh, vài vòng sóng khi `t` chạy */
export const DienThoai = ({t = 0}: {t?: number}) => (
  <g>
    {[0, 1].map((i) => {
      const u = (((t * 0.8 + i * 0.5) % 1) + 1) % 1;
      return (
        <g key={i} opacity={0.55 * (1 - u)}>
          <path d={`M ${150 + 30 * u} ${-210 - 10 * u} q ${40 + 30 * u} ${40} 0 ${90}`} fill="none" stroke={XANH_LA} strokeWidth={9} strokeLinecap="round" />
          <path d={`M ${-150 - 30 * u} ${-210 - 10 * u} q ${-40 - 30 * u} ${40} 0 ${90}`} fill="none" stroke={XANH_LA} strokeWidth={9} strokeLinecap="round" />
        </g>
      );
    })}
    <rect x={-130} y={-250} width={260} height={500} rx={44} fill={NAVY} />
    <rect x={-108} y={-210} width={216} height={420} rx={26} fill="#fffaf2" />
    <rect x={-26} y={-234} width={52} height={10} rx={5} fill="#3b5775" />
    <text x={0} y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={104} fill={NAVY}>{D.d_so115}</text>
    <circle cx={0} cy={100} r={56} fill={XANH_LA} />
    <path d="M -24 -12 C -34 10 -18 36 8 44" transform="translate(0 88)" fill="none" stroke="#ffffff" strokeWidth={16} strokeLinecap="round" />
    <line x1={-28} y1={72} x2={-18} y2={64} stroke="#ffffff" strokeWidth={20} strokeLinecap="round" />
    <line x1={12} y1={136} x2={22} y2={128} stroke="#ffffff" strokeWidth={20} strokeLinecap="round" />
  </g>
);

/* ---------- mẹo truyền miệng, đồng hồ cát ---------- */
/** Mảnh giấy nhàu (rộng khoảng 560, cao 340) */
export const GiayNhau = ({children}: {children?: ReactNode}) => (
  <g>
    <path d="M -270 -150 L -120 -172 L 40 -150 L 190 -176 L 272 -140 L 256 -20 L 282 90 L 240 160 L 90 140 L -20 172 L -150 140 L -272 160 L -256 40 Z" fill="#fffaf2" stroke="#c8b48a" strokeWidth={6} strokeLinejoin="round" />
    <path d="M -120 -172 L -70 -20 L -150 140 M 40 -150 L 20 40 L -20 172 M 190 -176 L 120 10 L 240 160" fill="none" stroke="#e7d6b8" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -150 140 L -200 236 L -90 150 Z" fill="#fffaf2" stroke="#c8b48a" strokeWidth={6} strokeLinejoin="round" />
    {children}
  </g>
);

/** Đồng hồ cát (rộng 140, cao 330); `u` 0..1 lượng cát đã chảy xuống */
export const DongHoCat = ({u = 0}: {u?: number}) => {
  const cat = '#e0a94a';
  const m = clamp01(u);
  const glass = 'M -70 -150 H 70 L 12 -8 L 12 8 L 70 150 H -70 L -12 8 L -12 -8 Z';
  return (
    <g>
      <clipPath id="clip-dong-ho-cat">
        <path d={glass} />
      </clipPath>
      <path d={glass} fill="#f4f9fc" />
      <g clipPath="url(#clip-dong-ho-cat)">
        <rect x={-80} y={-150 + m * 140} width={160} height={142 - m * 140} fill={cat} />
        <rect x={-80} y={150 - m * 140} width={160} height={150} fill={cat} />
        {m > 0 && m < 1 && <line x1={0} y1={-8} x2={0} y2={150 - m * 140} stroke={cat} strokeWidth={5} />}
      </g>
      <path d={glass} fill="none" stroke="#8a6a3c" strokeWidth={6} strokeLinejoin="round" />
      <rect x={-84} y={-172} width={168} height={22} rx={8} fill="#8a6a3c" />
      <rect x={-84} y={150} width={168} height={22} rx={8} fill="#8a6a3c" />
    </g>
  );
};

/* ---------- huyết áp ---------- */
const diem = (r: number, a: number): [number, number] => [r * Math.cos((a * Math.PI) / 180), r * Math.sin((a * Math.PI) / 180)];
const cung = (r: number, a0: number, a1: number) => {
  const [x0, y0] = diem(r, a0);
  const [x1, y1] = diem(r, a1);
  return `M ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
};

/** Đồng hồ huyết áp (bán kính 215, không số): `u` 0..1 kim đi từ vùng xanh tới vùng đỏ */
export const DongHoAp = ({u = 0.2}: {u?: number}) => {
  const goc = 150 + 240 * clamp01(u);
  const [nx, ny] = diem(138, goc);
  return (
    <g>
      <circle r={215} fill="#fffaf2" stroke={NAVY} strokeWidth={14} />
      <path d={cung(150, 150, 270)} fill="none" stroke="#7fc08b" strokeWidth={42} />
      <path d={cung(150, 270, 330)} fill="none" stroke="#f2c14e" strokeWidth={42} />
      <path d={cung(150, 330, 390)} fill="none" stroke={DO} strokeWidth={42} />
      {Array.from({length: 13}, (_, i) => {
        const [x0, y0] = diem(178, 150 + i * 20);
        const [x1, y1] = diem(196, 150 + i * 20);
        return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={NAVY} strokeWidth={5} strokeLinecap="round" />;
      })}
      <line x1={0} y1={0} x2={nx} y2={ny} stroke={NAVY} strokeWidth={13} strokeLinecap="round" />
      <circle r={24} fill={NAVY} />
      <circle r={9} fill={KEM} />
    </g>
  );
};

/** Ống mạch nằm ngang bị căng: thành ống phồng theo `u` (0..1), hạt máu chạy, mũi tên đẩy ra ngoài. Dài `dai`. */
export const OngCang = ({t = 0, u = 0.5, dai = 600}: {t?: number; u?: number; dai?: number}) => {
  const w = 40 + 30 * clamp01(u);
  const nhip = 0.5 + 0.5 * Math.sin(t * 5);
  const wd = w + 6 * nhip * clamp01(u);
  return (
    <g>
      <line x1={-dai / 2} y1={0} x2={dai / 2} y2={0} stroke="#e58f84" strokeWidth={wd + 16} strokeLinecap="round" />
      <line x1={-dai / 2} y1={0} x2={dai / 2} y2={0} stroke="#f0a59b" strokeWidth={wd} strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const x = -dai / 2 + 30 + ((((t * 0.25 + k / 6) % 1) + 1) % 1) * (dai - 60);
        return <circle key={k} cx={x} cy={0} r={wd * 0.26} fill={MAU_MAU} />;
      })}
      {[-0.28, 0, 0.28].map((f, i) => (
        <g key={i} opacity={clamp01(u * 1.4) * (0.45 + 0.5 * nhip)}>
          <path d={`M ${f * dai} ${-wd / 2 - 16} l 0 -28 m -11 11 l 11 -11 l 11 11`} fill="none" stroke={DO} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M ${f * dai} ${wd / 2 + 16} l 0 28 m -11 -11 l 11 11 l 11 -11`} fill="none" stroke={DO} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </g>
  );
};

/** Khung hình video nhỏ chỉ chữ (không logo): 16:9, nền navy, nút phát */
export const KhungVideo = ({w = 380, tieuDe, nhan}: {w?: number; tieuDe: string; nhan: string}) => {
  const h = (w * 9) / 16;
  return (
    <g>
      <rect x={0} y={0} width={w} height={h} rx={18} fill={NAVY} stroke="#0b2744" strokeWidth={5} />
      <circle cx={52} cy={h / 2} r={30} fill={CAM} />
      <path d={`M 44 ${h / 2 - 15} L 68 ${h / 2} L 44 ${h / 2 + 15} Z`} fill="#ffffff" />
      <text x={100} y={h / 2 - 8} fontFamily={FONT} fontWeight={700} fontSize={28} fill="#c9d6e4">{nhan}</text>
      <text x={100} y={h / 2 + 34} fontFamily={FONT} fontWeight={900} fontSize={36} fill={KEM}>{tieuDe}</text>
    </g>
  );
};

/* ---------- chín biểu tượng nguy cơ và việc làm được (khung chừng 180x180) ---------- */
export const IconDuong = () => (
  <g>
    <path d="M -80 -20 L -30 -45 L 20 -20 L -30 5 Z" fill="#ffffff" stroke="#c9c2b4" strokeWidth={4} strokeLinejoin="round" />
    <path d="M -80 -20 L -30 5 L -30 60 L -80 35 Z" fill="#efe9dd" stroke="#c9c2b4" strokeWidth={4} strokeLinejoin="round" />
    <path d="M -30 5 L 20 -20 L 20 35 L -30 60 Z" fill="#e2dacb" stroke="#c9c2b4" strokeWidth={4} strokeLinejoin="round" />
    <path d="M 78 -60 C 78 -60 38 -5 38 30 C 38 58 56 72 78 72 C 100 72 118 58 118 30 C 118 -5 78 -60 78 -60 Z" fill={MAU_MAU} />
  </g>
);

export const IconMoMau = () => (
  <g>
    <circle r={78} fill="#f0a59b" stroke="#e58f84" strokeWidth={8} />
    <circle r={50} fill={MAU_MAU} />
    <path d="M -50 8 A 50 50 0 0 0 50 8 C 34 -14 -34 -14 -50 8 Z" fill="#f2c14e" stroke="#d9a02e" strokeWidth={4} strokeLinejoin="round" />
    <circle cx={-62} cy={-40} r={9} fill="#f2c14e" />
    <circle cx={58} cy={-44} r={8} fill="#f2c14e" />
  </g>
);

export const IconTim = () => (
  <g>
    <path d="M 0 66 C -104 -4 -72 -80 0 -36 C 72 -80 104 -4 0 66 Z" fill={MAU_MAU} stroke={MAU_MAU_TOI} strokeWidth={6} strokeLinejoin="round" />
    <polyline points="-48,6 -22,6 -8,-24 8,38 22,6 48,6" fill="none" stroke="#ffffff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const IconThuocLa = ({t = 0}: {t?: number}) => (
  <g>
    {[0, 1].map((i) => (
      <path key={i} d={`M ${-84 + i * 14} -18 C ${-104 + i * 14} -52 ${-64 + i * 14} -66 ${-84 + i * 14} ${-104 - 6 * Math.sin(t * 1.5 + i)}`} fill="none" stroke="#b9b2a8" strokeWidth={8} strokeLinecap="round" opacity={0.75} />
    ))}
    <g transform="rotate(-12) translate(0 20)">
      <rect x={-92} y={-15} width={146} height={30} rx={6} fill="#fffaf2" stroke="#c9c2b4" strokeWidth={5} />
      <rect x={8} y={-15} width={46} height={30} fill="#e0a94a" stroke="#c9902e" strokeWidth={5} />
      <rect x={-92} y={-15} width={14} height={30} rx={5} fill={DO} />
    </g>
  </g>
);

export const IconCan = () => (
  <g>
    <rect x={-84} y={-52} width={168} height={118} rx={26} fill="#dfe6ec" stroke={XAM_VIEN} strokeWidth={6} />
    <path d="M -46 -8 A 46 46 0 0 1 46 -8 Z" fill="#fffaf2" stroke={XAM_VIEN} strokeWidth={4} strokeLinejoin="round" />
    <line x1={0} y1={-8} x2={26} y2={-38} stroke={DO} strokeWidth={7} strokeLinecap="round" />
    <circle cx={0} cy={-8} r={7} fill={NAVY} />
    <circle cx={-52} cy={72} r={10} fill={XAM_VIEN} />
    <circle cx={52} cy={72} r={10} fill={XAM_VIEN} />
  </g>
);

export const IconNgoi = () => (
  <g>
    <line x1={-36} y1={-52} x2={-36} y2={40} stroke="#a8803f" strokeWidth={10} strokeLinecap="round" />
    <line x1={-36} y1={40} x2={52} y2={40} stroke="#a8803f" strokeWidth={10} strokeLinecap="round" />
    <line x1={-36} y1={40} x2={-36} y2={96} stroke="#a8803f" strokeWidth={10} strokeLinecap="round" />
    <line x1={52} y1={40} x2={52} y2={96} stroke="#a8803f" strokeWidth={10} strokeLinecap="round" />
    <circle cx={-20} cy={-70} r={22} fill={DA} stroke={DA_VIEN} strokeWidth={4} />
    <line x1={-20} y1={-44} x2={-14} y2={24} stroke="#8fb3d9" strokeWidth={38} strokeLinecap="round" />
    <line x1={-14} y1={24} x2={62} y2={26} stroke="#6f93bd" strokeWidth={30} strokeLinecap="round" />
    <line x1={62} y1={26} x2={66} y2={92} stroke="#6f93bd" strokeWidth={26} strokeLinecap="round" />
    <line x1={-18} y1={-26} x2={30} y2={6} stroke={DA} strokeWidth={16} strokeLinecap="round" />
  </g>
);

export const IconMuoi = () => (
  <g>
    <g transform="rotate(22 0 20)">
      <path d="M -42 -20 L 42 -20 L 52 90 Q 52 100 42 100 L -42 100 Q -52 100 -52 90 Z" fill="#e8f1f8" stroke="#9bb6cc" strokeWidth={6} strokeLinejoin="round" />
      <path d="M -49 40 L 49 40 L 52 90 Q 52 100 42 100 L -42 100 Q -52 100 -52 90 Z" fill="#ffffff" />
      <path d="M -46 -20 L 46 -20 L 36 -62 Q 0 -78 -36 -62 Z" fill="#b9c3ce" stroke={XAM_VIEN} strokeWidth={5} strokeLinejoin="round" />
      {[-14, 0, 14].map((x) => <circle key={x} cx={x} cy={-44} r={4} fill="#fffaf2" />)}
    </g>
    {[[54, 90], [74, 110], [48, 118], [86, 84]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#ffffff" stroke="#c9c2b4" strokeWidth={3} />)}
  </g>
);

export const IconBia = () => (
  <g>
    <path d="M 40 -30 C 104 -30 104 54 40 54" fill="none" stroke="#c9902e" strokeWidth={14} strokeLinecap="round" />
    <rect x={-60} y={-56} width={100} height={136} rx={14} fill="#f2c14e" stroke="#c9902e" strokeWidth={6} />
    {[-34, -10, 14].map((x) => <line key={x} x1={x} y1={-30} x2={x} y2={56} stroke="#f8dc86" strokeWidth={6} strokeLinecap="round" />)}
    {[[-46, -60], [-20, -70], [8, -66], [30, -58]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={20} fill="#ffffff" stroke="#e7d6b8" strokeWidth={3} />)}
  </g>
);

/** Cơn thiếu máu não thoáng qua: não nhỏ và một đường gợn "thoáng qua" */
export const IconTia = () => (
  <g>
    <g transform="translate(0 -12)">
      <Nao s={0.34} />
    </g>
    <path d="M -80 76 Q -60 56 -40 76 T 0 76 T 40 76 T 80 76" fill="none" stroke={NAVY} strokeWidth={7} strokeLinecap="round" strokeDasharray="2 14" />
  </g>
);

export const IconGiay = () => (
  <g>
    <path d="M -86 40 L 90 40 C 100 40 106 22 94 12 L 38 -8 C 14 -18 6 -50 -22 -54 L -62 -54 C -74 -54 -86 -44 -86 -24 Z" fill={CAM} stroke="#b8561f" strokeWidth={5} strokeLinejoin="round" />
    <rect x={-92} y={40} width={190} height={20} rx={10} fill="#ffffff" stroke="#c9c2b4" strokeWidth={4} />
    <path d="M -40 -30 l 28 14 M -18 -42 l 28 14" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" />
  </g>
);

export const IconRauHat = () => (
  <g>
    <path d="M -80 30 C -90 -30 -40 -70 10 -60 C 20 -10 -20 40 -80 30 Z" fill="#6bb06f" stroke="#3d8b4f" strokeWidth={5} strokeLinejoin="round" />
    <path d="M -76 28 C -56 0 -30 -26 0 -52" fill="none" stroke="#3d8b4f" strokeWidth={4} strokeLinecap="round" />
    <circle cx={50} cy={20} r={42} fill={MAU_MAU} stroke={MAU_MAU_TOI} strokeWidth={5} />
    <path d="M 38 -20 C 44 -34 56 -34 62 -20 L 50 -10 Z" fill="#3d8b4f" />
    {[[-30, 78], [4, 86], [38, 80]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={17} ry={11} transform={`rotate(${-20 + i * 22} ${x} ${y})`} fill="#b07a3c" stroke="#8a5a24" strokeWidth={3} />)}
  </g>
);

/* ---------- người và bác sĩ đơn giản ---------- */
const THAN = 'M -46 120 C -46 50, 46 50, 46 120 Z';
/** Bác sĩ/dược sĩ đơn giản: áo choàng trắng, ống nghe, huy hiệu chữ thập xanh. Cùng hệ toạ độ với <Nguoi/> (gốc là đỉnh đầu). */
export const BacSiDon = ({x, y, s = 1}: {x: number; y: number; s?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Nguoi x={0} y={0} s={1} mau="#f4f7fb" />
    <path d={THAN} fill="none" stroke="#c9d3de" strokeWidth={4} strokeLinejoin="round" />
    <path d="M -14 54 L 0 104 L 14 54" fill="none" stroke="#c9d3de" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -24 56 C -34 104 -2 116 8 98" fill="none" stroke="#3a4a5c" strokeWidth={5} strokeLinecap="round" />
    <circle cx={10} cy={98} r={7} fill="#3a4a5c" />
    <rect x={20} y={84} width={20} height={20} rx={4} fill={XANH_LA} />
    <path d="M 30 88 V 100 M 24 94 H 36" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" />
  </g>
);

