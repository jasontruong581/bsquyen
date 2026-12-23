/* Vật ẩn dụ của thế giới "máy bơm và đường ống" (V037): ống động mạch, máy bơm (tim), đồng hồ áp lực, cơ quan, đồ dùng.
   SVG, mọi chuyển động tính từ giây t. Quy ước: viền navy; KHÔNG vẽ mắt hay mặt lên đồ vật; ống luôn nối vào máy bơm, cơ quan hoặc mặt bích
   (không có đầu ống tròn trơ trọi); không vẽ hình dễ hiểu nhầm. Chữ trên hình lấy từ chu-*.ts (kiem-nguon.test.mjs quét số). */
import type {ReactNode} from 'react';
import {FONT} from '../../src/common/overlays';
import {clamp01, smooth, tron, type Pt} from '../../src/dai/the-gioi';

export const NAVY = '#123b63';
export const KEM = '#fbf1e1';
export const XANH = '#3d8b4f';
export const VANG = '#e6b422';
export const CAM_DAT = '#c0561b';
export const DO = '#c0392b';
export const MAU_THANH = '#c9736b';
export const MAU_LONG = '#ffe4dc';
export const MAU_TIM = '#d9605a';

/** Nhịp tim 0..1: bật lên nhanh rồi tắt dần (mỗi chu kỳ 60/bpm giây) */
export const nhip = (t: number, bpm = 72) => {
  const p = (((t * bpm) / 60) % 1 + 1) % 1;
  return p < 0.14 ? Math.sin((p / 0.14) * (Math.PI / 2)) : Math.exp(-(p - 0.14) * 5.5);
};

/** Hiện dần 0 → 1 kể từ `at` trong `d` giây */
export const hien = (t: number, at: number, d = 0.5) => smooth(clamp01((t - at) / d));
/** Mờ đi 1 → 0 kể từ `at` */
export const an = (t: number, at: number, d = 0.5) => 1 - smooth(clamp01((t - at) / d));
/** Nảy: 0 → hơi quá 1 → 1 */
export const nay = (t: number, at: number, d = 0.55) => {
  const u = clamp01((t - at) / d);
  if (u <= 0) return 0;
  return 1 + 0.14 * Math.sin(Math.PI * u) * (1 - u) * 2 - (1 - smooth(u));
};

/* ---------- hình học đường ống ---------- */
export const doDai = (pts: Pt[]) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p.x - pts[i].x, p.y - pts[i].y), 0);
/** Điểm và góc (độ) tại tỉ lệ u (0..1) dọc đường gấp khúc */
export const diemTrenOng = (pts: Pt[], u: number): Pt & {goc: number} => {
  const L = doDai(pts);
  let d = clamp01(u) * L;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const l = Math.hypot(b.x - a.x, b.y - a.y);
    if (d <= l || i === pts.length - 1) {
      const k = l ? d / l : 0;
      return {x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, goc: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI};
    }
    d -= l;
  }
  return {...pts[0], goc: 0};
};
const lineStr = (pts: Pt[]) => pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

/** Mặt bích (vòng đai) ngang ống tại điểm p, hướng goc (độ), bán kính ống r */
export const MatBich = ({p, goc, r, mau = '#6f8ba8'}: {p: Pt; goc: number; r: number; mau?: string}) => (
  <g transform={`translate(${p.x} ${p.y}) rotate(${goc})`}>
    <rect x={-9} y={-r - 20} width={18} height={2 * r + 40} rx={5} fill={mau} stroke={NAVY} strokeWidth={4} />
    <circle cx={0} cy={-r - 8} r={3.2} fill={KEM} />
    <circle cx={0} cy={r + 8} r={3.2} fill={KEM} />
  </g>
);

/**
 * Ống máu: đường gấp khúc có thành dày (dày thêm và ngả cam khi áp lực `ap` cao, ngả vàng xám và nứt khi cứng `cung`), lòng ống sáng và hồng cầu trôi.
 * r = nửa bề rộng lòng ống. bich: vẽ mặt bích ở đầu/cuối. Không đầu ống tròn: mút ống cắt phẳng (butt) và luôn có mặt bích hoặc nối vào vật.
 */
