/* Chương 5 "Chẩn đoán" (c5-1 … c5-7) của V022 bản đầy đủ: con phố buổi sáng với các "trạm xét nghiệm" ven đường, máy quay lia dọc phố nối các trạm, không cắt.
   c5-1: giá ống mẫu (ba ống) + dòng nguồn ADA. c5-2 / c5-3 / c5-4: ba trạm, mỗi trạm một đồng hồ đo ba vùng (xanh / vàng / đỏ), số ngưỡng ở vạch bắt đầu vùng đỏ.
   c5-5: hai ống mẫu sáng cảnh báo. c5-6: đồng hồ lớn, kim dừng ở vùng vàng "tiền tiểu đường", ngã rẽ: lối "thay đổi lối sống" sáng lên.
   c5-7: dọc đường tầm soát: biển "Từ 35 tuổi", lịch lặp lại ba năm, cân (thừa cân), thước dây (BMI từ 23 sớm hơn). Mốc ở ch-c-lab-may.ts. Phụ đề, thương hiệu, âm thanh do khung ghép vẽ. */
import {AbsoluteFill} from 'remotion';
import {HatBuiSang, inView, Layer, MAU_TG, Mat, smooth, THI_SAI, TheGioiDefs, TienCanh, tho, viewRect} from '../../src/dai/the-gioi';
import {clamp01} from '../../src/dai/the-gioi';
import {popScale} from '../../src/dai/flat-math';
import {FONT} from '../../src/common/overlays';
import {FPS} from '../../src/timeline';
import {khungBatDauChuong, nhanChuong, RuyBangChuong, type KheProps} from './day-du-chung';
import {CHU_C} from './chu-c';
import {
  CAM5_HOME,
  DH_LECH,
  T5,
  T_NGUON,
  X5,
  Y_SAN,
  camPho5,
  kimDoi,
  kimHba,
  kimLon,
  kimSau2,
  quetGio2,
  quetGio8,
} from './ch-c-lab-may';
import {LichTreo} from './ch-c-vat';

const N = MAU_TG.navy;
const XANH = '#7cc08a';
const VANG = '#ffc54d';
const DO = '#e8674f';
const KEM = '#fbf1e1';
const TEAL = '#5fb5aa';
const HOME = CAM5_HOME;

/* ---------- bảng hiệu nhỏ dùng chung ---------- */
const Chu = ({x, y, s, co = 44, mau = N, vien = true, anchor = 'middle'}: {x: number; y: number; s: string; co?: number; mau?: string; vien?: boolean; anchor?: 'start' | 'middle' | 'end'}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={FONT} fontWeight={800} fontSize={co} fill={mau} stroke={vien ? KEM : 'none'} strokeWidth={vien ? 9 : 0} strokeLinejoin="round" paintOrder="stroke">
    {s}
  </text>
);

/** nhãn nổi trong thế giới, nảy lên tại tu */
const NhanNoi = ({t, tu, den, x, y, s, co = 44, anchor = 'middle'}: {t: number; tu: number; den: number; x: number; y: number; s: string; co?: number; anchor?: 'start' | 'middle' | 'end'}) => {
  if (t < tu || t > den) return null;
  const a = smooth((t - tu) / 0.35) * (1 - smooth((t - (den - 0.35)) / 0.35));
  if (a <= 0.01) return null;
  const k = Math.min(1.04, popScale(t - tu));
  return (
    <g opacity={a} transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>
      <Chu x={x} y={y} s={s} co={co} anchor={anchor} />
    </g>
  );
};

