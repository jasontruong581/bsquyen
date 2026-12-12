/* BỘ VẬT DÙNG CHUNG của V023 "Viêm gan B" (SVG thuần, không 3D). Bốn khe chỉ ĐỌC từ đây; thiếu vật thì báo người dựng khung.
   Mọi vật là component nhận toạ độ/kích thước (px thế giới, độ phóng 1) và đặt trong <svg> hoặc <g>; chuyển động tính từ giây `t` hoặc từ props, không giữ trạng thái giữa các khung.
   Nét viền navy: vật chính 5 px, vật vừa 4 px, chi tiết 2,5-3,5 px (huong-hinh-v2.md mục 2.1). Không đỏ báo động (viêm = cam đất nhạt, giọt = tím nhạt).

   QUYẾT ĐỊNH CỦA CHỦ KÊNH: Virus KHÔNG có mắt, KHÔNG biểu cảm, KHÔNG miệng; chỉ là hình dáng virus. Diễn đạt hành động của virus chỉ bằng chuyển động: lăn (goc), trượt (đổi x/y),
   co lại (co), biến mất (op). Vật khác (nhà gan) vẫn có hai chấm mắt và một nét mày theo thiết kế.

   Danh mục (kèm props chính):
     Virus      {x, y, r=36, goc=0, co=1, op=1, soCo=0, t=0}      hạt tròn tím #8E7CC3, 12 gai ngắn đầu tròn bo; soCo 0..3 lá cờ cắm trên gai; goc = độ lăn
     CoVang     {x, y, cao=64, t=0, op=1}                          cờ vàng HBsAg #F2B33D viền navy; gốc cột ở (x, y), cột hướng lên, vẫy theo t
     ManhGhep   {x, y, s=1, goc=0, op=1, mau}                      mảnh ghép xanh ngọc #5FB5AA (khối 60x60 ở s=1)
     MaiChe     {x, y, w=360, h=90, so=6, hien=6, op=1}            mái che xanh: `so` mảnh ghép xếp thành mái hai dốc, hien = số mảnh đã đặt (0..so, lẻ = mảnh đang rơi xuống)
     Gach       {x, y, w=62, h=30, xam=0}                          một viên gạch, xam 0 (gạch ấm) .. 1 (xám)
     TuongGach  {x, y, cot=6, hang=4, o=62, c=30, xam=0, seed=1}   mảng tường gạch, xam 0..1 là tỉ lệ gạch đã chuyển xám (loang từng mảng); góc trái-trên ở (x, y)
     GiotTim    {x, y, r=14, goc=0, op=1}                          giọt tròn pastel #E9B8D6 (máu, dịch cơ thể), không đỏ
     NhaGan     {x, y, w=220, t, sang1=1, sang2=1, ton=0, nhin, xam=0, maiChe=0, soManhMai=6, op=1, co=1}   nhà = tế bào gan; (x, y) giữa đáy; xam = gạch xám ở chân tường; maiChe = số mảnh mái đã đặt
     LaGan      {x, y, w=300, t=0, viem=0, op=1}                   lá gan nét mực phẳng nâu hồng nhạt, không mặt; viem 0..1 = vài mảng cam nhạt
     HatDauBe   {x, y, s=1, mau, op=1, t=0}                        hạt đậu nhỏ quấn chăn (em bé tượng trưng), không mặt; (x, y) giữa đáy
   Dùng lại từ V022 (import trực tiếp, không sửa V022):
     ConDau     {t, t0, r=76}              con dấu tròn "đã gặp" (anti-HBc) đóng xuống từ giây t0; đặt trong <g translate(...)>
     HatDauNho  {x, y, mau, s}             người hạt đậu không mặt (bản nhỏ của hàng người)
     HatDauLon  {kieu, mau, op, co, tho}   người hạt đậu không mặt cao ~230 ('manh' thon, 'tron' đầy); gốc ở giữa bàn chân
     HangNguoi  {t, tu, tuCam, so, soCam, x0, y, buoc, co}   hàng người hạt đậu (đổi màu dần)
   Mẫu xem một lượt: composition V023-mau-vat (mau-vat-gan.tsx). */
import {MAU_TG, smooth, tho, tron} from '../../src/dai/the-gioi';
import {ConDau} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ch-b-ve-giay';
import {NguoiHatDau} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ch-b-phong-kham';
import {HangNguoi, Nguoi} from '../../V022 - 2026-12-11 - benh-tieu-duong/canh-v2/bien-va-nha';

