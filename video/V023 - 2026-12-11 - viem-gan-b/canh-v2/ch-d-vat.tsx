/* Vật dùng chung của khe D (Chương 5 và 6): chữ nổi trong thế giới, hạt đậu không mặt, đèn tròn, gian hàng có mái sọc, phông phố (trời, nhà xa, cây), đường, ống mẫu, con dấu.
   Mọi vật là SVG thuần nhận toạ độ thế giới; chuyển động tính từ giây `t`. Không đỏ báo động, không mặt người, virus (nếu có) lấy từ vat-gan.tsx (không mắt). */
import type {ReactNode} from 'react';
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {clamp01, Layer, MAU_TG, smooth, THI_SAI, tron, viewRect, type Cam, type Pt} from '../../src/dai/the-gioi';
import {MAU_GAN} from './vat-gan';

export const N = MAU_TG.navy;
export const KEM = '#fbf1e1';
export const Y_SAN = 800;
/** màu cho đèn và dấu ấn: không đỏ */
export const MAU_D = {
  vang: MAU_GAN.co,
  xanhNgoc: MAU_GAN.ghep,
  dauLoi: '#5B74B2',
  dauLoiSang: '#8EA2D6',
  tat: '#d8dfe2',
  ongMau: '#F6B9A0',
  nuocCam: '#E8A877',
  xanhLa: '#7cc08a',
  go: '#c99a63',
  goSang: '#e7c38f',
  quay: '#d9a56a',
} as const;

/* ---------- chữ ---------- */
export const Chu = ({x, y, s, co = 46, mau = N, vien = true, anchor = 'middle', dam = 800}: {x: number; y: number; s: string; co?: number; mau?: string; vien?: boolean; anchor?: 'start' | 'middle' | 'end'; dam?: number}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={dam} fontSize={co} fill={mau} stroke={vien ? KEM : 'none'} strokeWidth={vien ? 9 : 0} strokeLinejoin="round" paintOrder="stroke">
    {s}
  </text>
);

/** xuống dòng theo từ khi chữ rộng hơn `rong` (toạ độ thế giới; ước 0,57 cỡ chữ mỗi ký tự), giữ nguyên mọi ký tự; số dòng chọn theo `rong`, độ rộng dồn đều các dòng, dấu "·" đi liền chữ trước nó */
export const ngatDong = (s: string, co: number, rong?: number): string[] => {
  if (!rong || s.length * co * 0.57 <= rong) return [s];
  const tu = s.split(/ (?!·)/);
  const xep = (w: number) => {
    const dong: string[] = [];
    for (const t of tu) {
      const cuoi = dong[dong.length - 1];
      if (cuoi !== undefined && (cuoi.length + 1 + t.length) * co * 0.57 <= w) dong[dong.length - 1] = `${cuoi} ${t}`;
      else dong.push(t);
    }
    return dong;
  };
  const n = xep(rong).length;
  let w = Math.max(...tu.map((t) => t.length)) * co * 0.57;
  while (xep(w).length > n) w += co * 0.57;
  return xep(w);
};

/** nhãn nổi trong thế giới: nảy lên tại `tu`, tan dần trước `den` (sống 1,5-3 giây); `rong` (nếu có) là bề ngang tối đa, chữ dài xuống dòng và dòng sau nằm dưới `y` */
export const NhanNoi = ({t, tu, den, x, y, s, co = 48, anchor = 'middle', mau = N, rong}: {t: number; tu: number; den: number; x: number; y: number; s: string; co?: number; anchor?: 'start' | 'middle' | 'end'; mau?: string; rong?: number}) => {
  if (t < tu || t > den) return null;
  const a = smooth(clamp01((t - tu) / 0.3)) * (1 - smooth(clamp01((t - (den - 0.35)) / 0.35)));
  if (a <= 0.01) return null;
  const k = Math.min(1.05, popScale(t - tu));
  return (
    <g opacity={a} transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>
      {ngatDong(s, co, rong).map((d, i) => (
        <Chu key={i} x={x} y={y + i * co * 1.1} s={d} co={co} anchor={anchor} mau={mau} />
      ))}
    </g>
  );
};