/* ---------- đồng hồ ba vùng ---------- */
const goc = (k: number) => Math.PI * (1 - k);
const dm = (r: number, k: number) => ({x: r * Math.cos(goc(k)), y: -r * Math.sin(goc(k))});
const cung = (r: number, k0: number, k1: number) => {
  const a = dm(r, k0);
  const b = dm(r, k1);
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${r} ${r} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
};
type Moc = {k: number; text: string; tu: number};
/** đồng hồ ba vùng, tâm (0,0), vùng xanh 0..0,4, vàng 0,4..0,7, đỏ 0,7..1; kim ở vị trí kim (0..1); mốc = số ở vạch */
const DongHo = ({t, kim, r = 150, moc = [], mat = true, seed = 0, sang = 0}: {t: number; kim: number; r?: number; moc?: Moc[]; mat?: boolean; seed?: number; sang?: number}) => {
  const tip = dm(r * 0.8, kim);
  const tail = dm(-r * 0.12, kim);
  const w = r * 0.19;
  return (
    <g>
      <rect x={-r - w} y={-r - w * 0.7} width={2 * (r + w)} height={r + w * 0.7 + r * 0.55} rx={r * 0.26} fill="#fffaf0" stroke={N} strokeWidth={6} />
      <rect x={-r - w + 10} y={-r - w * 0.7 + 10} width={2 * (r + w) - 20} height={26} rx={13} fill="#ffffff" opacity={0.7} />
      {sang > 0 && <circle cx={0} cy={-r * 0.4} r={r * 1.5} fill="url(#tg-gold)" opacity={0.7 * sang} />}
      <path d={cung(r, 0, 0.4)} fill="none" stroke={XANH} strokeWidth={r * 0.2} strokeLinecap="butt" />
      <path d={cung(r, 0.4, 0.7)} fill="none" stroke={VANG} strokeWidth={r * 0.2} />
      <path d={cung(r, 0.7, 1)} fill="none" stroke={DO} strokeWidth={r * 0.2} />
      <path d={cung(r * 1.1, 0, 1)} fill="none" stroke={N} strokeWidth={4} opacity={0.35} />
      {[0, 0.4, 0.7, 1].map((k) => {
        const a = dm(r * 0.88, k);
        const b = dm(r * 1.14, k);
        return <line key={k} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={N} strokeWidth={5} strokeLinecap="round" />;
      })}
      {moc.map((m) => {
        const k = Math.min(1.04, popScale(t - m.tu));
        if (k <= 0.01) return null;
        const p = dm(r * 1.4, m.k);
        return (
          <g key={m.text} transform={`translate(${p.x} ${p.y}) scale(${k})`}>
            <Chu x={0} y={14} s={m.text} co={Math.round(r * 0.34)} />
          </g>
        );
      })}
      {/* kim */}
      <line x1={tail.x} y1={tail.y} x2={tip.x} y2={tip.y} stroke={N} strokeWidth={r * 0.06} strokeLinecap="round" />
      <circle cx={0} cy={0} r={r * 0.1} fill={N} />
      <circle cx={0} cy={0} r={r * 0.045} fill="#fffaf0" />
      {mat && <Mat x={0} y={r * 0.33} gap={r * 0.28} r={r * 0.062} t={t} seed={seed} />}
    </g>
  );
};

/* ---------- ống mẫu và giá ---------- */
const OngMau = ({x, y, s = 1, sang = 0, t = 0, mau = '#f4b25a', muc = 0.62, nhan}: {x: number; y: number; s?: number; sang?: number; t?: number; mau?: string; muc?: number; nhan?: string}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {sang > 0 && <circle cx={0} cy={-70} r={120} fill="url(#tg-gold)" opacity={0.85 * sang * (0.85 + 0.15 * Math.sin(t * 6))} />}
    <path d="M -24 -130 V 62 A 24 24 0 0 0 24 62 V -130 Z" fill="#f4fbfd" stroke={N} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M -19 ${62 - 190 * muc} H 19 V 62 A 19 19 0 0 1 -19 62 Z`} fill={mau} />
    <rect x={-30} y={-152} width={60} height={30} rx={9} fill="#3f78a8" stroke={N} strokeWidth={5} />
    <rect x={-14} y={-112} width={7} height={140} rx={3.5} fill="#fff" opacity={0.65} />
    {nhan && (
      <g>
        <rect x={-22} y={-60} width={44} height={100} rx={6} fill={KEM} stroke={N} strokeWidth={3} />
      </g>
    )}
  </g>
);
const CanhBao = ({x, y, s, a}: {x: number; y: number; s: number; a: number}) =>
  a <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * (0.6 + 0.4 * a)})`} opacity={a}>
      <path d="M 0 -44 L 44 34 H -44 Z" fill={VANG} stroke={N} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-5} y={-18} width={10} height={32} rx={5} fill={N} />
      <circle cx={0} cy={24} r={6} fill={N} />
    </g>
  );
const GiaOng = ({x, y, n, sang, t}: {x: number; y: number; n: number; sang: number[]; t: number}) => (
  <g>
    {Array.from({length: n}, (_, i) => (
      <OngMau key={i} x={x - ((n - 1) * 130) / 2 + i * 130} y={y - 40 + 6 * Math.sin(t * 1.6 + i)} s={1.08} sang={sang[i] ?? 0} t={t + i} />
    ))}
    <rect x={x - ((n - 1) * 65) - 90} y={y + 34} width={(n - 1) * 130 + 180} height={42} rx={14} fill="#d9a56a" stroke={N} strokeWidth={5.5} />
    <rect x={x - ((n - 1) * 65) - 90} y={y + 34} width={(n - 1) * 130 + 180} height={14} rx={7} fill="#f0cf9d" opacity={0.8} />
  </g>
);

