/* Vật và nền riêng của khe C V024: mặt đất phố chiều muộn, gạch rời, lịch trên không (c3-6), sợi chỉ nối sáng (c3-8), kính lúp và vài biểu tượng nhẹ của Chương 7 (pin yếu, mốc hẹn).
   Dùng bộ vật chung vat-mo.tsx (NhaMo, SoiSeo, KhoMo...), bieu-tuong-gan-mo.tsx và vat-gan.tsx của V023 (Gach). Nét viền navy: vật chính 5 px, vừa 4 px, chi tiết 2,5-3,5 px.
   Mọi vật nhận toạ độ thế giới (px, độ phóng 1) và tính từ giây t; không giữ trạng thái giữa các khung. Không đỏ, không đen, không nhân vật. */
import {MAU_TG, smooth, tron} from '../../src/dai/the-gioi';
import {Cay} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/the-gioi-pho';
import {Gach} from '../../V023 - 2026-12-11 - viem-gan-b/canh-v2/vat-gan';
import {GACH_ROI, GY, T3} from './ch-c-moc';
import {MAU_MO, clamp01} from './vat-mo-chung';

const N = MAU_TG.navy;

/* ---------- mặt đất phố chiều muộn ---------- */
export const DefsPho3 = () => (
  <defs>
    <linearGradient id="c24-dat" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#efd9a6" />
      <stop offset="1" stopColor="#e2c28a" />
    </linearGradient>
    <linearGradient id="c24-chieu" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ff9a4d" stopOpacity="0.2" />
      <stop offset="1" stopColor="#ffc98a" stopOpacity="0.05" />
    </linearGradient>
    <radialGradient id="c24-vignet" cx="0.5" cy="0.5" r="0.75">
      <stop offset="0.55" stopColor="#ecaa80" stopOpacity="0" />
      <stop offset="1" stopColor="#ecaa80" stopOpacity="0.28" />
    </radialGradient>
    <radialGradient id="c24-tram" cx="0.5" cy="0.45" r="0.8">
      <stop offset="0" stopColor="#d9cdb6" stopOpacity="0.5" />
      <stop offset="1" stopColor="#bfb29a" stopOpacity="0.62" />
    </radialGradient>
  </defs>
);