export const Ong = ({pts, r = 34, ap = 0, cung = 0, t, toc = 1, hat = 7, bich = [false, false], doDay = 0, ngung = false}: {pts: Pt[]; r?: number; ap?: number; cung?: number; t: number; toc?: number; hat?: number; bich?: [boolean, boolean]; /** thêm độ dày thành (px), 0..20 */ doDay?: number; /** dừng dòng chảy (hạt đứng) */ ngung?: boolean}) => {
  const thanh = 9 + 12 * ap + doDay;
  const mauThanh = tron(tron(MAU_THANH, CAM_DAT, ap), '#b8a272', cung);
  const nhipP = nhip(t) * ap * 0.06;
  const rr = r * (1 + nhipP);
  const L = doDai(pts);
  const s = lineStr(pts);
  const cell = Math.min(15, r * 0.4);
  return (
    <g>
      <polyline points={s} fill="none" stroke={NAVY} strokeWidth={2 * (rr + thanh) + 10} strokeLinejoin="round" strokeLinecap="butt" />
      <polyline points={s} fill="none" stroke={mauThanh} strokeWidth={2 * (rr + thanh)} strokeLinejoin="round" strokeLinecap="butt" />
      <polyline points={s} fill="none" stroke={MAU_LONG} strokeWidth={2 * rr} strokeLinejoin="round" strokeLinecap="butt" />
      <polyline points={s} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={Math.max(4, rr * 0.28)} strokeLinejoin="round" strokeLinecap="butt" transform={`translate(0 ${-rr * 0.45})`} />
      {cung > 0.4 &&
        Array.from({length: Math.max(2, Math.round(L / 230))}, (_, k) => {
          const q = diemTrenOng(pts, (k + 0.5) / Math.max(2, Math.round(L / 230)));
          return <path key={k} d={`M ${-6} ${-(rr + thanh) + 4} l 9 ${rr * 0.7} l -8 ${rr * 0.5}`} transform={`translate(${q.x} ${q.y}) rotate(${q.goc})`} fill="none" stroke={NAVY} strokeWidth={3.5} strokeLinecap="round" opacity={clamp01((cung - 0.4) * 2)} />;
        })}
      {Array.from({length: hat}, (_, i) => {
        const u = (((i / hat + (ngung ? 0 : t * 0.07 * toc * (1 + 0.8 * ap))) % 1) + 1) % 1;
        const q = diemTrenOng(pts, u);
        const dy = ((i * 37) % 5 - 2) * (rr * 0.18);
        const rad = (q.goc * Math.PI) / 180;
        const x = q.x - Math.sin(rad) * dy;
        const y = q.y + Math.cos(rad) * dy;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${q.goc})`}>
            <ellipse rx={cell} ry={cell * 0.82} fill={MAU_TIM} stroke="#a8403a" strokeWidth={2} />
            <ellipse rx={cell * 0.42} ry={cell * 0.3} fill="#f0928c" />
          </g>
        );
      })}
      {bich[0] && <MatBich p={pts[0]} goc={diemTrenOng(pts, 0).goc} r={rr + thanh} />}
      {bich[1] && <MatBich p={pts[pts.length - 1]} goc={diemTrenOng(pts, 1).goc} r={rr + thanh} />}
    </g>
  );
};

/** Giọt mồ hôi (hình giọt nước) */
export const Giot = ({x, y, s = 1, op = 1}: {x: number; y: number; s?: number; op?: number}) => (
  <path d="M 0 -16 C 10 -2 12 6 0 12 C -12 6 -10 -2 0 -16 Z" transform={`translate(${x} ${y}) scale(${s})`} fill="#9cc3e4" stroke={NAVY} strokeWidth={2.5} opacity={op} />
);

/**
 * Máy bơm = tim cách điệu (tâm ở giữa thân). Hai cổ ống nhô lên có mặt bích: vào (trái, tâm x -58) và ra (phải, tâm x +58), đỉnh mặt bích ở y -162 (nhân độ phóng s); cổ rộng 64 nên ống nối vào có r + thành ≈ 32.
 * gong 0..1: làm việc quá sức (rung, viền cơ dày cam, mồ hôi).
 */
export const BomTim = ({t, bpm = 72, s = 1, gong = 0, nhipTat = false}: {t: number; bpm?: number; s?: number; gong?: number; nhipTat?: boolean}) => {
  const n = nhipTat ? 0 : nhip(t, bpm);
  const k = 1 + (0.055 + 0.03 * gong) * n;
  const rung = gong * 2.2 * Math.sin(t * 38);
  const than = 'M 0 74 C -128 -4 -102 -104 -40 -92 C -16 -88 -4 -72 0 -58 C 4 -72 16 -88 40 -92 C 102 -104 128 -4 0 74 Z';
  return (
    <g transform={`translate(${rung} 0) scale(${s * k})`}>
      {/* cổ ống ra và vào, có mặt bích */}
      <rect x={-90} y={-150} width={64} height={86} fill={MAU_THANH} stroke={NAVY} strokeWidth={5} />
      <rect x={26} y={-150} width={64} height={86} fill={MAU_THANH} stroke={NAVY} strokeWidth={5} />
      <rect x={-98} y={-162} width={80} height={16} rx={5} fill="#6f8ba8" stroke={NAVY} strokeWidth={4} />
      <rect x={18} y={-162} width={80} height={16} rx={5} fill="#6f8ba8" stroke={NAVY} strokeWidth={4} />
      {gong > 0 && <path d={than} fill="none" stroke={tron('#f0a030', CAM_DAT, gong)} strokeWidth={10 + 14 * gong} strokeLinejoin="round" opacity={0.55 + 0.35 * gong} transform="scale(1.06)" />}
      <path d={than} fill={tron(MAU_TIM, '#c4493f', gong)} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -70 -48 C -78 -72 -56 -84 -38 -74" fill="none" stroke="#ffffff" strokeOpacity={0.5} strokeWidth={9} strokeLinecap="round" />
      <path d="M -6 -50 C -4 -10 14 24 40 44" fill="none" stroke="#a8403a" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      {gong > 0.3 && [-1, 1].map((d) => <Giot key={d} x={d * 112} y={-70 + ((t * 40 + (d > 0 ? 30 : 0)) % 70)} s={0.8} op={0.85 * clamp01((gong - 0.3) * 3)} />)}
    </g>
  );
};

/** Tim nhỏ làm biểu tượng cơ quan (không có cổ ống) */
export const TimNho = ({t, s = 1, mau = MAU_TIM, ton = 0}: {t: number; s?: number; mau?: string; ton?: number}) => {
  const k = 1 + 0.045 * nhip(t);
  return (
    <g transform={`scale(${s * k})`}>
      <path d="M 0 74 C -128 -4 -102 -104 -40 -92 C -16 -88 -4 -72 0 -58 C 4 -72 16 -88 40 -92 C 102 -104 128 -4 0 74 Z" fill={tron(mau, '#8f6a64', ton)} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -70 -48 C -78 -72 -56 -84 -38 -74" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={9} strokeLinecap="round" />
    </g>
  );
};

/* ---------- đồng hồ áp lực ---------- */
export type VungDo = {tu: number; den: number; mau: string};
/** Thang huyết áp tâm thu 80 → 200 (mmHg) quy về 0..1 */
export const veThang = (mmHg: number) => clamp01((mmHg - 80) / 120);
export const VUNG_HA: VungDo[] = [
  {tu: 0, den: veThang(120), mau: '#6fbf7f'},
  {tu: veThang(120), den: veThang(130), mau: '#cfd86a'},
  {tu: veThang(130), den: veThang(140), mau: '#f0b24a'},
  {tu: veThang(140), den: veThang(180), mau: '#e2803a'},
  {tu: veThang(180), den: 1, mau: '#c0392b'},
];
const GOC0 = -135;
const GOC1 = 135;
const goc = (v: number) => GOC0 + (GOC1 - GOC0) * clamp01(v);
const diemTron = (R: number, a: number): Pt => ({x: R * Math.sin((a * Math.PI) / 180), y: -R * Math.cos((a * Math.PI) / 180)});
const cungTron = (R: number, a0: number, a1: number) => {
  const p0 = diemTron(R, a0);
  const p1 = diemTron(R, a1);
  return `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} A ${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
};

/** Đồng hồ áp lực tròn, tâm ở (0,0), bán kính R. v = vị trí kim 0..1 (dùng veThang). nhan: chữ ở các mốc [{v, chu}] */
export const DongHo = ({R = 150, v, t, zones = VUNG_HA, nhan = [], rung = 0, sang = 0}: {R?: number; v: number; t: number; zones?: VungDo[]; nhan?: {v: number; chu: string}[]; rung?: number; sang?: number}) => {
  const a = goc(v) + rung * Math.sin(t * 31) * 1.4;
  return (
    <g>
      <circle r={R + 18} fill="#6f8ba8" stroke={NAVY} strokeWidth={6} />
      <circle r={R + 4} fill={KEM} stroke={NAVY} strokeWidth={3} />
      {sang > 0 && <circle r={R + 40} fill="none" stroke="#ffd54a" strokeWidth={14} opacity={0.5 * sang} />}
      {zones.map((z, i) => (
        <path key={i} d={cungTron(R * 0.78, goc(z.tu) + 0.5, goc(z.den) - 0.5)} fill="none" stroke={z.mau} strokeWidth={R * 0.2} />
      ))}
      {Array.from({length: 25}, (_, i) => {
        const p0 = diemTron(R * 0.9, goc(i / 24));
        const p1 = diemTron(R * (i % 4 === 0 ? 0.97 : 0.94), goc(i / 24));
        return <line key={i} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={NAVY} strokeWidth={i % 4 === 0 ? 4 : 2} />;
      })}
      {nhan.map((n, i) => {
        const p = diemTron(R * 0.55, goc(n.v));
        return (
          <text key={i} x={p.x} y={p.y + R * 0.07} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={R * 0.17} fill={NAVY}>
            {n.chu}
          </text>
        );
      })}
      <g transform={`rotate(${a})`}>
        <path d={`M -7 10 L 0 ${-R * 0.82} L 7 10 Z`} fill={DO} stroke={NAVY} strokeWidth={3} strokeLinejoin="round" />
      </g>
      <circle r={13} fill="#6f8ba8" stroke={NAVY} strokeWidth={4} />
    </g>
  );
};

/* ---------- cơ quan ---------- */
/** Não nhìn nghiêng (nét cách điệu): nếp cuộn + một động mạch nuôi não. soat: 'tac' (nút chặn) hoặc 'vo' (đứt, giọt rơi) hoặc không */
export const Nao = ({t, s = 1, ton = 0, su = null}: {t: number; s?: number; ton?: number; su?: 'tac' | 'vo' | null}) => (
  <g transform={`scale(${s})`}>
    <path d="M -150 20 C -190 -40 -150 -120 -70 -128 C -40 -165 40 -165 70 -128 C 150 -120 195 -40 150 20 C 160 70 110 100 70 92 C 40 120 -20 118 -40 92 C -100 104 -165 74 -150 20 Z" fill={tron('#f4b8b0', '#b9a8a0', ton)} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
    {['M -120 -20 C -100 -60 -60 -50 -50 -90', 'M -60 10 C -30 -20 10 -10 30 -50', 'M 20 -10 C 50 -40 90 -30 110 -70', 'M -90 50 C -60 20 -20 40 0 70', 'M 40 60 C 70 40 100 50 125 20', 'M 0 -120 C 10 -90 -10 -70 10 -40'].map((d, i) => (
      <path key={i} d={d} fill="none" stroke="#c98a82" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    ))}
    <path d="M -120 20 C -150 60 -60 100 -18 98" fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={8} strokeLinecap="round" />
    {/* động mạch */}
    <path d="M -10 150 C -10 110 -6 90 -4 60 C 0 30 30 20 62 8" fill="none" stroke={NAVY} strokeWidth={18} strokeLinecap="butt" strokeLinejoin="round" />
    <path d="M -10 150 C -10 110 -6 90 -4 60 C 0 30 30 20 62 8" fill="none" stroke={tron(MAU_THANH, CAM_DAT, ton)} strokeWidth={11} strokeLinecap="butt" strokeLinejoin="round" />
    {su === 'tac' && (
      <g transform="translate(-4 60)">
        <rect x={-19} y={-12} width={38} height={24} rx={6} fill="#d9c27a" stroke={NAVY} strokeWidth={4} transform={`rotate(${-18 + 2 * Math.sin(t * 4)})`} />
      </g>
    )}
    {su === 'vo' && (
      <g transform="translate(30 22)">
        <path d="M -12 -10 L 4 10 L -2 -4 L 14 14" fill="none" stroke={DO} strokeWidth={5} strokeLinecap="round" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={10 + i * 12} cy={14 + ((t * 30 + i * 17) % 34)} r={4.5} fill={MAU_TIM} stroke="#a8403a" strokeWidth={1.5} />
        ))}
      </g>
    )}
  </g>
);