/* ---------- đồng hồ giờ (quét 0..1 của vòng 12 giờ: góc = gio * 30 độ) ---------- */
const DongHoGio = ({x, y, r = 86, gio, quet}: {x: number; y: number; r?: number; gio: number; quet: number}) => {
  const a = quet * gio * 30; // độ, từ 12 giờ theo chiều kim đồng hồ
  const p = (ang: number, rr: number) => ({x: rr * Math.sin((ang * Math.PI) / 180), y: -rr * Math.cos((ang * Math.PI) / 180)});
  const e = p(a, r * 0.84);
  const big = a > 180 ? 1 : 0;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#fffaf0" stroke={N} strokeWidth={6} />
      {a > 0.5 && <path d={`M 0 0 L 0 ${-r * 0.84} A ${r * 0.84} ${r * 0.84} 0 ${big} 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)} Z`} fill={VANG} opacity={0.75} />}
      {Array.from({length: 12}, (_, i) => {
        const u = p(i * 30, r * 0.9);
        const v = p(i * 30, r * 0.78);
        return <line key={i} x1={u.x} y1={u.y} x2={v.x} y2={v.y} stroke={N} strokeWidth={i % 3 === 0 ? 5 : 3} strokeLinecap="round" />;
      })}
      <line x1={0} y1={0} x2={e.x} y2={e.y} stroke={N} strokeWidth={6} strokeLinecap="round" />
      <circle r={8} fill={N} />
    </g>
  );
};

/* ---------- đĩa trống, ly glucose ---------- */
const DiaTrong = ({x, y}: {x: number; y: number}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={0} rx={88} ry={20} fill="#f4f1ea" stroke={N} strokeWidth={5} />
    <ellipse cx={0} cy={-3} rx={58} ry={11} fill="#ffffff" stroke="#c9c2b2" strokeWidth={3} />
    <path d="M -128 -16 v -38 M -140 -16 v -38 M -116 -16 v -38 M -128 -16 v 36" stroke={N} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.5} />
    <path d="M 128 -10 q 18 -26 0 -46 q -18 20 0 46 Z" fill="#fff" stroke={N} strokeWidth={4} opacity={0.5} />
  </g>
);
const LyGlucose = ({x, y, t, tu}: {x: number; y: number; t: number; tu: number}) => {
  const rot = Math.min(1, smooth((t - tu) / 1.2));
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M -62 -150 H 62 L 50 0 H -50 Z" fill="#fff" fillOpacity={0.55} stroke={N} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M ${-58 + 8 * (1 - rot)} ${-120 + 60 * (1 - rot)} H ${58 - 8 * (1 - rot)} L 47 -6 H -47 Z`} fill="#ffc973" />
      {[0, 1, 2, 3, 4].map((i) => {
        const yy = -112 + ((t * 26 + i * 33) % 100);
        const xx = -30 + i * 15 + 6 * Math.sin(t * 1.7 + i);
        return <polygon key={i} points="0,-14 12,-7 12,7 0,14 -12,7 -12,-7" transform={`translate(${xx} ${yy}) scale(0.9)`} fill={MAU_TG.glucose} stroke={MAU_TG.glucoseVien} strokeWidth={3} opacity={0.9} />;
      })}
      <rect x={-52} y={-146} width={12} height={130} rx={6} fill="#fff" opacity={0.55} />
    </g>
  );
};