/** nhãn có nền (bảng nhỏ) khi chữ dài cần dễ đọc trên nền phức tạp */
export const TheNhan = ({t, tu, den, x, y, s, co = 44, mau = N}: {t: number; tu: number; den: number; x: number; y: number; s: string; co?: number; mau?: string}) => {
  if (t < tu || t > den) return null;
  const a = smooth(clamp01((t - tu) / 0.3)) * (1 - smooth(clamp01((t - (den - 0.35)) / 0.35)));
  if (a <= 0.01) return null;
  const k = Math.min(1.05, popScale(t - tu));
  const w = s.length * co * 0.56 + 56;
  return (
    <g opacity={a} transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-w / 2} y={-co * 0.95} width={w} height={co * 1.45} rx={co * 0.4} fill="#fff6dc" stroke={N} strokeWidth={4.5} />
      <text x={0} y={co * 0.1} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={co} fill={mau}>
        {s}
      </text>
    </g>
  );
};

/** nhãn "Hình minh họa" nhỏ, cố định trên màn hình, đi kèm mọi cảnh có hạt đậu người */
export const NhanMinhHoa = ({t, tu, den, text}: {t: number; tu: number; den: number; text: string}) => {
  if (t < tu || t > den) return null;
  const a = smooth(clamp01((t - tu) / 0.35)) * (1 - smooth(clamp01((t - (den - 0.35)) / 0.35)));
  if (a <= 0.01) return null;
  return (
    <div style={{position: 'absolute', right: 64, top: 170, opacity: a, padding: '6px 20px', borderRadius: 12, background: 'rgba(255,248,230,0.92)', border: `3px solid ${N}`, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: N, lineHeight: 1.15}}>
      {text}
    </div>
  );
};

/** dòng nguồn: cố định trên màn hình, trên phụ đề, chữ >= 28 px */
export const DongNguon = ({t, tu, den, text}: {t: number; tu: number; den: number; text: string}) => {
  if (t < tu || t > den) return null;
  const a = smooth(clamp01((t - tu) / 0.4)) * (1 - smooth(clamp01((t - (den - 0.4)) / 0.4)));
  if (a <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: 64, bottom: 168, opacity: a, padding: '8px 22px', borderRadius: 14, background: 'rgba(255,248,230,0.92)', border: `3px solid ${N}`, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: N, lineHeight: 1.15}}>
      {text}
    </div>
  );
};

/* ---------- hạt đậu không mặt (người tượng trưng) ---------- */
const MAU_DAU = ['#aebdcc', '#b9cfa6', '#dcbfa3', '#c8bddb', '#a9cfc7'];
export const mauDau = (i: number) => MAU_DAU[((i % MAU_DAU.length) + MAU_DAU.length) % MAU_DAU.length];
/** (x, y) = giữa bàn chân; s = cỡ (s=1 cao khoảng 78 px); di: đang bước (nhấp nhô), huong: 1 sang phải, -1 sang trái. Không mặt. */
export const Dau = ({x, y, s = 1.6, mau, t = 0, di = false, huong = 1, op = 1}: {x: number; y: number; s?: number; mau: string; t?: number; di?: boolean; huong?: number; op?: number}) => {
  const nhun = di ? Math.abs(Math.sin(t * 7 + x * 0.02)) * 5 : 0.8 * Math.sin(t * 1.8 + x * 0.01);
  const ng = di ? Math.sin(t * 7 + x * 0.02) * 4 : 0;
  return (
    <g transform={`translate(${x} ${y - nhun * s}) scale(${s * huong} ${s}) rotate(${ng * 0.4})`} opacity={op}>
      <ellipse cx={0} cy={nhun + 2} rx={20} ry={4.5} fill={N} opacity={0.14} />
      <circle cx={0} cy={-56} r={13} fill={mau} stroke={N} strokeWidth={3.5} />
      <path d="M -17 0 C -19 -28 -12 -39 0 -39 C 12 -39 19 -28 17 0 Z" fill={mau} stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
    </g>
  );
};