/** Một quả thận (hạt đậu) cách điệu có lưới lọc; dùng hai quả đối xứng. ton 0..1: xỉn và đục */
export const Than = ({s = 1, ton = 0, lat = false, t}: {s?: number; ton?: number; lat?: boolean; t: number}) => (
  <g transform={`scale(${lat ? -s : s} ${s})`}>
    <path d="M 10 -130 C 90 -132 130 -70 112 10 C 98 80 40 128 -20 118 C -52 112 -44 70 -34 40 C -26 10 -52 -24 -40 -62 C -30 -100 -20 -128 10 -130 Z" fill={tron('#c97a6a', '#9a8a80', ton)} stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 20 -100 C 70 -100 98 -60 86 -10" fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={9} strokeLinecap="round" />
    {[0, 1, 2, 3, 4].map((i) => {
      const y = -70 + i * 34;
      return <path key={i} d={`M 36 ${y} q 20 -14 40 0 q 20 14 40 0`} fill="none" stroke="#e8b0a4" strokeWidth={4} strokeLinecap="round" opacity={0.85 - ton * 0.4} />;
    })}
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={60 + (i % 2) * 26} cy={-40 + i * 30 + 6 * Math.sin(t * 2 + i)} r={4} fill="#ffe4dc" opacity={0.9 - ton * 0.5} />
    ))}
  </g>
);

