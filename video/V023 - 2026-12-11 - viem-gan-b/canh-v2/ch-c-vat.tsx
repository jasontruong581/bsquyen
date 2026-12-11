/* Vật và nền riêng của khe C, Chương 3 (phố chiều muộn): mặt đất và đường dài, cổng vòm theo tuổi, biển ngã ba, lịch treo, phao triệu chứng, "kính lúp-đèn".
   Dùng bộ vật chung vat-gan.tsx (NhaGan, TuongGach, Virus, HatDauNho, HatDauBe) và một ít biểu tượng của V022 (IconDoi, IconChau). Nét viền navy: vật chính 5 px, vừa 4 px, chi tiết 2,5-3,5 px.
   Mọi vật nhận toạ độ thế giới (px, độ phóng 1) và tính từ giây t; không giữ trạng thái giữa các khung. */
import {FONT} from '../../src/common/overlays';
import {popScale} from '../../src/dai/flat-math';
import {MAU_TG, smooth} from '../../src/dai/the-gioi';
import {IconChau, IconDoi} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ch-d-ve';
import {GIAI, GY, Y_DUONG_DAI, type GiaiDoan} from './ch-c-moc';

const N = MAU_TG.navy;
const CAM_DAT = MAU_TG.camDat;

/* ---------- mặt đất ---------- */
export const DefsPho3 = () => (
  <defs>
    <linearGradient id="cg3-dat" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#efd9a6" />
      <stop offset="1" stopColor="#e2c28a" />
    </linearGradient>
    <linearGradient id="cg3-chieu" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ff9a4d" stopOpacity="0.22" />
      <stop offset="1" stopColor="#ffc98a" stopOpacity="0.06" />
    </linearGradient>
    <radialGradient id="cg3-vignet" cx="0.5" cy="0.5" r="0.75">
      <stop offset="0.55" stopColor="#ecaa80" stopOpacity="0" />
      <stop offset="1" stopColor="#ecaa80" stopOpacity="0.3" />
    </radialGradient>
    <linearGradient id="cg3-chum" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff2b8" stopOpacity="0.85" />
      <stop offset="1" stopColor="#fff2b8" stopOpacity="0" />
    </linearGradient>
  </defs>
);

/** Mặt đất toàn phố: bãi đất, đại lộ nhạt, đường dài ở mép dưới (nét đứt giữa, cột mốc), nền sân của ba cổng. x0..x1 = đoạn đang trong khung (chỉ vẽ phần cần). */
export const NenPho = ({x0, x1}: {x0: number; x1: number}) => {
  const L = -1500;
  const R = 4800;
  const mocs = Array.from({length: 14}, (_, i) => -1000 + i * 420).filter((x) => x > x0 - 100 && x < x1 + 100);
  return (
    <g>
      <rect x={L} y={GY} width={R - L} height={900} fill="url(#cg3-dat)" />
      <path d={`M ${L} ${GY} H ${R}`} stroke={N} strokeWidth={5} />
      {/* đại lộ */}
      <rect x={L} y={GY + 6} width={R - L} height={200} fill="#f8e9c6" />
      <path d={`M ${L} ${GY + 206} H ${R}`} stroke="#d9bd86" strokeWidth={4} />
      {/* sân của ba cổng */}
      {(['lon', 'tre', 'be'] as const).map((id) => {
        const g = GIAI[id];
        const x = g.x0 - 34;
        const w = g.cot * g.buocX + 28;
        return <rect key={id} x={x} y={g.y0 - 40} width={w} height={g.hang * g.buocY + 36} rx={26} fill="#fff6dc" stroke="#e5cf9f" strokeWidth={4} opacity={0.9} />;
      })}
      {/* đường dài */}
      <rect x={L} y={Y_DUONG_DAI - 38} width={R - L} height={78} fill="#fff4dc" stroke={N} strokeWidth={4} />
      <path d={`M ${L} ${Y_DUONG_DAI + 24} H ${R}`} stroke="#d9b27a" strokeWidth={4} strokeDasharray="46 36" />
      {mocs.map((x) => (
        <g key={x}>
          <rect x={x - 7} y={Y_DUONG_DAI - 74} width={14} height={40} rx={4} fill="#fffaf0" stroke={N} strokeWidth={3.5} />
          <rect x={x - 7} y={Y_DUONG_DAI - 74} width={14} height={14} rx={4} fill={CAM_DAT} stroke={N} strokeWidth={3.5} />
        </g>
      ))}
    </g>
  );
};

/** Nhánh rẽ sang đường dài: dải cong từ cổng xuống đường dài, rộng dần theo tỉ lệ (mảnh ở người lớn, rộng ở sơ sinh) */
export const NhanhDai = ({g, rong}: {g: GiaiDoan; rong: number}) => {
  const d = `M ${g.cong + 100} 840 C ${g.cong + 190} 850 ${g.cong + 190} 930 ${g.cong + 260} ${Y_DUONG_DAI}`;
  return (
    <g>
      <path d={d} stroke={N} strokeWidth={rong + 8} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#fff4dc" strokeWidth={rong} fill="none" strokeLinecap="round" />
    </g>
  );
};