/* ---------- đèn tròn ---------- */
/** đèn tròn có vầng sáng: sang 0..1; mau là màu khi sáng */
export const DenTron = ({x, y, r = 20, mau, sang, vien = 4.5}: {x: number; y: number; r?: number; mau: string; sang: number; vien?: number}) => (
  <g>
    {sang > 0.02 && <circle cx={x} cy={y} r={r * 3.2} fill="url(#tg-gold)" opacity={0.75 * sang} />}
    <circle cx={x} cy={y} r={r} fill={tron(MAU_D.tat, mau, sang)} stroke={N} strokeWidth={vien} />
    <path d={`M ${x - r * 0.6} ${y - r * 0.1} A ${r * 0.65} ${r * 0.65} 0 0 1 ${x - r * 0.15} ${y - r * 0.62}`} fill="none" stroke="#fff" strokeWidth={Math.max(2.5, r * 0.16)} strokeLinecap="round" opacity={0.55} />
  </g>
);

/* ---------- gian hàng có mái sọc ---------- */
/** (x) giữa; ngang = bề rộng; bien = nội dung bảng hiệu (đặt trong toạ độ thế giới, tâm bảng ở (x, 407)); base = y chân */
export const GianHang = ({x, ngang = 780, bien, base = Y_SAN, mau = MAU_D.xanhNgoc, tuong = '#e6f3ef'}: {x: number; ngang?: number; bien?: ReactNode; base?: number; mau?: string; tuong?: string}) => {
  const w = ngang / 2;
  const soSoc = Math.max(6, Math.round(ngang / 78));
  const bw = (2 * (w + 36)) / soSoc;
  return (
    <g>
      <rect x={x - w} y={310} width={2 * w} height={base - 310} fill={tuong} stroke={N} strokeWidth={5} />
      <rect x={x - w + 20} y={430} width={2 * w - 40} height={270} rx={12} fill="#f6fbf8" stroke="#bcd9d0" strokeWidth={4} />
      {Array.from({length: soSoc}, (_, i) => (
        <path key={i} d={`M ${x - w - 36 + i * bw} 330 L ${x - w - 20 + i * bw} 252 H ${x - w - 20 + (i + 1) * bw} L ${x - w - 36 + (i + 1) * bw} 330 Z`} fill={i % 2 ? KEM : mau} stroke={N} strokeWidth={4} strokeLinejoin="round" />
      ))}
      <path d={`M ${x - w - 36} 330 H ${x + w + 36}`} stroke={N} strokeWidth={5} />
      {Array.from({length: soSoc}, (_, i) => (
        <path key={`d${i}`} d={`M ${x - w - 36 + i * bw} 330 q ${bw / 2} 36 ${bw} 0`} fill={i % 2 ? KEM : mau} stroke={N} strokeWidth={4} />
      ))}
      {bien && (
        <g>
          <rect x={x - 150} y={362} width={300} height={90} rx={22} fill="#fff6dc" stroke={N} strokeWidth={5.5} />
          <g transform={`translate(${x} 407)`}>{bien}</g>
        </g>
      )}
      <rect x={x - w - 12} y={700} width={2 * w + 24} height={22} rx={8} fill={MAU_D.goSang} stroke={N} strokeWidth={5.5} />
      <rect x={x - w} y={722} width={2 * w} height={base - 722} fill={MAU_D.quay} stroke={N} strokeWidth={5} />
      <rect x={x - w + 14} y={736} width={2 * w - 28} height={14} rx={7} fill="#f0cf9d" opacity={0.7} />
    </g>
  );
};