/** Mắt: nhãn cầu, mống mắt, đồng tử; ap 0..1 làm mạch máu đỏ ở lòng trắng hiện rõ hơn. Đây là cơ quan, không phải mặt của vật */
export const MatCoQuan = ({s = 1, ap = 0, t}: {s?: number; ap?: number; t: number}) => {
  const nhin = Math.sin(t * 0.6) * 5;
  return (
    <g transform={`scale(${s})`}>
      <path d="M -150 0 C -90 -88 90 -88 150 0 C 90 88 -90 88 -150 0 Z" fill="#ffffff" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
      <g opacity={0.25 + 0.6 * ap}>
        {['M -140 -4 C -110 -10 -96 4 -78 0', 'M -138 8 C -108 12 -92 22 -70 14', 'M 140 -4 C 112 -10 96 6 78 0', 'M 136 10 C 108 16 92 24 70 14'].map((d, i) => (
          <path key={i} d={d} fill="none" stroke="#d9605a" strokeWidth={3} strokeLinecap="round" />
        ))}
      </g>
      <circle cx={nhin} cy={0} r={52} fill="#6aa0c8" stroke={NAVY} strokeWidth={5} />
      <circle cx={nhin} cy={0} r={24} fill={NAVY} />
      <circle cx={nhin - 14} cy={-16} r={9} fill="#fff" opacity={0.85} />
      <path d="M -150 0 C -90 -88 90 -88 150 0" fill="none" stroke={NAVY} strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};

/* ---------- đồ vật ---------- */
export const LoMuoi = ({s = 1, nghieng = 0}: {s?: number; nghieng?: number}) => (
  <g transform={`scale(${s}) rotate(${nghieng})`}>
    <path d="M -42 -50 L 42 -50 L 56 90 Q 56 104 42 104 L -42 104 Q -56 104 -56 90 Z" fill="#eef6fb" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-48} y={-92} width={96} height={44} rx={10} fill="#a9b6c4" stroke={NAVY} strokeWidth={6} />
    {[-24, 0, 24].map((x) => (
      <circle key={x} cx={x} cy={-70} r={5} fill={NAVY} />
    ))}
    <path d="M -34 -10 L 34 -10 L 40 70 L -40 70 Z" fill="#ffffff" opacity={0.9} />
    <path d="M -34 40 L -22 52 L 0 38 L 20 54 L 38 42 L 40 70 L -40 70 Z" fill="#dfe8ef" />
  </g>
);