/* ---------- cổng vòm ---------- */
/** Cổng vòm theo tuổi. (x, y) = giữa chân cổng; rộng w. Chỉ có huy hiệu hạt đậu (không chữ): cao (người lớn), nhỏ (trẻ), quấn chăn (sơ sinh). `mo` 0..1 cổng mở rộng dần (vào lúc nói tới). */
export const CongVom = ({x, y, w, h = 330, loai}: {x: number; y: number; w: number; h?: number; loai: GiaiDoan['id']}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 15} y={-h} width={30} height={h} rx={8} fill="#d9b27a" stroke={N} strokeWidth={5} />
    <rect x={w / 2 - 15} y={-h} width={30} height={h} rx={8} fill="#d9b27a" stroke={N} strokeWidth={5} />
    <path d={`M ${-w / 2 - 15} ${-h + 30} Q 0 ${-h - 120} ${w / 2 + 15} ${-h + 30}`} fill="none" stroke={N} strokeWidth={42} strokeLinecap="round" />
    <path d={`M ${-w / 2 - 15} ${-h + 30} Q 0 ${-h - 120} ${w / 2 + 15} ${-h + 30}`} fill="none" stroke="#e8c58e" strokeWidth={30} strokeLinecap="round" />
    <g transform={`translate(0 ${-h - 22})`}>
      <circle r={42} fill="#fffaf0" stroke={N} strokeWidth={5} />
      {loai === 'lon' && (
        <g>
          <circle cy={-14} r={11} fill="#aebdcc" stroke={N} strokeWidth={3.5} />
          <path d="M -15 20 C -17 -4 -10 -3 0 -3 C 10 -3 17 -4 15 20 Z" fill="#aebdcc" stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
        </g>
      )}
      {loai === 'tre' && (
        <g transform="scale(0.72) translate(0 8)">
          <circle cy={-14} r={11} fill="#aebdcc" stroke={N} strokeWidth={4.5} />
          <path d="M -15 20 C -17 -4 -10 -3 0 -3 C 10 -3 17 -4 15 20 Z" fill="#aebdcc" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
        </g>
      )}
      {loai === 'be' && (
        <g>
          <circle cy={-14} r={10} fill="#aebdcc" stroke={N} strokeWidth={3.5} />
          <path d="M -17 18 C -19 -2 -10 -4 0 -4 C 10 -4 19 -2 17 18 Z" fill="#F7E3A1" stroke={N} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M -15 6 Q 0 -2 15 6" fill="none" stroke="#F0C2A8" strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
    </g>
  </g>
);

/* ---------- biển ngã ba (c3-1) ---------- */
const Bang = ({x, y, w, text, tu, t, huong}: {x: number; y: number; w: number; text: string; tu: number; t: number; huong: 1 | -1}) => {
  const s = Math.min(1.06, popScale(t - tu));
  if (s <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <polygon points={`${-w / 2},-44 ${w / 2 - 32},-44 ${w / 2 + 14},0 ${w / 2 - 32},44 ${-w / 2},44`} fill="#f3d9a4" stroke={N} strokeWidth={5.5} strokeLinejoin="round" transform={huong < 0 ? 'scale(-1 1)' : undefined} />
      <text x={-6} y={19} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} fill={N}>
        {text}
      </text>
    </g>
  );
};
/** Cột biển ngã ba: hai biển chỉ đường nảy lên theo lời ("Người lớn", "Trẻ nhỏ"). Chân cột ở (x, 870). */
export const BienNgaBa = ({x, t, tuLon, tuNho, chuLon, chuNho}: {x: number; t: number; tuLon: number; tuNho: number; chuLon: string; chuNho: string}) => (
  <g>
    <ellipse cx={x} cy={870} rx={64} ry={13} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
    <rect x={x - 12} y={540} width={24} height={330} rx={6} fill="#c99a63" stroke={N} strokeWidth={5} />
    <Bang x={x + 20} y={610} w={330} text={chuLon} tu={tuLon} t={t} huong={1} />
    <Bang x={x + 20} y={720} w={300} text={chuNho} tu={tuNho} t={t} huong={1} />
  </g>
);

/* ---------- lịch treo (c3-5): trang lật dần, không số ---------- */
const trangMau = (i: number) => ['#fff6e6', '#fdecc8', '#f8e3c0', '#fff1d6'][((i % 4) + 4) % 4];
/** Gốc ở chân cột. k = số trang đã lật (tính từ giây, nhanh dần được); hien 0..1 cuộn nhỏ lại */
export const LichGan = ({k, hien = 1}: {k: number; hien?: number}) => {
  if (hien <= 0.01) return null;
  const n = Math.floor(k);
  const f = k - n;
  const o = (key: string, x: number, y: number) => <rect key={key} x={x} y={y} width={34} height={26} rx={5} fill="#fff" opacity={0.7} stroke="#d9b27a" strokeWidth={2.5} />;
  const luoi = [0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => o(`${r}${c}`, -92 + c * 54, -48 + r * 44)));
  return (
    <g transform={`scale(${hien})`} opacity={hien}>
      <rect x={-8} y={-360} width={16} height={360} rx={5} fill="#c99a63" stroke={N} strokeWidth={5} />
      <rect x={-34} y={-12} width={68} height={12} rx={5} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <g transform="translate(0 -370)">
        <rect x={-130} y={-120} width={260} height={230} rx={14} fill="#fbe9c4" stroke={N} strokeWidth={5.5} />
        <rect x={-130} y={-120} width={260} height={42} rx={12} fill={CAM_DAT} stroke={N} strokeWidth={5} />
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
    </g>
  );
};