export {ConDau, HangNguoi};
export {Nguoi as HatDauNho, NguoiHatDau as HatDauLon};

const N = MAU_TG.navy;

export const MAU_GAN = {
  virus: '#8E7CC3',
  virusVien: '#5E4F96',
  co: '#F2B33D',
  ghep: '#5FB5AA',
  ghepSang: '#8ED0C6',
  gachAm: '#E6B98A',
  gachXam: '#B3AEA4',
  giot: '#E9B8D6',
  lanGan: '#E3B4A6',
  ganDam: '#C98C80',
  viem: '#E8A877',
  maiNha: '#D9A59B',
  tuong: '#fff4dc',
  chan: '#F7E3A1',
  chanKe: '#F0C2A8',
} as const;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rad = (deg: number) => (deg * Math.PI) / 180;
/** số giả ngẫu nhiên ổn định 0..1 từ hai số nguyên */
const bam = (a: number, b: number) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/* ============================ Cờ vàng (HBsAg) ============================ */
export const CoVang = ({x, y, cao = 64, t = 0, op = 1}: {x: number; y: number; cao?: number; t?: number; op?: number}) => {
  const w = cao * 0.78;
  const h = cao * 0.5;
  const d = Math.sin(t * 5) * h * 0.16;
  const sw = Math.max(2.5, cao * 0.055);
  return (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      <path d={`M 0 0 V ${-cao}`} stroke={N} strokeWidth={sw + 0.8} strokeLinecap="round" />
      <path
        d={`M 0 ${-cao} C ${w * 0.3} ${-cao - d} ${w * 0.65} ${-cao + d} ${w} ${-cao + d * 0.4} L ${w * 0.92} ${-cao + h * 0.5 + d * 0.4} L ${w} ${-cao + h + d * 0.4} C ${w * 0.65} ${-cao + h + d} ${w * 0.3} ${-cao + h - d} 0 ${-cao + h} Z`}
        fill={MAU_GAN.co}
        stroke={N}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <circle cx={0} cy={-cao - sw} r={sw * 1.2} fill={MAU_GAN.co} stroke={N} strokeWidth={sw * 0.7} />
    </g>
  );
};

/* ============================ Virus (không mắt, không biểu cảm) ============================ */
const SO_GAI = 12;
/** vị trí các lá cờ trên gai (chỉ số gai): 1 cờ ở gai 10, 2 cờ thêm gai 3, 3 cờ thêm gai 6 */
const GAI_CO = [10, 3, 6];
export const Virus = ({x, y, r = 36, goc = 0, co = 1, op = 1, soCo = 0, t = 0}: {x: number; y: number; r?: number; goc?: number; co?: number; op?: number; soCo?: number; t?: number}) => {
  if (op <= 0.01 || co <= 0.01) return null;
  const gai = Array.from({length: SO_GAI}, (_, i) => (i * 360) / SO_GAI);
  const dai = r * 1.26;
  const dauR = r * 0.17;
  const bamR = Math.max(1.6, r * 0.085);
  return (
    <g transform={`translate(${x} ${y}) scale(${co})`} opacity={op}>
      <g transform={`rotate(${goc})`}>
        {gai.map((a) => (
          <g key={a}>
            <path d={`M ${(r * 0.8 * Math.cos(rad(a))).toFixed(2)} ${(r * 0.8 * Math.sin(rad(a))).toFixed(2)} L ${(dai * Math.cos(rad(a))).toFixed(2)} ${(dai * Math.sin(rad(a))).toFixed(2)}`} stroke={N} strokeWidth={bamR * 2 + 6} strokeLinecap="round" />
            <path d={`M ${(r * 0.8 * Math.cos(rad(a))).toFixed(2)} ${(r * 0.8 * Math.sin(rad(a))).toFixed(2)} L ${(dai * Math.cos(rad(a))).toFixed(2)} ${(dai * Math.sin(rad(a))).toFixed(2)}`} stroke={MAU_GAN.virus} strokeWidth={bamR * 2} strokeLinecap="round" />
            <circle cx={dai * Math.cos(rad(a))} cy={dai * Math.sin(rad(a))} r={dauR} fill={MAU_GAN.virus} stroke={N} strokeWidth={3.5} />
          </g>
        ))}
        <circle r={r} fill={MAU_GAN.virus} stroke={N} strokeWidth={4.5} />
        {/* vòng đứt nét bên trong quay theo goc: cho thấy hạt đang lăn; không phải nét mặt */}
        <circle r={r * 0.62} fill="none" stroke={MAU_GAN.virusVien} strokeWidth={2.5} strokeDasharray={`${r * 0.34} ${r * 0.3}`} opacity={0.4} strokeLinecap="round" />
        {GAI_CO.slice(0, Math.max(0, Math.min(3, soCo))).map((i) => {
          const a = (i * 360) / SO_GAI;
          return <g key={i} transform={`rotate(${a + 90})`}><CoVang x={0} y={-dai - dauR * 0.6} cao={r * 1.05} t={t + i * 0.4} /></g>;
        })}
      </g>
      <path d={`M ${-r * 0.7} ${-r * 0.22} A ${r * 0.72} ${r * 0.72} 0 0 1 ${-r * 0.22} ${-r * 0.7}`} fill="none" stroke="#fff" strokeWidth={Math.max(3, r * 0.1)} strokeLinecap="round" opacity={0.42} />
    </g>
  );
};