export const Ly = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -60 -90 L 60 -90 C 66 -20 40 20 0 24 C -40 20 -66 -20 -60 -90 Z" fill="#f6dfe3" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -56 -50 C -30 -40 30 -60 58 -50 C 54 -10 34 16 0 20 C -34 16 -54 -10 -56 -50 Z" fill="#b8475a" opacity={0.85} />
    <rect x={-6} y={22} width={12} height={72} fill="#eef6fb" stroke={NAVY} strokeWidth={5} />
    <path d="M -46 104 Q 0 86 46 104 Z" fill="#eef6fb" stroke={NAVY} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

/** Cân sức khoẻ nhìn từ trên: mặt cân vuông bo, ô số, hai ô để chân */
export const Can = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-100} y={-80} width={200} height={160} rx={26} fill="#dfe8ef" stroke={NAVY} strokeWidth={6} />
    <rect x={-46} y={-62} width={92} height={36} rx={8} fill="#fffaf2" stroke={NAVY} strokeWidth={4} />
    <path d="M -22 -44 h 44" stroke={XANH} strokeWidth={6} strokeLinecap="round" />
    <rect x={-78} y={-6} width={62} height={72} rx={14} fill="#c9d6e2" />
    <rect x={16} y={-6} width={62} height={72} rx={14} fill="#c9d6e2" />
  </g>
);