/* ---------- phao triệu chứng (c3-4): biểu tượng phẳng nhỏ, không mặt, không da người ---------- */
export type LoaiPhao = 'met' | 'chan' | 'non' | 'nuoc' | 'vang';
export const IconPhaoGan = ({loai}: {loai: LoaiPhao}) => {
  switch (loai) {
    case 'met':
      return (
        <g>
          <rect x={-42} y={-20} width={76} height={40} rx={8} fill="#fff6e6" stroke={N} strokeWidth={4.5} />
          <rect x={34} y={-9} width={9} height={18} rx={3} fill={N} />
          <rect x={-36} y={-14} width={16} height={28} rx={3} fill={CAM_DAT} />
        </g>
      );
    case 'chan':
      return (
        <g transform="scale(1.35)">
          <IconDoi />
        </g>
      );
    case 'non':
      return (
        <g transform="scale(1.15)">
          <IconChau />
        </g>
      );
    case 'nuoc':
      return (
        <g>
          <path d="M 0 -42 C 20 -14 32 -2 32 14 C 32 30 18 40 0 40 C -18 40 -32 30 -32 14 C -32 -2 -20 -14 0 -42 Z" fill="#B5772A" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M -15 6 C -15 -4 -9 -12 -5 -18" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
        </g>
      );
    case 'vang':
      return (
        <g>
          <circle cy={-6} r={24} fill="#F6C453" stroke={N} strokeWidth={4.5} />
          <rect x={-12} y={16} width={24} height={14} rx={4} fill="#fffaf0" stroke={N} strokeWidth={4} />
          <path d="M -10 -14 Q -4 -20 4 -18" fill="none" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" opacity={0.7} />
          <path d="M -40 -6 H -32 M 32 -6 H 40 M -30 -34 L -24 -28 M 30 -34 L 24 -28" fill="none" stroke="#F6C453" strokeWidth={5} strokeLinecap="round" />
        </g>
      );
  }
};
/** Cột phao: chân cột ở (x, y); nảy lên tại `tu`; chìm dần từ `ra` */
export const PhaoGan = ({x, y, t, tu, ra, loai, seed}: {x: number; y: number; t: number; tu: number; ra: number; loai: LoaiPhao; seed: number}) => {
  const s = Math.min(1.06, popScale(t - tu)) * 0.8;
  const op = 1 - smooth((t - ra) / 0.7);
  if (s <= 0.01 || op <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y + 3 * Math.sin(t * 1.5 + seed * 1.7)}) scale(${s})`} opacity={op}>
      <ellipse cx={0} cy={4} rx={34} ry={11} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <rect x={-5} y={-150} width={10} height={150} rx={4} fill="#c99a63" stroke={N} strokeWidth={4} />
      <circle cx={0} cy={-232} r={84} fill="#fff6e6" stroke={N} strokeWidth={5.5} />
      <circle cx={0} cy={-232} r={72} fill="none" stroke="#f0dcc0" strokeWidth={4} />
      <g transform="translate(0 -232)">
        <IconPhaoGan loai={loai} />
      </g>
    </g>
  );
};

/* ---------- "kính lúp-đèn" quét dọc phố (c3-8) ---------- */
/** Cột đèn có thấu kính tròn; chùm sáng ấm đổ xuống phố. (x, 905) = chân cột. `ton` 0..1 độ hiện. */
export const DenKinhLup = ({x, t, op = 1}: {x: number; t: number; op?: number}) => {
  if (op <= 0.01) return null;
  const lap = 0.9 + 0.1 * Math.sin(t * 3.1);
  return (
    <g opacity={op}>
      {/* chùm sáng */}
      <path d={`M ${x - 62} 508 L ${x - 240} 905 L ${x + 240} 905 L ${x + 62} 508 Z`} fill="url(#cg3-chum)" opacity={0.7 * lap} />
      <ellipse cx={x} cy={905} rx={64} ry={13} fill="#d9b27a" stroke={N} strokeWidth={4.5} />
      <rect x={x - 9} y={520} width={18} height={385} rx={6} fill="#c99a63" stroke={N} strokeWidth={5} />
      {/* thấu kính */}
      <g transform={`translate(${x} 480)`}>
        <circle r={76} fill="#fff6c8" fillOpacity={0.75} stroke={N} strokeWidth={7} />
        <circle r={62} fill="none" stroke="#fff" strokeWidth={5} opacity={0.5} />
        <path d="M -40 -26 Q -26 -48 0 -50" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.85} />
        <circle r={20} fill="#ffe27a" opacity={0.85 * lap} />
      </g>
    </g>
  );
};