/* ============================ Mảnh ghép xanh ngọc và mái che xanh ============================ */
const MANH = 'M -30 -30 H -9 C -9 -44 9 -44 9 -30 H 30 V -9 C 44 -9 44 9 30 9 V 30 H 9 C 9 16 -9 16 -9 30 H -30 V 9 C -16 9 -16 -9 -30 -9 Z';
export const ManhGhep = ({x, y, s = 1, goc = 0, op = 1, mau = MAU_GAN.ghep}: {x: number; y: number; s?: number; goc?: number; op?: number; mau?: string}) => (
  <g transform={`translate(${x} ${y}) rotate(${goc}) scale(${s})`} opacity={op}>
    <path d={MANH} fill={mau} stroke={N} strokeWidth={4 / Math.max(0.3, s)} strokeLinejoin="round" />
    <path d="M -20 -18 Q -14 -24 -4 -22" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
  </g>
);

/** Mái che xanh: các mảnh ghép xếp thành mái hai dốc; (x, y) = giữa mép mái. Mảnh i rơi xuống và phóng ra khi hien đi qua i. */
export const MaiChe = ({x, y, w = 360, h = 90, so = 6, hien = 6, op = 1}: {x: number; y: number; w?: number; h?: number; so?: number; hien?: number; op?: number}) => {
  const theta = (Math.atan2(2 * h, w) * 180) / Math.PI;
  const s = (w / so / 48) * 1;
  return (
    <g opacity={op}>
      {Array.from({length: so}, (_, i) => {
        const p = smooth(clamp01(hien - i));
        if (p <= 0.01) return null;
        const u = (i + 0.5) / so;
        const px = x - w / 2 + u * w;
        const py = y - h * (1 - Math.abs(2 * u - 1)) - 14 * s;
        const goc = u < 0.5 ? -theta : u > 0.5 ? theta : 0;
        return <ManhGhep key={i} x={px} y={py - 70 * (1 - p)} s={s * (0.6 + 0.4 * p)} goc={goc} op={p} mau={i % 2 ? MAU_GAN.ghepSang : MAU_GAN.ghep} />;
      })}
    </g>
  );
};

/* ============================ Gạch xám (xơ gan) ============================ */
export const Gach = ({x, y, w = 62, h = 30, xam = 0}: {x: number; y: number; w?: number; h?: number; xam?: number}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={4} fill={tron(MAU_GAN.gachAm, MAU_GAN.gachXam, xam)} stroke={N} strokeWidth={2.5} />
    <path d={`M ${x + 6} ${y + 6} H ${x + w * 0.45}`} stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.3} />
  </g>
);
/** Mảng tường gạch cot x hang; xam 0..1: gạch chuyển xám loang từng mảng từ một tâm (seed chọn tâm), không đột ngột */
export const TuongGach = ({x, y, cot = 6, hang = 4, o = 62, c = 30, xam = 0, seed = 1}: {x: number; y: number; cot?: number; hang?: number; o?: number; c?: number; xam?: number; seed?: number}) => {
  const tamC = bam(seed, 1) * cot;
  const tamH = bam(seed, 2) * hang;
  const xa = Math.hypot(cot, hang);
  return (
    <g>
      {Array.from({length: hang}, (_, j) =>
        // hàng lẻ lệch nửa viên: thêm một viên và cắt hai viên đầu/cuối còn nửa để mảng tường vẫn vuông vức
        Array.from({length: j % 2 ? cot + 1 : cot}, (_, i) => {
          const tu = j % 2 ? Math.max(0, i * o - o / 2) : i * o;
          const den = j % 2 ? Math.min(cot * o, i * o + o / 2) : (i + 1) * o;
          const d = Math.hypot(i - tamC, (j - tamH) * 1.4) / xa;
          const hang_ = clamp01(0.75 * d + 0.25 * bam(i * 7 + seed, j * 13));
          const k = smooth(clamp01((xam * 1.2 - hang_) / 0.2));
          return <Gach key={`${i}-${j}`} x={x + tu} y={y + j * c} w={den - tu - 4} h={c - 3} xam={k} />;
        }),
      )}
    </g>
  );
};