/** Đĩa ăn nhìn từ trên: rau xanh, trái cây, ngũ cốc/đậu, đạm */
export const DiaAn = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <circle r={130} fill="#fffaf2" stroke={NAVY} strokeWidth={6} />
    <circle r={104} fill="none" stroke="#e7d6b8" strokeWidth={3} />
    <path d="M 0 0 L 0 -98 A 98 98 0 0 1 84 49 Z" fill="#7cbf6a" stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 0 0 L 84 49 A 98 98 0 0 1 -84 49 Z" fill="#f2cf7a" stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 0 0 L -84 49 A 98 98 0 0 1 0 -98 Z" fill="#f0a35a" stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={-44} cy={-24} r={18} fill="#e2574c" stroke={NAVY} strokeWidth={3} />
    <circle cx={-18} cy={-52} r={14} fill="#f6c84a" stroke={NAVY} strokeWidth={3} />
    {[0, 1, 2, 3, 4].map((i) => (
      <circle key={i} cx={-30 + i * 18} cy={70 + (i % 2) * 8} r={7} fill="#fff2cf" stroke="#c9a85a" strokeWidth={2} />
    ))}
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={34 + i * 12} cy={-20 + i * 14} r={6} fill="#4f9a45" stroke={NAVY} strokeWidth={2} />
    ))}
  </g>
);

/** Đồng hồ đếm giờ tròn có cung phần đã trôi (p 0..1), chữ giữa là `chu` */
export const DongHoBam = ({R = 90, p, chu, mau = CAM_DAT}: {R?: number; p: number; chu?: string; mau?: string}) => {
  const k = clamp01(p);
  const goc1 = k * 359.9;
  const e = diemTron(R * 0.78, goc1);
  return (
    <g>
      <rect x={-14} y={-R - 28} width={28} height={16} rx={5} fill="#6f8ba8" stroke={NAVY} strokeWidth={4} />
      <circle r={R} fill={KEM} stroke={NAVY} strokeWidth={6} />
      <circle r={R * 0.78} fill="none" stroke="#e7d6b8" strokeWidth={R * 0.16} />
      {k > 0 && <path d={`M 0 ${-R * 0.78} A ${R * 0.78} ${R * 0.78} 0 ${goc1 > 180 ? 1 : 0} 1 ${e.x.toFixed(1)} ${e.y.toFixed(1)}`} fill="none" stroke={mau} strokeWidth={R * 0.16} />}
      {chu && (
        <text y={R * 0.1} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={R * 0.5} fill={NAVY}>
          {chu}
        </text>
      )}
    </g>
  );
};

/** Sổ ghi chép (nhật ký huyết áp): bìa, vòng gáy, vài dòng kẻ; `dong` dòng đã ghi (0..5) */
export const SoTay = ({s = 1, dong = 0}: {s?: number; dong?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-80} y={-100} width={160} height={200} rx={12} fill="#fffaf2" stroke={NAVY} strokeWidth={6} />
    <rect x={-80} y={-100} width={30} height={200} rx={12} fill="#6aa0c8" stroke={NAVY} strokeWidth={6} />
    {[-70, -30, 10, 50, 90].map((y) => (
      <circle key={y} cx={-80} cy={y} r={6} fill={KEM} stroke={NAVY} strokeWidth={3} />
    ))}
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} opacity={i < dong ? 1 : 0.35}>
        <path d={`M -34 ${-62 + i * 34} h 94`} stroke={i < dong ? NAVY : '#c9d6e2'} strokeWidth={i < dong ? 5 : 3} strokeLinecap="round" strokeDasharray={i < dong ? '30 8 20 8' : undefined} />
      </g>
    ))}
  </g>
);

/** Người không mặt (hạt đậu): đầu tròn + thân bo, dùng làm bác sĩ (áo trắng, ống nghe) hoặc người thường */
export const NguoiHat = ({s = 1, ao = '#8fb3d9', bacSi = false, toc = '#5b3a29'}: {s?: number; ao?: string; bacSi?: boolean; toc?: string}) => (
  <g transform={`scale(${s})`}>
    <path d="M -58 140 C -58 56 58 56 58 140 Z" fill={bacSi ? '#ffffff' : ao} stroke={NAVY} strokeWidth={5} />
    {bacSi && (
      <>
        <path d="M -20 70 L 0 140 L 20 70" fill="none" stroke={NAVY} strokeWidth={4} />
        <path d="M -24 74 C -34 110 -6 118 -2 100 C 2 118 30 110 24 74" fill="none" stroke="#3a5a78" strokeWidth={5} strokeLinecap="round" />
        <circle cx={-2} cy={104} r={9} fill="#9fb3c4" stroke={NAVY} strokeWidth={3} />
      </>
    )}
    <circle cx={0} cy={24} r={36} fill="#f2c9a0" stroke={NAVY} strokeWidth={5} />
    <path d="M -36 16 C -32 -16 32 -16 36 16 C 22 2 -22 2 -36 16 Z" fill={toc} stroke={NAVY} strokeWidth={3} />
  </g>
);