/** Mặt đất toàn phố: bãi đất, đại lộ nhạt (chân nhà y = GY), vài cây thưa giữa các đoạn. x0..x1 = đoạn đang trong khung. */
export const NenPho3 = ({x0, x1, tram = 0}: {x0: number; x1: number; tram?: number}) => {
  const L = -1900;
  const R = 4300;
  const cay = [-640, 700, 1670, 2630, 3600].filter((x) => x > x0 - 200 && x < x1 + 200);
  return (
    <g>
      <rect x={L} y={GY} width={R - L} height={900} fill="url(#c24-dat)" />
      <path d={`M ${L} ${GY} H ${R}`} stroke={N} strokeWidth={5} />
      <rect x={L} y={GY + 6} width={R - L} height={200} fill="#f8e9c6" />
      <path d={`M ${L} ${GY + 206} H ${R}`} stroke="#d9bd86" strokeWidth={4} />
      <path d={`M ${L} ${GY + 112} H ${R}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeDasharray="70 60" opacity={0.7} />
      {/* mặt đường sần nhạt ở đoạn bốn (xơ gan): chấm phẳng be, không nốt thật */}
      {tram > 0.01 &&
        Array.from({length: 46}, (_, i) => {
          const x = 2640 + ((i * 197) % 1020);
          const y = GY + 30 + ((i * 71) % 150);
          return <ellipse key={i} cx={x} cy={y} rx={8 + (i % 4) * 3} ry={4 + (i % 3)} fill="#d6c8ad" stroke="#b9a98c" strokeWidth={2} opacity={0.8 * tram} />;
        })}
      {cay.map((x, i) => (
        <Cay key={x} x={x} y={GY - 8} k={0.9 + 0.1 * (i % 2)} mau={i % 2 ? '#d6cb8d' : '#bccf93'} />
      ))}
    </g>
  );
};

/** Gạch xám rời trên đường: đoạn 3 vài viên (mô sẹo xen vào), đoạn 4 nhiều; hiện theo giây t */
export const GachRoiPho = ({t, x0, x1}: {t: number; x0: number; x1: number}) => {
  const a3 = smooth((t - T3.xoHoa) / 1.6);
  const a4 = smooth((t - T3.muc4) / 1.6);
  return (
    <g>
      {GACH_ROI.map((g) => {
        if (g.x < x0 - 80 || g.x > x1 + 80) return null;
        const a = g.sec === 3 ? a3 : a4;
        if (a <= 0.01) return null;
        return (
          <g key={g.k} opacity={a} transform={`rotate(${((g.k * 37) % 21) - 10} ${g.x} ${g.y})`}>
            <Gach x={g.x} y={g.y} w={52} h={25} xam={1} />
          </g>
        );
      })}
    </g>
  );
};

/* ---------- lịch trên không (c3-6): trang lật dần, không số ---------- */
const trangMau = (i: number) => ['#fff6e6', '#fdecc8', '#f8e3c0', '#fff1d6'][((i % 4) + 4) % 4];
/** Tâm hộp lịch ở (0, 0), rộng 260 x cao 230. k = số trang đã lật; hien 0..1 nảy vào */
export const LichTrenKhong = ({k, hien = 1}: {k: number; hien?: number}) => {
  if (hien <= 0.01) return null;
  const n = Math.floor(k);
  const f = k - n;
  const o = (key: string, x: number, y: number) => <rect key={key} x={x} y={y} width={34} height={26} rx={5} fill="#fff" opacity={0.7} stroke="#d9b27a" strokeWidth={2.5} />;
  const luoi = [0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => o(`${r}${c}`, -92 + c * 54, -48 + r * 44 + 20)));
  return (
    <g transform={`scale(${hien})`} opacity={hien}>
      <rect x={-130} y={-120} width={260} height={230} rx={14} fill="#fbe9c4" stroke={N} strokeWidth={5.5} />
      <rect x={-130} y={-120} width={260} height={42} rx={12} fill="#D9753A" stroke={N} strokeWidth={5} />
      {[-70, 0, 70].map((x) => (
        <circle key={x} cx={x} cy={-120} r={8} fill="#fff4dc" stroke={N} strokeWidth={3.5} />
      ))}
      <rect x={-116} y={-70} width={232} height={168} rx={8} fill={trangMau(n + 1)} stroke={N} strokeWidth={3.5} />
      {luoi}
      <g transform={`translate(0 -70) scale(1 ${Math.max(0.02, 1 - smooth(f)).toFixed(3)}) translate(0 70)`}>
        <rect x={-116} y={-70} width={232} height={168} rx={8} fill={trangMau(n)} stroke={N} strokeWidth={3.5} />
        {luoi}
      </g>
    </g>
  );
};

/* ---------- sợi chỉ nối có thể sáng lên (c3-8) ---------- */
/** Sợi nối từ (x1, y1) tới (x2, y2): hien 0..1 = độ dài đã chằng (xám), sang 0..1 = sáng lên màu xanh ngọc ấm kèm quầng nhẹ (tin tốt, trấn an) */
export const SoiNoiSang = ({x1, y1, x2, y2, hien = 1, sang = 0, t = 0, chung = 0.08}: {x1: number; y1: number; x2: number; y2: number; hien?: number; sang?: number; t?: number; chung?: number}) => {
  const h = clamp01(hien);
  if (h <= 0.001) return null;
  const dai = Math.hypot(x2 - x1, y2 - y1);
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 + chung * dai + Math.sin(t * 1.3 + x1 * 0.01) * 2;
  const d = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
  const mau = tron(MAU_MO.seo, '#5FB5AA', sang);
  return (
    <g>
      {sang > 0.02 && <path d={d} fill="none" stroke="#8ED0C6" strokeWidth={22} strokeLinecap="round" opacity={0.35 * sang} />}
      <path d={d} fill="none" stroke={N} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${h} 2`} opacity={0.5} />
      <path d={d} fill="none" stroke={mau} strokeWidth={5} strokeLinecap="round" pathLength={1} strokeDasharray={`${h} 2`} />
    </g>
  );
};

/* ---------- Chương 7: kính lúp, pin yếu, mốc hẹn ---------- */
/** Kính lúp: tâm thấu kính ở (x, y), bán kính r, cán chếch xuống phải */
export const KinhLup = ({x, y, r = 70, op = 1}: {x: number; y: number; r?: number; op?: number}) => (
  <g transform={`translate(${x} ${y})`} opacity={op}>
    <path d={`M ${r * 0.72} ${r * 0.72} L ${r * 1.7} ${r * 1.7}`} stroke={N} strokeWidth={r * 0.34} strokeLinecap="round" />
    <path d={`M ${r * 0.72} ${r * 0.72} L ${r * 1.7} ${r * 1.7}`} stroke="#C99A63" strokeWidth={r * 0.2} strokeLinecap="round" />
    <circle r={r} fill="#EAF4F3" fillOpacity={0.45} stroke={N} strokeWidth={r * 0.14} />
    <circle r={r * 0.82} fill="none" stroke="#fff" strokeWidth={r * 0.07} opacity={0.5} />
    <path d={`M ${-r * 0.55} ${-r * 0.1} A ${r * 0.58} ${r * 0.58} 0 0 1 ${-r * 0.1} ${-r * 0.55}`} fill="none" stroke="#fff" strokeWidth={r * 0.1} strokeLinecap="round" opacity={0.85} />
  </g>
);

/** Pin yếu (mệt): thân pin nằm ngang, còn một vạch cam đất nhạt; không mặt */
export const IconPinYeu = () => (
  <g>
    <rect x={-44} y={-22} width={82} height={44} rx={9} fill="#fff6e6" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
    <rect x={38} y={-9} width={9} height={18} rx={3} fill={N} />
    <rect x={-37} y={-15} width={17} height={30} rx={3} fill="#D9753A" />
    <path d="M -10 -4 H 24 M -10 6 H 14" stroke="#d9bd86" strokeWidth={3.5} strokeLinecap="round" strokeDasharray="2 9" />
  </g>
);
