/* BỘ BIỂU TƯỢNG CHUYỂN HOÁ DÙNG CHUNG của V024 "Gan nhiễm mỡ" (SVG thuần). Các biểu tượng xuất hiện ở ít nhất hai khe nên vẽ một lần ở đây cho khỏi lệch nét.
   Quy ước như vat-mo.tsx: (x, y) giữa đáy trừ khi ghi khác; nét navy 3,5-5 px; không đỏ báo động; không nhãn hiệu, không chữ, không số kg; mọi `op` 0..1 là độ mờ (lùi mờ thay cho dấu X).
   Hình cơ thể: KHÔNG có. Thừa cân chỉ là đồng hồ kim; AoGile là áo gile nét mực không đầu, không tay chân.

   Danh mục (kèm props chính):
     DongHoKim       {x, y, r=60, kim=0.5, op=1}                        đồng hồ kim (cân nặng, vòng eo, BMI); (x, y) = tâm; kim 0..1 quét từ trái qua phải (0,5 = thẳng đứng)
     GiotDuong       {x, y, s=1, t=0, op=1}                              giọt đường (đường huyết, tiểu đường): giọt xanh nhạt + hai viên đường
     OngMoMau        {x, y, s=1, t=0, op=1}                              ống mỡ máu: ống nghiệm có hạt mỡ vàng nổi
     DongHoHuyetAp   {x, y, r=56, kim=0.6, op=1}                         đồng hồ huyết áp: mặt có ba cung màu, ống dẫn và bóp bóng; (x, y) = tâm mặt
     TraiTim         {x, y, s=1, t=0, op=1}                              trái tim phẳng hồng đào (không nhịp tim, không mạch)
     DoiGiay         {x, y, s=1, goc=0, op=1}                            đôi giày thể thao xanh ngọc nhạt, bước nhanh bằng đổi x hay goc
     RauCa           {x, y, s=1, op=1}                                   rau (lá xanh) và cá (không mắt), ăn uống chung chung
     HopThucPhamTron {x, y, s=1, op=1}                                   hộp thực phẩm trơn, không nhãn
     LyTron          {x, y, s=1, op=1}                                   ly có ống hút, trơn, không logo (nước ngọt, đồ uống có đường; cũng làm ly rượu bia mờ dần bằng op)
     AoGile          {x, y, s=1, op=1, diem=0}                           áo gile nét mực không đầu, không tay chân, cân đối; diem 0..1 = điểm sáng nhẹ phía trên bên phải CỦA CƠ THỂ (trái màn hình, nơi gan nằm)
     KinhHienVi      {x, y, s=1, op=1}                                   kính hiển vi phẳng (Chương 2 và c5-7); cao ~240 ở s=1
     VongThiTruong   {x, y, r=150, mo=0.5, viem=0, t=0, op=1}            vòng thị trường: tế bào gan ô tròn nhạt có hạt mỡ (mo 0..1), viem 0..1 mảng cam nhạt; vẽ phẳng, không ảnh thật */
import {MAU_TG, smooth, tron} from '../../src/dai/the-gioi';
import {HatMo} from './vat-mo';
import {MAU_MO, bam} from './vat-mo-chung';

const N = MAU_TG.navy;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const rad = (d: number) => (d * Math.PI) / 180;

/* ============================ Đồng hồ kim ============================ */
export const DongHoKim = ({x, y, r = 60, kim = 0.5, op = 1}: {x: number; y: number; r?: number; kim?: number; op?: number}) => {
  const goc = -120 + 240 * clamp01(kim);
  return (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      <circle r={r} fill="#FFF8E8" stroke={N} strokeWidth={5} />
      {Array.from({length: 9}, (_, i) => {
        const a = rad(-120 + i * 30 - 90);
        return <path key={i} d={`M ${Math.cos(a) * r * 0.78} ${Math.sin(a) * r * 0.78} L ${Math.cos(a) * r * 0.92} ${Math.sin(a) * r * 0.92}`} stroke={N} strokeWidth={i % 4 === 0 ? 4 : 2.5} strokeLinecap="round" />;
      })}
      <g transform={`rotate(${goc})`}>
        <path d={`M 0 ${r * 0.1} L 0 ${-r * 0.68}`} stroke={N} strokeWidth={r * 0.075 + 1} strokeLinecap="round" />
      </g>
      <circle r={r * 0.1} fill={N} />
    </g>
  );
};