/** Toà nhà y tế: nền, cửa, dấu thập đỏ trên biển. */
export const ToaNhaYTe = ({s = 1, sang = 0}: {s?: number; sang?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-170} y={-120} width={340} height={240} rx={14} fill="#f4efe4" stroke={NAVY} strokeWidth={6} />
    <rect x={-190} y={-142} width={380} height={34} rx={10} fill="#6f8ba8" stroke={NAVY} strokeWidth={6} />
    <rect x={-40} y={20} width={80} height={100} rx={8} fill="#cfe3f2" stroke={NAVY} strokeWidth={5} />
    <path d="M 0 20 V 120" stroke={NAVY} strokeWidth={4} />
    {[-120, 90].map((x) => (
      <rect key={x} x={x} y={-30} width={50} height={56} rx={6} fill={sang > 0 ? '#ffe9a8' : '#cfe3f2'} stroke={NAVY} strokeWidth={5} />
    ))}
    <circle cx={0} cy={-62} r={34} fill="#ffffff" stroke={NAVY} strokeWidth={5} />
    <path d="M -8 -88 h 16 v 18 h 18 v 16 h -18 v 18 h -16 v -18 h -18 v -16 h 18 Z" fill={DO} />
  </g>
);

/** Biển gỗ trên cọc: chữ trong bảng (nhiều dòng), cọc cắm xuống mặt đất tại (0,0) */
export const BienChiDan = ({w = 360, h = 120, chu, co = 44, mau = '#fff6e4', mauChu = NAVY, cao = 150}: {w?: number; h?: number; chu: string[]; co?: number; mau?: string; mauChu?: string; cao?: number}) => (
  <g>
    <rect x={-9} y={-cao} width={18} height={cao} fill="#a67c52" stroke={NAVY} strokeWidth={4} />
    <rect x={-w / 2} y={-cao - h} width={w} height={h} rx={14} fill={mau} stroke={NAVY} strokeWidth={6} />
    {chu.map((c, i) => (
      <text key={i} x={0} y={-cao - h / 2 + (i - (chu.length - 1) / 2) * (co * 1.15) + co * 0.35} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={co} fill={mauChu}>
        {c}
      </text>
    ))}
  </g>
);

/** Lọ thuốc: thân, nắp, nhãn trắng; không chữ tên thuốc */
export const LoThuoc = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-46} y={-70} width={92} height={32} rx={8} fill="#e2803a" stroke={NAVY} strokeWidth={5} />
    <rect x={-52} y={-40} width={104} height={130} rx={16} fill="#f2c063" stroke={NAVY} strokeWidth={5} />
    <rect x={-40} y={-8} width={80} height={64} rx={6} fill="#fffaf2" stroke={NAVY} strokeWidth={3} />
    <path d="M -24 12 h 48 M -24 30 h 34" stroke="#9fb3c4" strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** Viên thuốc tròn có rãnh giữa */
export const VienThuoc = ({r = 16, mau = '#ffffff'}: {r?: number; mau?: string}) => (
  <g>
    <circle r={r} fill={mau} stroke={NAVY} strokeWidth={3.5} />
    <path d={`M ${-r * 0.7} 0 H ${r * 0.7}`} stroke={NAVY} strokeWidth={2.5} />
  </g>
);

/** Dấu cấm: vòng tròn đỏ gạch chéo đè lên con (hình bên trong) */
export const DauCam = ({r = 60, children, op = 1}: {r?: number; children?: ReactNode; op?: number}) => (
  <g opacity={op}>
    {children}
    <circle r={r} fill="none" stroke={DO} strokeWidth={r * 0.16} />
    <path d={`M ${-r * 0.7} ${-r * 0.7} L ${r * 0.7} ${r * 0.7}`} stroke={DO} strokeWidth={r * 0.16} strokeLinecap="round" />
  </g>
);