/* ============================ Giọt tím nhạt ============================ */
export const GiotTim = ({x, y, r = 14, goc = 0, op = 1}: {x: number; y: number; r?: number; goc?: number; op?: number}) => (
  <g transform={`translate(${x} ${y}) rotate(${goc})`} opacity={op}>
    <path d={`M 0 ${-r * 1.7} C ${r * 0.35} ${-r * 0.95} ${r} ${-r * 0.4} ${r} ${r * 0.35} A ${r} ${r} 0 1 1 ${-r} ${r * 0.35} C ${-r} ${-r * 0.4} ${-r * 0.35} ${-r * 0.95} 0 ${-r * 1.7} Z`} fill={MAU_GAN.giot} stroke={N} strokeWidth={3} strokeLinejoin="round" />
    <path d={`M ${-r * 0.55} ${r * 0.1} A ${r * 0.6} ${r * 0.6} 0 0 0 ${-r * 0.15} ${r * 0.72}`} fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.55} />
  </g>
);

/* ============================ Nhà gan (nhà = tế bào gan) ============================ */
/** Nhà gan: chỉnh màu từ NhaPho của V022 (mái nâu hồng nhạt thay cam, tường kem, chân tường gạch). Hai cửa sổ là hai con mắt (chấm + nét mày), ton 0..1 = vẻ mệt (không nét vui). */
export const NhaGan = ({x, y, w = 220, t, sang1 = 1, sang2 = 1, ton = 0, nhin = {x: 0, y: 0}, xam = 0, maiChe = 0, soManhMai = 6, op = 1, co = 1}: {x: number; y: number; w?: number; t: number; sang1?: number; sang2?: number; ton?: number; nhin?: {x: number; y: number}; xam?: number; maiChe?: number; soManhMai?: number; op?: number; co?: number}) => {
  const ts = tho(t, Math.round(x) % 7, 0.008) * co;
  const hT = 0.7 * w; // cao tường
  const cs = (cx: number, sang: number, seed: number) => {
    const cw = 0.24 * w;
    const ch = 0.22 * w;
    const cy = -0.5 * w;
    const mi = ton * ch * 0.38;
    return (
      <g key={seed}>
        <rect x={cx - cw / 2} y={cy - ch / 2} width={cw} height={ch} rx={8} fill={tron('#9fb3c8', '#fff3bd', sang)} stroke={N} strokeWidth={4} />
        {mi > 0.5 && <rect x={cx - cw / 2 + 2} y={cy - ch / 2 + 2} width={cw - 4} height={mi} fill="#e3b783" opacity={0.9} />}
        <circle cx={cx + nhin.x * cw * 0.2} cy={cy + ch * 0.1 + nhin.y * ch * 0.15 + mi * 0.3} r={cw * 0.13} fill={N} />
        <path d={`M ${cx - cw * 0.4} ${cy - ch / 2 - 10 + ton * 4} L ${cx + cw * 0.4} ${cy - ch / 2 - 10 - ton * 3}`} stroke={N} strokeWidth={5} strokeLinecap="round" />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${ts}) `} opacity={op}>
      <rect x={-w / 2} y={-hT} width={w} height={hT} rx={5} fill={MAU_GAN.tuong} stroke={N} strokeWidth={5} />
      <TuongGach x={-w / 2 + 2} y={-0.22 * w} cot={6} hang={3} o={(w - 4) / 6} c={0.22 * w / 3} xam={xam} seed={Math.round(x) % 11} />
      {cs(-0.22 * w, sang1, 1)}
      {cs(0.22 * w, sang2, 2)}
      <rect x={-0.09 * w} y={-0.3 * w} width={0.18 * w} height={0.3 * w} rx={7} fill="#d9b27a" stroke={N} strokeWidth={4} />
      <circle cx={0.05 * w} cy={-0.15 * w} r={0.014 * w + 1.5} fill={N} />
      <polygon points={`${-0.6 * w},${-hT} 0,${-1.15 * w} ${0.6 * w},${-hT}`} fill={MAU_GAN.maiNha} stroke={N} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M ${-0.42 * w} ${-hT - 0.06 * w} L 0 ${-1.07 * w} L ${0.42 * w} ${-hT - 0.06 * w}`} fill="none" stroke="#efc3bb" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
      {maiChe > 0 && <MaiChe x={0} y={-hT - 2} w={1.26 * w} h={0.46 * w} so={soManhMai} hien={maiChe} />}
    </g>
  );
};