/* ---------- ống mẫu (hồng đào nhạt, không đỏ) ---------- */
export const OngMau = ({x, y, s = 1, sang = 0, t = 0, mau = MAU_D.ongMau, muc = 0.62}: {x: number; y: number; s?: number; sang?: number; t?: number; mau?: string; muc?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {sang > 0 && <circle cx={0} cy={-70} r={120} fill="url(#tg-gold)" opacity={0.85 * sang * (0.85 + 0.15 * Math.sin(t * 6))} />}
    <path d="M -24 -130 V 62 A 24 24 0 0 0 24 62 V -130 Z" fill="#f4fbfd" stroke={N} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M -19 ${62 - 190 * muc} H 19 V 62 A 19 19 0 0 1 -19 62 Z`} fill={mau} />
    <rect x={-30} y={-152} width={60} height={30} rx={9} fill="#3f78a8" stroke={N} strokeWidth={5} />
    <rect x={-14} y={-112} width={7} height={140} rx={3.5} fill="#fff" opacity={0.65} />
  </g>
);

/** giá ba lỗ cắm ống: các ống có sẵn (so = số ống đang cắm, theo thứ tự), mỗi giá rộng 130 px/lỗ; (x, y) tâm, y = mép trên giá */
export const GiaOng = ({x, y, n = 3, co = [true, true, true], t = 0}: {x: number; y: number; n?: number; co?: boolean[]; t?: number}) => (
  <g>
    {Array.from({length: n}, (_, i) => (co[i] ? <OngMau key={i} x={x - ((n - 1) * 130) / 2 + i * 130} y={y - 36 + 4 * Math.sin(t * 1.6 + i)} s={1.0} t={t + i} /> : null))}
    <rect x={x - (n - 1) * 65 - 90} y={y + 34} width={(n - 1) * 130 + 180} height={42} rx={14} fill="#d9a56a" stroke={N} strokeWidth={5} />
    <rect x={x - (n - 1) * 65 - 90} y={y + 34} width={(n - 1) * 130 + 180} height={14} rx={7} fill="#f0cf9d" opacity={0.8} />
  </g>
);

/* ---------- con dấu "đã gặp" (anti-HBc): xanh chàm, không đỏ ---------- */
/** dấu in trên thẻ (hình tròn hai vòng và vệt xoay); u 0..1: độ đậm khi đóng xuống */
export const DauIn = ({x, y, r = 56, u = 1, mau = MAU_D.dauLoi}: {x: number; y: number; r?: number; u?: number; mau?: string}) => {
  if (u <= 0.01) return null;
  const co = 1 + 0.45 * (1 - u) * (1 - u);
  return (
    <g transform={`translate(${x} ${y}) scale(${co})`} opacity={Math.min(1, u * 2) * 0.92}>
      <circle r={r} fill="none" stroke={mau} strokeWidth={7} />
      <circle r={r * 0.74} fill="none" stroke={mau} strokeWidth={3} />
      <path d={`M ${-r * 0.38} ${r * 0.02} L ${-r * 0.1} ${r * 0.3} L ${r * 0.42} ${-r * 0.3}`} fill="none" stroke={mau} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
/** con dấu cầm tay (khối tay cầm tròn và đế dấu) đặt tâm đế ở (x, y), lơ lửng cách mặt thẻ `cao` px */
export const ConDauTay = ({x, y, r = 56, cao = 0, op = 1}: {x: number; y: number; r?: number; cao?: number; op?: number}) => (
  <g transform={`translate(${x} ${y - cao})`} opacity={op}>
    <ellipse cx={0} cy={-6} rx={r} ry={r * 0.26} fill={MAU_D.dauLoiSang} stroke={N} strokeWidth={5} />
    <rect x={-r * 0.26} y={-r * 1.7} width={r * 0.52} height={r * 1.46} rx={r * 0.2} fill="#d9b27a" stroke={N} strokeWidth={5} />
    <ellipse cx={0} cy={-r * 1.74} rx={r * 0.42} ry={r * 0.3} fill="#e7c38f" stroke={N} strokeWidth={5} />
  </g>
);

/* ---------- phông: trời, nhà xa, cây (lớp thị sai) ---------- */
const MAU_NHA = ['#f3d3b0', '#cfe3d9', '#f2e1b3', '#dfd0e4', '#cfdff0'];
const mod = (i: number, n: number) => ((i % n) + n) % n;

const MauMay = ({t, doTroi}: {t: number; doTroi: number}) => {
  const x = (k: number) => ((k * 770 + t * 6) % 2800) - 300;
  return (
    <g opacity={0.8 * doTroi}>
      {[0, 1, 2, 3].map((k) => (
        <g key={k} transform={`translate(${x(k)} ${140 + 46 * (k % 3)})`}>
          <ellipse cx={0} cy={0} rx={150} ry={34} fill="#fff" />
          <ellipse cx={-70} cy={8} rx={86} ry={26} fill="#fff" />
          <ellipse cx={80} cy={10} rx={96} ry={26} fill="#fff" />
        </g>
      ))}
    </g>
  );
};

/** nhà xa (lớp xa) có mái hồng nhạt, cửa sổ sáng: gợi "nhà = tế bào gan" ở xa */
const NenXaD = ({vr, mai}: {vr: {x0: number; x1: number}; mai: boolean}) => {
  const i0 = Math.floor((vr.x0 - 200) / 240);
  const i1 = Math.ceil((vr.x1 + 200) / 240);
  const out = [];
  for (let i = i0; i <= i1; i++) {
    const h = 170 + mod(i * 97, 5) * 50;
    const w = 190 + mod(i * 53, 3) * 30;
    out.push(
      <g key={i} transform={`translate(${i * 240} 880)`}>
        <rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill={MAU_NHA[mod(i, 5)]} opacity={0.75} />
        {mai && <polygon points={`${-w / 2 - 8},${-h + 2} 0,${-h - 56} ${w / 2 + 8},${-h + 2}`} fill={MAU_GAN.maiNha} opacity={0.7} />}
        {[0, 1, 2].map((j) => (
          <rect key={j} x={-w / 2 + 22 + j * 50} y={-h + 36} width={26} height={34} rx={5} fill="#fff" opacity={0.55} />
        ))}
      </g>,
    );
  }
  return <g>{out}</g>;
};
const NenGiuaD = ({vr}: {vr: {x0: number; x1: number}}) => {
  const i0 = Math.floor((vr.x0 - 200) / 420);
  const i1 = Math.ceil((vr.x1 + 200) / 420);
  const out = [];
  for (let i = i0; i <= i1; i++) {
    const loai = mod(i, 3);
    out.push(
      <g key={i} transform={`translate(${i * 420 + (loai === 0 ? 40 : 0)} 840)`}>
        {loai === 0 ? (
          <g>
            <rect x={-8} y={-300} width={16} height={300} rx={5} fill="#b9a083" stroke={N} strokeWidth={4} />
            <rect x={-34} y={-318} width={68} height={26} rx={12} fill="#fff1c2" stroke={N} strokeWidth={4} />
          </g>
        ) : (
          <g>
            <rect x={-9} y={-120} width={18} height={120} rx={5} fill="#b98f62" stroke={N} strokeWidth={4} />
            <circle cx={0} cy={-190} r={80} fill={loai === 1 ? '#a9cf94' : '#bcd6a0'} stroke={N} strokeWidth={4.5} />
            <circle cx={-26} cy={-216} r={20} fill="#fff" opacity={0.3} />
          </g>
        )}
      </g>,
    );
  }
  return <g>{out}</g>;
};

/** Phông thế giới ban ngày: trời, mây, mặt trời, nhà xa, cây/đèn đường; `t` giây; cam = máy quay; mai = nhà xa có mái (Chương 6) */
export const PhongNen = ({t, cam, home, mai = false, nang = 0.55}: {t: number; cam: Cam; home: Pt; mai?: boolean; nang?: number}) => {
  const vrXa = viewRect(cam, THI_SAI.xa, home);
  const vrGiua = viewRect(cam, THI_SAI.giua, home);
  return (
    <g>
      <defs>
        <linearGradient id="d-troi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfeaf0" />
          <stop offset="0.7" stopColor="#f3f6e8" />
          <stop offset="1" stopColor="#fdf1d9" />
        </linearGradient>
        <radialGradient id="d-vi" cx="0.5" cy="0.5" r="0.78">
          <stop offset="0.6" stopColor="#8fc7c0" stopOpacity="0" />
          <stop offset="1" stopColor="#8fc7c0" stopOpacity="0.2" />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#d-troi)" />
      <Layer cam={cam} f={THI_SAI.troi} home={home}>
        <MauMay t={t} doTroi={1} />
        <circle cx={1500} cy={210} r={260} fill="url(#tg-warm)" opacity={nang} />
        <circle cx={1500} cy={210} r={64} fill="#fff1c4" />
      </Layer>
      <Layer cam={cam} f={THI_SAI.xa} home={home}>
        <NenXaD vr={vrXa} mai={mai} />
      </Layer>
      <Layer cam={cam} f={THI_SAI.giua} home={home}>
        <NenGiuaD vr={vrGiua} />
      </Layer>
    </g>
  );
};
export const VietNheoPhong = () => <rect width={1920} height={1080} fill="url(#d-vi)" />;

/** vỉa hè và lòng đường (lớp chính) trong khoảng nhìn thấy `vr` */
export const DuongPho = ({vr}: {vr: {x0: number; x1: number}}) => (
  <g>
    <rect x={vr.x0 - 40} y={Y_SAN} width={vr.x1 - vr.x0 + 80} height={64} fill="#f1e3c8" stroke={N} strokeWidth={5} />
    <rect x={vr.x0 - 40} y={Y_SAN + 64} width={vr.x1 - vr.x0 + 80} height={420} fill="#c8d3d2" />
    <line x1={vr.x0 - 40} y1={Y_SAN + 64} x2={vr.x1 + 40} y2={Y_SAN + 64} stroke={N} strokeWidth={5} />
    <line x1={vr.x0 - 40} y1={Y_SAN + 250} x2={vr.x1 + 40} y2={Y_SAN + 250} stroke="#fff" strokeWidth={9} strokeDasharray="60 50" opacity={0.85} />
  </g>
);

/** biển gỗ cắm đất: cột + bảng; `noiDung` đặt ở tâm bảng (toạ độ cục bộ: tâm bảng ở (0,0)), `ngang`, `cao` cỡ bảng; nảy lên tại `tu` */
export const BienGoD = ({x, y = Y_SAN, t, tu, ngang = 560, cao = 170, cotCao = 330, nen = '#fff0c8', children}: {x: number; y?: number; t: number; tu: number; ngang?: number; cao?: number; cotCao?: number; nen?: string; children?: ReactNode}) => {
  const k = Math.min(1.05, popScale(t - tu));
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>
      <ellipse cx={x} cy={y} rx={64} ry={12} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <rect x={x - 11} y={y - cotCao} width={22} height={cotCao} rx={5} fill={MAU_D.go} stroke={N} strokeWidth={5} />
      <rect x={x - ngang / 2} y={y - cotCao - cao} width={ngang} height={cao} rx={18} fill={nen} stroke={N} strokeWidth={5.5} />
      <g transform={`translate(${x} ${y - cotCao - cao / 2})`}>{children}</g>
    </g>
  );
};