/** Dấu tích tròn xanh */
export const DauTich = ({r = 30}: {r?: number}) => (
  <g>
    <circle r={r} fill={XANH} stroke={NAVY} strokeWidth={3} />
    <path d={`M ${-r * 0.45} 0 L ${-r * 0.1} ${r * 0.38} L ${r * 0.5} ${-r * 0.35}`} fill="none" stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** Ngôi nhà nhỏ (một ô trong lưới thành phố): thân, mái, cửa sổ; sang 0..1 là cửa sổ sáng */
export const NhaNho = ({w = 100, mauMai = '#f08a4b', mauTuong = '#fff4dc', sang = 0, mau}: {w?: number; mauMai?: string; mauTuong?: string; sang?: number; mau?: string}) => {
  const h = w * 0.8;
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={mau ?? mauTuong} stroke={NAVY} strokeWidth={Math.max(3, w * 0.04)} />
      <path d={`M ${-w * 0.58} ${-h / 2} L 0 ${-h / 2 - w * 0.42} L ${w * 0.58} ${-h / 2} Z`} fill={mauMai} stroke={NAVY} strokeWidth={Math.max(3, w * 0.04)} strokeLinejoin="round" />
      <rect x={-w * 0.32} y={-h * 0.18} width={w * 0.26} height={w * 0.26} rx={3} fill={tron('#cfe3f2', '#ffd54a', sang)} stroke={NAVY} strokeWidth={Math.max(2, w * 0.03)} />
      <rect x={w * 0.08} y={h * 0.02} width={w * 0.24} height={h * 0.48} rx={3} fill="#a67c52" stroke={NAVY} strokeWidth={Math.max(2, w * 0.03)} />
    </g>
  );
};

/** Lịch tờ: đầu đỏ, lưới ô; khoanh tròn một ô khi khoanh 0..1 */
export const LichTo = ({s = 1, khoanh = 0}: {s?: number; khoanh?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-110} y={-100} width={220} height={200} rx={14} fill="#fffaf2" stroke={NAVY} strokeWidth={6} />
    <rect x={-110} y={-100} width={220} height={44} rx={14} fill="#e2574c" stroke={NAVY} strokeWidth={6} />
    {[-70, 70].map((x) => (
      <rect key={x} x={x - 6} y={-118} width={12} height={34} rx={5} fill="#6f8ba8" stroke={NAVY} strokeWidth={3} />
    ))}
    {Array.from({length: 20}, (_, i) => (
      <rect key={i} x={-92 + (i % 5) * 38} y={-40 + Math.floor(i / 5) * 34} width={26} height={22} rx={4} fill="#e7eef5" />
    ))}
    {khoanh > 0 && <circle cx={-16} cy={28} r={26} fill="none" stroke={DO} strokeWidth={6} strokeDasharray={`${khoanh * 165} 200`} transform="rotate(-90 -16 28)" />}
  </g>
);

/** Mặt trăng khuyết và chữ z: ngủ */
export const TrangNgu = ({s = 1, t}: {s?: number; t: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M 40 -80 A 80 80 0 1 0 80 40 A 62 62 0 0 1 40 -80 Z" fill="#f6dd8a" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
    {[0, 1, 2].map((i) => (
      <text key={i} x={70 + i * 34} y={-30 - i * 36 - ((t * 14 + i * 12) % 18)} fontFamily={FONT} fontWeight={900} fontSize={34 + i * 12} fill={NAVY} opacity={0.8 - i * 0.15}>
        z
      </text>
    ))}
  </g>
);

/** Đám mây căng thẳng có tia chớp */
export const MayCangThang = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -90 30 C -130 30 -130 -26 -86 -30 C -84 -82 -10 -96 20 -56 C 60 -90 120 -56 96 -6 C 130 0 130 40 90 40 Z" fill="#c9d6e2" stroke={NAVY} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 14 36 L -12 86 L 8 84 L -8 126 L 36 66 L 14 68 L 30 36 Z" fill="#ffd54a" stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

/** Đôi dép/giày đi bộ đơn giản: hai dấu chân bầu dục (đường đi bộ) */
export const DauChan = ({x, y, goc = 0, tr = false}: {x: number; y: number; goc?: number; tr?: boolean}) => (
  <g transform={`translate(${x} ${y}) rotate(${goc}) scale(${tr ? -1 : 1} 1)`}>
    <ellipse cx={0} cy={0} rx={14} ry={24} fill="#7aa6c8" stroke={NAVY} strokeWidth={3} />
    <ellipse cx={0} cy={-34} rx={10} ry={11} fill="#7aa6c8" stroke={NAVY} strokeWidth={3} />
  </g>
);