/* ---------- trạm xét nghiệm ---------- */
const Tram = ({x, ten, ngang = 780}: {x: number; ten: string; ngang?: number}) => {
  const w = ngang / 2;
  const soSoc = 10;
  const bw = (2 * (w + 36)) / soSoc;
  return (
    <g>
      <rect x={x - w} y={310} width={2 * w} height={Y_SAN - 310} fill="#e6f3ef" stroke={N} strokeWidth={5} />
      <rect x={x - w + 20} y={420} width={2 * w - 40} height={280} rx={12} fill="#f6fbf8" stroke="#bcd9d0" strokeWidth={4} />
      {/* mái che sọc */}
      {Array.from({length: soSoc}, (_, i) => (
        <path key={i} d={`M ${x - w - 36 + i * bw} 330 L ${x - w - 20 + i * bw} 252 H ${x - w - 20 + (i + 1) * bw} L ${x - w - 36 + (i + 1) * bw} 330 Z`} fill={i % 2 ? KEM : TEAL} stroke={N} strokeWidth={4} strokeLinejoin="round" />
      ))}
      <path d={`M ${x - w - 36} 330 H ${x + w + 36}`} stroke={N} strokeWidth={5} />
      {Array.from({length: soSoc}, (_, i) => (
        <path key={`d${i}`} d={`M ${x - w - 36 + i * bw} 330 q ${bw / 2} 36 ${bw} 0`} fill={i % 2 ? KEM : TEAL} stroke={N} strokeWidth={4} />
      ))}
      {/* bảng tên trạm */}
      <rect x={x - 300} y={372} width={600} height={70} rx={18} fill="#fff6dc" stroke={N} strokeWidth={5.5} />
      <text x={x} y={422} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={N}>
        {ten}
      </text>
      {/* quầy */}
      <rect x={x - w - 12} y={700} width={2 * w + 24} height={22} rx={8} fill="#e7c38f" stroke={N} strokeWidth={5.5} />
      <rect x={x - w} y={722} width={2 * w} height={Y_SAN - 722} fill="#d9a56a" stroke={N} strokeWidth={5} />
      <rect x={x - w + 14} y={736} width={2 * w - 28} height={14} rx={7} fill="#f0cf9d" opacity={0.7} />
    </g>
  );
};

/** đồng hồ đặt trên quầy của trạm (tâm kim ở y=620) */
const DongHoTram = ({x, t, kim, moc, tu, seed}: {x: number; t: number; kim: number; moc: Moc[]; tu: number; seed: number}) => {
  const k = Math.min(1.03, popScale(t - tu + 0.4));
  return (
    <g transform={`translate(${x} 668) scale(${0.62 + 0.38 * Math.min(1, k)})`}>
      <DongHo t={t} kim={kim} r={118} moc={moc} seed={seed} />
    </g>
  );
};

/* ---------- ngã rẽ: lối sáng "thay đổi lối sống", lối kia mờ dần ---------- */
const NgaRe = ({t, x}: {t: number; x: number}) => {
  const vao = Math.min(1.04, popScale(t - T5.day));
  if (vao <= 0.01) return null;
  const sang = smooth((t - T5.thay) / 0.9);
  const mo = smooth((t - T5.cham) / 1.2);
  const lap = 1 + 0.03 * Math.sin(t * 4);
  return (
    <g transform={`translate(${x} ${Y_SAN}) scale(${vao}) translate(${-x} ${-Y_SAN})`}>
      {/* hai nhánh đường */}
      <path d={`M ${x} ${Y_SAN + 4} C ${x + 300} ${Y_SAN + 4} ${x + 380} ${Y_SAN - 70} ${x + 900} ${Y_SAN - 70}`} fill="none" stroke={tronMau('#c9d8b6', '#7cc08a', sang)} strokeWidth={46} strokeLinecap="round" />
      <path d={`M ${x} ${Y_SAN + 4} C ${x + 300} ${Y_SAN + 4} ${x + 380} ${Y_SAN + 96} ${x + 900} ${Y_SAN + 96}`} fill="none" stroke="#bcb5a8" strokeWidth={46} strokeLinecap="round" opacity={1 - 0.6 * mo} />
      <path d={`M ${x + 40} ${Y_SAN + 4} C ${x + 300} ${Y_SAN + 4} ${x + 380} ${Y_SAN - 70} ${x + 900} ${Y_SAN - 70}`} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="26 22" opacity={0.7 * sang} />
      {/* cột biển */}
      <rect x={x - 12} y={Y_SAN - 400} width={24} height={400} rx={6} fill="#c99a63" stroke={N} strokeWidth={5} />
      {/* biển lối sáng (lên) */}
      <g transform={`translate(${x + 20} ${Y_SAN - 372}) scale(${lap})`}>
        {sang > 0 && <ellipse cx={170} cy={36} rx={250} ry={120} fill="url(#tg-gold)" opacity={0.85 * sang} />}
        <polygon points="0,0 360,0 410,42 360,84 0,84" fill={tronMau('#e9e2d2', '#fff0b8', sang)} stroke={N} strokeWidth={5.5} strokeLinejoin="round" />
        <text x={180} y={58} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill={N}>
          {CHU_C.thayDoiLoiSong}
        </text>
      </g>
      {/* biển lối kia (xuống), mờ đi */}
      <g transform={`translate(${x + 20} ${Y_SAN - 250})`} opacity={1 - 0.55 * mo}>
        <polygon points="0,0 300,0 350,42 300,84 0,84" fill="#e4dccb" stroke={N} strokeWidth={5.5} strokeLinejoin="round" />
        <text x={150} y={58} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill={N}>
          {CHU_C.tieuDuong}
        </text>
      </g>
    </g>
  );
};
const tronMau = (a: string, b: string, p: number) => {
  const k = clamp01(p);
  const ch = (s: string, i: number) => parseInt(s.slice(1 + 2 * i, 3 + 2 * i), 16);
  return `#${[0, 1, 2].map((i) => Math.round(ch(a, i) + (ch(b, i) - ch(a, i)) * k).toString(16).padStart(2, '0')).join('')}`;
};