/* ============================ Giọt đường ============================ */
export const GiotDuong = ({x, y, s = 1, t = 0, op = 1}: {x: number; y: number; s?: number; t?: number; op?: number}) => {
  const r = 26;
  const lac = Math.sin(t * 1.5) * 1.5;
  return (
    <g transform={`translate(${x} ${y + lac}) scale(${s})`} opacity={op}>
      <path d={`M 0 ${-r * 3.1} C ${r * 0.4} ${-r * 1.9} ${r * 1.15} ${-r * 1.1} ${r * 1.15} ${-r * 0.3} A ${r * 1.15} ${r * 1.15} 0 1 1 ${-r * 1.15} ${-r * 0.3} C ${-r * 1.15} ${-r * 1.1} ${-r * 0.4} ${-r * 1.9} 0 ${-r * 3.1} Z`} fill="#CDE6F2" stroke={N} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M ${-r * 0.6} ${-r * 0.1} A ${r * 0.7} ${r * 0.7} 0 0 0 ${-r * 0.15} ${r * 0.6}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
      {[
        [-r * 1.5, r * 0.55, -14],
        [r * 1.45, r * 0.6, 16],
      ].map(([cx, cy, g], i) => (
        <g key={i} transform={`translate(${cx} ${cy}) rotate(${g})`}>
          <rect x={-9} y={-9} width={18} height={18} rx={3} fill="#fff" stroke={N} strokeWidth={3} />
          <path d="M -4 -3 H 2" stroke="#CDE6F2" strokeWidth={2.5} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

/* ============================ Ống mỡ máu ============================ */
export const OngMoMau = ({x, y, s = 1, t = 0, op = 1}: {x: number; y: number; s?: number; t?: number; op?: number}) => {
  const w = 46;
  const h = 150;
  const mat = -h * 0.62;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <path d={`M ${-w / 2} ${-h} V ${-w / 2} A ${w / 2} ${w / 2} 0 0 0 ${w / 2} ${-w / 2} V ${-h}`} fill={MAU_MO.kinh} fillOpacity={0.85} stroke={N} strokeWidth={4} strokeLinecap="round" />
      <path d={`M ${-w / 2 + 3} ${mat} H ${w / 2 - 3} V ${-w / 2} A ${w / 2 - 3} ${w / 2 - 3} 0 0 1 ${-w / 2 + 3} ${-w / 2} Z`} fill="#F5D9CF" />
      {[
        [-9, mat + 18, 7.5],
        [9, mat + 14, 6.5],
        [-2, mat + 40, 7],
        [10, mat + 56, 6],
      ].map(([cx, cy, rr], i) => (
        <HatMo key={i} x={cx + Math.sin(t * 0.8 + i * 1.9) * 1.8} y={cy + Math.cos(t * 0.7 + i) * 1.8} r={rr} />
      ))}
      <path d={`M ${-w / 2 + 3} ${mat} Q 0 ${mat - 4} ${w / 2 - 3} ${mat}`} fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.7} />
      <path d={`M ${-w / 2 - 6} ${-h} H ${w / 2 + 6}`} stroke={N} strokeWidth={5} strokeLinecap="round" />
      <path d={`M ${-w / 2 + 9} ${-h + 16} V ${-h * 0.55}`} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};

/* ============================ Đồng hồ huyết áp ============================ */
export const DongHoHuyetAp = ({x, y, r = 56, kim = 0.6, op = 1}: {x: number; y: number; r?: number; kim?: number; op?: number}) => {
  const cung = (a0: number, a1: number, mau: string) => {
    const p = (a: number, rr: number) => `${(Math.cos(rad(a - 90)) * rr).toFixed(1)} ${(Math.sin(rad(a - 90)) * rr).toFixed(1)}`;
    return <path d={`M ${p(a0, r * 0.72)} A ${r * 0.72} ${r * 0.72} 0 0 1 ${p(a1, r * 0.72)}`} fill="none" stroke={mau} strokeWidth={r * 0.14} strokeLinecap="butt" />;
  };
  return (
    <g opacity={op}>
      <path d={`M ${x + r * 0.7} ${y + r * 0.7} C ${x + r * 1.6} ${y + r * 1.4} ${x + r * 1.1} ${y + r * 2.1} ${x + r * 1.7} ${y + r * 2.1}`} fill="none" stroke={N} strokeWidth={r * 0.13 + 3} strokeLinecap="round" />
      <path d={`M ${x + r * 0.7} ${y + r * 0.7} C ${x + r * 1.6} ${y + r * 1.4} ${x + r * 1.1} ${y + r * 2.1} ${x + r * 1.7} ${y + r * 2.1}`} fill="none" stroke="#9FB3C8" strokeWidth={r * 0.13} strokeLinecap="round" />
      <ellipse cx={x + r * 1.95} cy={y + r * 2.1} rx={r * 0.42} ry={r * 0.3} fill="#9FB3C8" stroke={N} strokeWidth={4} />
      <g transform={`translate(${x} ${y})`}>
        <circle r={r} fill="#FFF8E8" stroke={N} strokeWidth={5} />
        {cung(-110, -35, '#8ED0C6')}
        {cung(-35, 35, '#F3DC97')}
        {cung(35, 110, '#E8A877')}
        <g transform={`rotate(${-110 + 220 * clamp01(kim)})`}>
          <path d={`M 0 ${r * 0.1} L 0 ${-r * 0.62}`} stroke={N} strokeWidth={r * 0.075 + 1} strokeLinecap="round" />
        </g>
        <circle r={r * 0.1} fill={N} />
      </g>
    </g>
  );
};

/* ============================ Trái tim ============================ */
export const TraiTim = ({x, y, s = 1, t = 0, op = 1}: {x: number; y: number; s?: number; t?: number; op?: number}) => {
  const th = 1 + 0.015 * Math.sin(t * 1.6);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * th})`} opacity={op}>
      <path d="M 0 0 C -70 -52 -84 -98 -48 -118 C -22 -132 -4 -118 0 -100 C 4 -118 22 -132 48 -118 C 84 -98 70 -52 0 0 Z" fill="#EBB1A8" stroke={N} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -50 -98 Q -44 -112 -28 -112" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

/* ============================ Đôi giày ============================ */
const GIAY = 'M -58 0 H 54 Q 66 0 64 -12 Q 60 -24 44 -26 L 20 -30 Q 6 -34 -2 -48 Q -8 -62 -22 -62 H -44 Q -56 -60 -58 -44 Z';
export const DoiGiay = ({x, y, s = 1, goc = 0, op = 1}: {x: number; y: number; s?: number; goc?: number; op?: number}) => (
  <g transform={`translate(${x} ${y}) rotate(${goc}) scale(${s})`} opacity={op}>
    {[
      [-72, 0],
      [76, -4],
    ].map(([dx, dy], i) => (
      <g key={i} transform={`translate(${dx} ${dy})`}>
        <path d={GIAY} fill="#9FD2C8" stroke={N} strokeWidth={4} strokeLinejoin="round" />
        <path d="M -60 -2 H 60" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.85} />
        <path d="M -62 0 H 58" stroke={N} strokeWidth={3} strokeLinecap="round" />
        {[-6, 6, 18].map((u) => (
          <path key={u} d={`M ${u - 6} ${-46 + (u + 6) * 0.5} l 12 8`} stroke="#fff" strokeWidth={3.5} strokeLinecap="round" />
        ))}
      </g>
    ))}
  </g>
);

/* ============================ Rau và cá ============================ */
export const RauCa = ({x, y, s = 1, op = 1}: {x: number; y: number; s?: number; op?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    {/* cá: thân bầu, đuôi, vây; không mắt */}
    <g transform="translate(46 -34)">
      <path d="M -64 0 C -40 -34 20 -34 46 0 C 20 34 -40 34 -64 0 Z" fill="#9FC1DD" stroke={N} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 46 0 L 78 -26 L 70 0 L 78 26 Z" fill="#9FC1DD" stroke={N} strokeWidth={4} strokeLinejoin="round" />
      <path d="M -36 -4 Q -28 8 -36 20" fill="none" stroke={N} strokeWidth={3} strokeLinecap="round" />
      <path d="M -14 -12 Q 6 -2 -10 14 M 10 -10 Q 28 0 12 14" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
    </g>
    {/* lá rau */}
    <g transform="translate(-72 -6)">
      <path d="M 0 0 C -42 -20 -40 -82 8 -104 C 52 -76 46 -20 0 0 Z" fill="#8FCB9B" stroke={N} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 0 0 V -88 M 0 -30 L -22 -54 M 0 -50 L 22 -72" fill="none" stroke={N} strokeWidth={2.8} strokeLinecap="round" opacity={0.7} />
    </g>
  </g>
);

/* ============================ Hộp thực phẩm trơn, ly trơn ============================ */
export const HopThucPhamTron = ({x, y, s = 1, op = 1}: {x: number; y: number; s?: number; op?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <rect x={-52} y={-86} width={104} height={86} rx={8} fill="#E9DCC3" stroke={N} strokeWidth={4.5} />
    <path d="M -52 -62 H 52" stroke={N} strokeWidth={3} />
    <path d="M -34 -86 L -26 -100 H 26 L 34 -86" fill="#F1E6D0" stroke={N} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-30} y={-48} width={60} height={26} rx={5} fill="#fff" fillOpacity={0.55} stroke={N} strokeWidth={2.5} />
  </g>
);

export const LyTron = ({x, y, s = 1, op = 1}: {x: number; y: number; s?: number; op?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M 8 -108 L 22 -150 L 44 -158" fill="none" stroke={N} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 8 -108 L 22 -150 L 44 -158" fill="none" stroke="#F3DC97" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -40 -118 H 40 L 32 0 H -32 Z" fill="#F0E3D0" stroke={N} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M -37 -82 H 37 L 32 0 H -32 Z" fill="#E8C9A0" opacity={0.85} />
    <path d="M -46 -118 H 46" stroke={N} strokeWidth={6} strokeLinecap="round" />
    <path d="M -24 -104 L -20 -50" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
  </g>
);

/* ============================ Áo gile nét mực (thay hình cơ thể) ============================ */
export const AoGile = ({x, y, s = 1, op = 1, diem = 0}: {x: number; y: number; s?: number; op?: number; diem?: number}) => {
  const d = smooth(clamp01(diem));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
      <path d="M -40 -290 L -80 -274 Q -96 -232 -82 -192 Q -74 -172 -84 -150 L -92 0 H 92 L 84 -150 Q 74 -172 82 -192 Q 96 -232 80 -274 L 40 -290 L 0 -232 Z" fill="#C7D6E4" stroke={N} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 0 -232 V 0" stroke={N} strokeWidth={3} strokeDasharray="3 0" opacity={0.7} />
      {[-190, -140, -90, -40].map((cy) => (
        <circle key={cy} cx={9} cy={cy} r={5.5} fill="#fff" stroke={N} strokeWidth={2.5} />
      ))}
      <path d="M -66 -262 Q -76 -232 -64 -200" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} />
      {d > 0.01 && (
        <g opacity={d}>
          <circle cx={-44} cy={-176} r={38} fill="#FFE9A8" opacity={0.55} />
          <circle cx={-44} cy={-176} r={22} fill="#FFE9A8" stroke="#E6B84A" strokeWidth={3} />
        </g>
      )}
    </g>
  );
};

/* ============================ Kính hiển vi ============================ */
export const KinhHienVi = ({x, y, s = 1, op = 1}: {x: number; y: number; s?: number; op?: number}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}>
    <path d="M 46 -20 C 92 -64 92 -148 20 -196" fill="none" stroke={N} strokeWidth={26} strokeLinecap="round" />
    <path d="M 46 -20 C 92 -64 92 -148 20 -196" fill="none" stroke="#9FB3C8" strokeWidth={17} strokeLinecap="round" />
    <rect x={-78} y={-24} width={156} height={24} rx={11} fill="#9FB3C8" stroke={N} strokeWidth={5} />
    <rect x={-17} y={-228} width={34} height={112} rx={9} fill="#B4C6D8" stroke={N} strokeWidth={5} />
    <rect x={-11} y={-252} width={22} height={26} rx={5} fill="#9FB3C8" stroke={N} strokeWidth={4} />
    <rect x={-9} y={-118} width={18} height={26} rx={4} fill="#8497AC" stroke={N} strokeWidth={4} />
    <rect x={-62} y={-72} width={124} height={12} rx={5} fill="#CFC4B0" stroke={N} strokeWidth={4} />
    <rect x={-30} y={-80} width={60} height={9} rx={2} fill={MAU_MO.kinh} stroke={N} strokeWidth={2.5} />
    <circle cx={0} cy={-76} r={4.5} fill="#F0D6CF" stroke="#C98C80" strokeWidth={2} />
    <path d="M -10 -218 V -150" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.5} />
  </g>
);

/* ============================ Vòng thị trường (mẫu mô) ============================ */
export const VongThiTruong = ({x, y, r = 150, mo = 0.5, viem = 0, t = 0, op = 1}: {x: number; y: number; r?: number; mo?: number; viem?: number; t?: number; op?: number}) => {
  const c = r * 0.23; // bán kính tế bào
  const dx = c * 1.86;
  const dy = c * 1.62;
  const o: {cx: number; cy: number; k: number}[] = [];
  for (let j = -6; j <= 6; j++)
    for (let i = -6; i <= 6; i++) {
      const cx = i * dx + (j % 2 ? dx / 2 : 0);
      const cy = j * dy;
      if (Math.hypot(cx, cy) + c * 0.95 < r - 6) o.push({cx, cy, k: (i + 9) * 31 + (j + 9)});
    }
  const v = clamp01(viem);
  return (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      <circle r={r} fill="#F7E7E1" />
      {o.map((p) => {
        const n = Math.floor(clamp01(mo) * 3 + bam(p.k, 1) * 0.99);
        return (
          <g key={p.k}>
            <circle cx={p.cx} cy={p.cy} r={c} fill={tron('#F0D6CF', '#F0C9A8', v * bam(p.k, 5))} stroke="#C98C80" strokeWidth={2.5} />
            <circle cx={p.cx + c * 0.3} cy={p.cy - c * 0.28} r={c * 0.2} fill="#C98C80" opacity={0.7} />
            {Array.from({length: n}, (_, q) => (
              <HatMo key={q} x={p.cx - c * 0.35 + q * c * 0.34 + Math.sin(t * 0.7 + p.k + q) * 1.2} y={p.cy + c * 0.3 - (q % 2) * c * 0.28} r={c * 0.17} />
            ))}
          </g>
        );
      })}
      {v > 0.01 && <ellipse cx={r * 0.25} cy={r * 0.1} rx={r * 0.34} ry={r * 0.26} fill={MAU_MO.quang} opacity={0.16 * v} />}
      <circle r={r} fill="none" stroke={N} strokeWidth={8} />
      <circle r={r - 7} fill="none" stroke="#fff" strokeWidth={3} opacity={0.35} />
    </g>
  );
};