/* ============================ Lá gan nét mực phẳng ============================ */
/** Lá gan vẽ phẳng, nâu hồng nhạt, nét navy, không mặt người. (x, y) = tâm; rộng w, cao ~0,62 w. viem 0..1: vài mảng cam đất nhạt (không đỏ). */
export const LaGan = ({x, y, w = 300, t = 0, viem = 0, op = 1}: {x: number; y: number; w?: number; t?: number; viem?: number; op?: number}) => {
  const h = 0.62 * w;
  const th = 1 + 0.015 * Math.sin(t * 1.6);
  const P = (a: number, b: number) => `${(a * w).toFixed(1)} ${(b * h).toFixed(1)}`;
  // thùy phải lớn, thùy trái thon dần về mũi nhọn bên trái, khe nhỏ ở mép dưới giữa hai thùy
  const than = `M ${P(-0.5, 0.08)} C ${P(-0.38, -0.2)} ${P(-0.15, -0.42)} ${P(0.12, -0.46)} C ${P(0.34, -0.5)} ${P(0.52, -0.3)} ${P(0.5, -0.02)} C ${P(0.48, 0.22)} ${P(0.38, 0.44)} ${P(0.18, 0.46)} C ${P(0.08, 0.47)} ${P(0.03, 0.4)} ${P(0, 0.3)} C ${P(-0.08, 0.36)} ${P(-0.3, 0.3)} ${P(-0.5, 0.08)} Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${th})`} opacity={op}>
      <path d={than} fill={MAU_GAN.lanGan} stroke={N} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M ${P(0, 0.3)} C ${P(0.01, 0.1)} ${P(0.03, -0.15)} ${P(0.1, -0.38)}`} fill="none" stroke={MAU_GAN.ganDam} strokeWidth={4} strokeLinecap="round" />
      <path d={`M ${P(-0.36, -0.06)} C ${P(-0.28, -0.22)} ${P(-0.14, -0.33)} ${P(0.05, -0.37)}`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.45} />
      {viem > 0.01 && (
        <g opacity={0.65 * viem}>
          <ellipse cx={0.2 * w} cy={-0.12 * h} rx={0.07 * w} ry={0.06 * w} fill={MAU_GAN.viem} />
          <ellipse cx={0.3 * w} cy={0.14 * h} rx={0.05 * w} ry={0.045 * w} fill={MAU_GAN.viem} />
          <ellipse cx={-0.22 * w} cy={0.0} rx={0.06 * w} ry={0.05 * w} fill={MAU_GAN.viem} />
        </g>
      )}
    </g>
  );
};

/* ============================ Hạt đậu nhỏ quấn chăn (em bé tượng trưng) ============================ */
export const HatDauBe = ({x, y, s = 1, mau = '#aebdcc', op = 1, t = 0}: {x: number; y: number; s?: number; mau?: string; op?: number; t?: number}) => {
  const th = 1 + 0.012 * Math.sin(t * 1.6);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * th})`} opacity={op}>
      <ellipse cx={3} cy={4} rx={44} ry={8} fill={N} opacity={0.14} />
      <circle cx={0} cy={-104} r={24} fill={mau} stroke={N} strokeWidth={4} />
      <path d="M -36 0 C -42 -40 -28 -74 0 -80 C 28 -74 42 -40 36 0 Z" fill={MAU_GAN.chan} stroke={N} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -32 -50 Q 0 -68 32 -50 L 28 -34 Q 0 -52 -28 -34 Z" fill={MAU_GAN.chanKe} stroke={N} strokeWidth={3} strokeLinejoin="round" />
      <path d="M -34 -16 Q 0 -30 34 -16 M -36 -4 Q 0 -18 36 -4" fill="none" stroke={MAU_GAN.chanKe} strokeWidth={4} strokeLinecap="round" opacity={0.85} />
    </g>
  );
};