/* ---------- biển và vật của c5-7 ---------- */
const BienDong = ({t, tu, x, dong1, dong2, mauNen = '#fff0c8', y = Y_SAN, tay = 0}: {t: number; tu: number; x: number; dong1: string; dong2?: string; mauNen?: string; y?: number; tay?: number}) => {
  const k = Math.min(1.05, popScale(t - tu));
  if (k <= 0.01) return null;
  const h = dong2 ? 150 : 100;
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>
      <ellipse cx={x} cy={y} rx={64} ry={12} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <rect x={x - 11} y={y - 330 + tay} width={22} height={330 - tay} rx={5} fill="#c99a63" stroke={N} strokeWidth={5} />
      <rect x={x - 250} y={y - 330 - h + tay} width={500} height={h} rx={18} fill={mauNen} stroke={N} strokeWidth={5.5} />
      <text x={x} y={y - 330 - h + tay + (dong2 ? 66 : 66)} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill={N}>
        {dong1}
      </text>
      {dong2 && (
        <text x={x} y={y - 330 - h + tay + 124} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={MAU_TG.camDat}>
          {dong2}
        </text>
      )}
    </g>
  );
};
/** cân sức khoẻ (đứng trên đường): ba vòng quanh số? không có số, chỉ mặt đo */
const Can = ({x, y, t, tu}: {x: number; y: number; t: number; tu: number}) => {
  const k = Math.min(1.04, popScale(t - tu));
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <ellipse cx={0} cy={4} rx={150} ry={14} fill="#000" opacity={0.08} />
      <rect x={-130} y={-60} width={260} height={64} rx={20} fill="#dfe8ee" stroke={N} strokeWidth={5.5} />
      <rect x={-112} y={-52} width={224} height={14} rx={7} fill="#fff" opacity={0.8} />
      <g transform="translate(0 -60)">
        <path d="M -50 0 A 50 50 0 0 1 50 0 Z" fill="#fffaf0" stroke={N} strokeWidth={5} />
        <line x1={0} y1={0} x2={30 * Math.cos(Math.PI * (0.78 + 0.03 * Math.sin(t * 2)))} y2={-30 * Math.abs(Math.sin(Math.PI * (0.78 + 0.03 * Math.sin(t * 2))))} stroke={N} strokeWidth={5} strokeLinecap="round" />
      </g>
    </g>
  );
};
/** thước dây cuộn (BMI) */
const ThuocDay = ({x, y, t, tu}: {x: number; y: number; t: number; tu: number}) => {
  const k = Math.min(1.04, popScale(t - tu));
  if (k <= 0.01) return null;
  const dai = 40 + 120 * smooth((t - tu) / 1.5);
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <ellipse cx={0} cy={4} rx={120} ry={12} fill="#000" opacity={0.08} />
      <circle cx={0} cy={-56} r={54} fill="#ffc54d" stroke={N} strokeWidth={5.5} />
      <circle cx={0} cy={-56} r={22} fill="#fffaf0" stroke={N} strokeWidth={4.5} />
      <rect x={52} y={-30} width={dai} height={26} rx={4} fill="#fff6dc" stroke={N} strokeWidth={4.5} />
      {Array.from({length: 8}, (_, i) => (i * 18 < dai - 10 ? <line key={i} x1={66 + i * 18} y1={-30} x2={66 + i * 18} y2={-17 - (i % 2) * 6} stroke={N} strokeWidth={3} /> : null))}
      <Mat x={0} y={-56} gap={26} r={5} t={t} seed={4} />
    </g>
  );
};
/** mũi tên vòng lặp quanh lịch (lặp lại mỗi ba năm) */
const VongLap = ({x, y, t, tu}: {x: number; y: number; t: number; tu: number}) => {
  const a = smooth((t - tu) / 0.9);
  if (a <= 0.01) return null;
  const rot = (t - tu) * 70;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={a}>
      <path d="M -78 0 A 78 78 0 1 1 0 -78" fill="none" stroke={MAU_TG.camDat} strokeWidth={11} strokeLinecap="round" />
      <path d="M -6 -98 L 20 -78 L -8 -58" fill="none" stroke={MAU_TG.camDat} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/* ---------- phông: phố buổi sáng ---------- */
const MauNha = ['#f3d3b0', '#cfe3d9', '#f2e1b3', '#dfd0e4', '#cfdff0'];
const NenXaLab = ({vr}: {vr: {x0: number; x1: number}}) => {
  const i0 = Math.floor((vr.x0 - 200) / 240);
  const i1 = Math.ceil((vr.x1 + 200) / 240);
  const out = [];
  for (let i = i0; i <= i1; i++) {
    const h = 180 + ((((i * 97) % 5) + 5) % 5) * 52; // i âm: % trả số âm, nên cộng 5 rồi % lần nữa (tránh chiều cao âm)
    const w = 190 + ((((i * 53) % 3) + 3) % 3) * 30;
    out.push(
      <g key={i} transform={`translate(${i * 240} 880)`}>
        <rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill={MauNha[((i % 5) + 5) % 5]} opacity={0.75} />
        {[0, 1, 2].map((j) => (
          <rect key={j} x={-w / 2 + 22 + j * 50} y={-h + 36} width={26} height={34} rx={5} fill="#fff" opacity={0.55} />
        ))}
      </g>,
    );
  }
  return <g>{out}</g>;
};
const NenGiuaLab = ({vr}: {vr: {x0: number; x1: number}}) => {
  const i0 = Math.floor((vr.x0 - 200) / 420);
  const i1 = Math.ceil((vr.x1 + 200) / 420);
  const out = [];
  for (let i = i0; i <= i1; i++) {
    const loai = ((i % 3) + 3) % 3;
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

const MauMay = ({t}: {t: number}) => {
  const x = (k: number) => ((k * 770 + t * 6) % 2800) - 300;
  return (
    <g opacity={0.8}>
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

/* ---------- toàn cảnh ---------- */
const PhoLab = ({t}: {t: number}) => {
  const cam = camPho5(t);
  const vr = viewRect(cam, 1, HOME);
  const ok = (x0: number, x1: number, m = 200) => inView({x0, y0: 0, x1, y1: 1080}, cam, 1, HOME, m);
  const vrXa = viewRect(cam, THI_SAI.xa, HOME);
  const vrGiua = viewRect(cam, THI_SAI.giua, HOME);
  const sangRack = [smooth((t - T5.ba) / 0.4), smooth((t - T5.ba - 0.3) / 0.4), smooth((t - T5.ba - 0.6) / 0.4)].map((v, i) => v * (1 - smooth((t - T5.c52 - 0.3 - 0.1 * i) / 0.8)));
  const ong2 = [smooth((t - T5.hai) / 0.4), smooth((t - T5.batThuong) / 0.4)];
  const lonA = ong2.map((a, i) => a * (1 - smooth((t - T5.c56 - 0.3) / 0.6)) * (i < 2 ? 1 : 0));
  const xDh = (xTram: number) => xTram + DH_LECH;
  return (
    <g>
      <defs>
        <linearGradient id="c5-troi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfeaf0" />
          <stop offset="0.7" stopColor="#f3f6e8" />
          <stop offset="1" stopColor="#fdf1d9" />
        </linearGradient>
        <radialGradient id="c5-vi" cx="0.5" cy="0.5" r="0.78">
          <stop offset="0.6" stopColor="#8fc7c0" stopOpacity="0" />
          <stop offset="1" stopColor="#8fc7c0" stopOpacity="0.22" />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#c5-troi)" />
      <Layer cam={cam} f={THI_SAI.troi} home={HOME}>
        <MauMay t={t} />
        <circle cx={1500} cy={210} r={260} fill="url(#tg-warm)" opacity={0.55} />
        <circle cx={1500} cy={210} r={64} fill="#fff1c4" />
      </Layer>
      <Layer cam={cam} f={THI_SAI.xa} home={HOME}>
        <NenXaLab vr={vrXa} />
      </Layer>
      <Layer cam={cam} f={THI_SAI.giua} home={HOME}>
        <NenGiuaLab vr={vrGiua} />
      </Layer>
      <Layer cam={cam} f={THI_SAI.chinh} home={HOME}>
        {/* vỉa hè + lòng đường */}
        <rect x={vr.x0 - 40} y={Y_SAN} width={vr.x1 - vr.x0 + 80} height={64} fill="#f1e3c8" stroke={N} strokeWidth={5} />
        <rect x={vr.x0 - 40} y={Y_SAN + 64} width={vr.x1 - vr.x0 + 80} height={420} fill="#c8d3d2" />
        <line x1={vr.x0 - 40} y1={Y_SAN + 64} x2={vr.x1 + 40} y2={Y_SAN + 64} stroke={N} strokeWidth={5} />
        <line x1={vr.x0 - 40} y1={Y_SAN + 250} x2={vr.x1 + 40} y2={Y_SAN + 250} stroke="#fff" strokeWidth={9} strokeDasharray="60 50" opacity={0.85} />
        {/* c5-1: giá ba ống mẫu */}
        {ok(X5.rack - 300, X5.rack + 300) && (
          <g>
            <GiaOng x={X5.rack} y={Y_SAN - 72} n={3} sang={sangRack} t={t} />
          </g>
        )}
        {/* ba trạm */}
        {ok(X5.tram1 - 460, X5.tram1 + 460) && (
          <g>
            <Tram x={X5.tram1} ten={CHU_C.duongHuyetLucDoi} />
            <DiaTrong x={X5.tram1 - 250} y={694} />
            <DongHoGio x={X5.tram1 - 60} y={622} gio={8} quet={quetGio8(t)} />
            <DongHoTram x={xDh(X5.tram1)} t={t} kim={kimDoi(t)} tu={T5.doi} seed={1} moc={[{k: 0.7, text: CHU_C.so126, tu: T5.so126}]} />
            <NhanNoi t={t} tu={T5.gio8 - 0.1} den={T5.so126 + 0.6} x={X5.tram1 - 215} y={500} s={CHU_C.itNhat8Gio} co={36} />
          </g>
        )}
        {ok(X5.tram2 - 460, X5.tram2 + 460) && (
          <g>
            <Tram x={X5.tram2} ten={CHU_C.hbA1c} />
            <OngMau x={X5.tram2 - 220} y={688} s={1.05} t={t} mau="#ee9d6a" muc={0.66} nhan="h" />
            <OngMau x={X5.tram2 - 100} y={692} s={0.95} t={t + 1} mau="#ee9d6a" muc={0.5} />
            <DongHoTram x={xDh(X5.tram2)} t={t} kim={kimHba(t)} tu={T5.hba1c} seed={2} moc={[{k: 0.7, text: CHU_C.so65, tu: T5.so65}]} />
          </g>
        )}
        {ok(X5.tram3 - 460, X5.tram3 + 460) && (
          <g>
            <Tram x={X5.tram3} ten={CHU_C.duongHuyetSau2Gio} />
            <LyGlucose x={X5.tram3 - 270} y={694} t={t} tu={T5.g75} />
            <DongHoGio x={X5.tram3 - 90} y={622} gio={2} quet={quetGio2(t)} />
            <DongHoTram x={xDh(X5.tram3)} t={t} kim={kimSau2(t)} tu={T5.sau2} seed={3} moc={[{k: 0.7, text: CHU_C.so200, tu: T5.so200}]} />
            <NhanNoi t={t} tu={T5.g75 - 0.15} den={T5.so200 + 1.2} x={X5.tram3 - 225} y={500} s={CHU_C.uong75Gam} co={36} />
          </g>
        )}
        {/* c5-5: hai ống mẫu sáng cảnh báo trên giá */}
        {ok(X5.bang - 400, X5.bang + 400) && (
          <g>
            <GiaOng x={X5.bang} y={Y_SAN - 72} n={3} sang={[lonA[0], lonA[1], 0]} t={t} />
            <CanhBao x={X5.bang - 130} y={Y_SAN - 310} s={0.8} a={ong2[0]} />
            <CanhBao x={X5.bang} y={Y_SAN - 310} s={0.8} a={ong2[1]} />
            <NhanNoi t={t} tu={T5.hai - 0.2} den={T5.c56 - 0.1} x={X5.bang} y={Y_SAN - 400} s={CHU_C.haiKetQuaBatThuong} co={48} />
          </g>
        )}
        {/* c5-6: đồng hồ lớn */}
        {ok(X5.dongHo - 460, X5.dongHo + 460) && (
          <g>
            <rect x={X5.dongHo - 22} y={Y_SAN - 70} width={44} height={70} rx={8} fill="#c99a63" stroke={N} strokeWidth={5.5} />
            <ellipse cx={X5.dongHo} cy={Y_SAN} rx={110} ry={16} fill="#d9b27a" stroke={N} strokeWidth={5} />
            <g transform={`translate(${X5.dongHo} ${Y_SAN - 200})`}>
              <DongHo
                t={t}
                r={270}
                kim={kimLon(t)}
                seed={7}
                sang={smooth((t - T5.tien) / 0.8)}
                moc={[
                  {k: 0.4, text: CHU_C.so57, tu: T5.so57},
                  {k: 0.64, text: CHU_C.so64, tu: T5.so64},
                ]}
              />
              <rect x={-110} y={146} width={220} height={58} rx={16} fill="#fff6dc" stroke={N} strokeWidth={5} /><text x={0} y={188} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={42} fill={N}>{CHU_C.hbA1c}</text>
            </g>
            <NhanNoi t={t} tu={T5.tien - 0.1} den={T5.day + 1.2} x={X5.dongHo + 350} y={Y_SAN - 420} s={CHU_C.tienTieuDuong} co={54} anchor="start" />
          </g>
        )}
        {ok(X5.nga - 300, X5.nga + 1000) && <NgaRe t={t} x={X5.nga} />}
        {/* c5-7: tầm soát */}
        {ok(X5.bien35 - 300, X5.bien35 + 300) && <BienDong t={t} tu={T5.tuoi35 - 0.1} x={X5.bien35} dong1={CHU_C.tu35Tuoi} />}
        {ok(X5.lich - 400, X5.lich + 400) && (
          <g>
            <g transform={`translate(${X5.lich} ${Y_SAN})`}>
              <LichTreo t={t} t0={T5.moi3 - 0.3} nhip={0.9} hien={Math.min(1, popScale(t - T5.moi3 + 0.3))} />
            </g>
            <VongLap x={X5.lich + 330} y={Y_SAN - 290} t={t} tu={T5.moi3 - 0.1} />
            <NhanNoi t={t} tu={T5.moi3} den={T5.thuaCan - 0.2} x={X5.lich + 235} y={Y_SAN - 440} s={CHU_C.moi3Nam} co={42} anchor="start" />
          </g>
        )}
        {ok(X5.can - 400, X5.can + 400) && (
          <g>
            <g transform={`translate(${X5.can - 260} ${Y_SAN + 8}) scale(1.8) translate(${-(X5.can - 260)} ${-(Y_SAN + 8)})`}><Can x={X5.can - 260} y={Y_SAN + 8} t={t} tu={T5.thuaCan} /></g>
            <BienDong t={t} tu={T5.thuaCan + 0.15} x={X5.can + 130} dong1={CHU_C.thuaCan} dong2={CHU_C.yeuToNguyCo} />
          </g>
        )}
        {ok(X5.goc - 400, X5.goc + 400) && (
          <g>
            <g transform={`translate(${X5.goc - 300} ${Y_SAN + 8}) scale(1.5) translate(${-(X5.goc - 300)} ${-(Y_SAN + 8)})`}><ThuocDay x={X5.goc - 300} y={Y_SAN + 8} t={t} tu={T5.goc} /></g>
            <BienDong t={t} tu={T5.goc + 0.15} x={X5.goc + 110} dong1={CHU_C.nguoiGocA} dong2={CHU_C.bmi23} />
            <BienDong t={t} tu={T5.som} x={X5.goc + 640} y={Y_SAN} dong1={CHU_C.somHon} mauNen="#e0f3e2" />
          </g>
        )}
      </Layer>
      <TienCanh t={t} cam={cam} home={HOME} />
      <HatBuiSang t={t} cam={cam} home={HOME} />
      <rect width={1920} height={1080} fill="url(#c5-vi)" />
    </g>
  );
};

/** dòng nguồn: cố định trên màn hình, trên phụ đề, chữ >= 28 px */
const DongNguon = ({t}: {t: number}) => {
  if (t < T_NGUON.tu || t > T_NGUON.den) return null;
  const a = smooth((t - T_NGUON.tu) / 0.4) * (1 - smooth((t - (T_NGUON.den - 0.4)) / 0.4));
  return (
    <div style={{position: 'absolute', left: 64, bottom: 168, opacity: a, padding: '8px 22px', borderRadius: 14, background: 'rgba(255,248,230,0.92)', border: `3px solid ${N}`, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: N, lineHeight: 1.15}}>
      {CHU_C.nguonAda}
    </div>
  );
};

export const Chuong5 = ({frame}: Pick<KheProps, 'frame'>) => {
  const t = frame / FPS;
  return (
    <AbsoluteFill style={{background: KEM}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <TheGioiDefs />
        <PhoLab t={t} />
      </svg>
      <DongNguon t={t} />
      <RuyBangChuong frame={frame} ten={nhanChuong(5)} batDau={khungBatDauChuong(5)} />
    </AbsoluteFill>
  );
};
void tho;




