/* Bộ vật riêng của khe A (Chương 0 và 1): đồ nội thất phòng khách, biểu tượng nét (đầu dò siêu âm, ống nghiệm, đĩa ăn, giày, ly rượu bị cấm...),
   người nhỏ dạng ký hiệu, thẻ tên treo dây, tế bào gan có giọt mỡ, quả địa cầu. Mọi vật vẽ quanh gốc (0, 0) (trừ khi ghi khác), đặt bằng <g transform>.
   Biểu tượng vẽ trong hộp -50..50 để vừa TheThongTin (ve-giau.tsx). Không mặt trên cơ quan. Chữ hiển thị lấy từ chu-a.ts. */
import type {ReactNode} from 'react';
import {CAM, DO, FONT, NAVY, XANH_LA, nay} from './ve-chung';
import {Bong, ngau} from './ve-giau';
import {GanVe} from './vat-gan-2d';

/* ---------- nội thất ---------- */
/** Thảm hình elip dưới chân người (gốc giữa thảm) */
export const Tham = ({w = 900, h = 70, mau = '#e9b8a0', vien = '#d99a80'}: {w?: number; h?: number; mau?: string; vien?: string}) => (
  <g>
    <ellipse cx={0} cy={6} rx={w / 2} ry={h / 2} fill="#3a2614" opacity={0.1} />
    <ellipse cx={0} cy={0} rx={w / 2} ry={h / 2} fill={mau} />
    <ellipse cx={0} cy={0} rx={w / 2 - 22} ry={h / 2 - 8} fill="none" stroke={vien} strokeWidth={4} strokeDasharray="14 10" />
    <ellipse cx={0} cy={0} rx={w / 2 - 70} ry={h / 2 - 20} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={3} />
  </g>
);

/** Bình hoa trên bàn nhỏ; gốc ở chân bàn. Hoa đung đưa theo t. */
export const BanHoa = ({t = 0, s = 1}: {t?: number; s?: number}) => (
  <g transform={`scale(${s})`}>
    <Bong x={0} y={4} rx={70} ry={12} />
    <rect x={-52} y={-190} width={104} height={14} rx={7} fill="#b9834f" />
    <path d="M -40 -176 L -34 0 M 40 -176 L 34 0" stroke="#a5703f" strokeWidth={12} strokeLinecap="round" />
    <rect x={-46} y={-96} width={92} height={8} rx={4} fill="#a5703f" />
    {/* bình */}
    <path d="M -22 -190 C -40 -226, -34 -246, -16 -254 L 16 -254 C 34 -246, 40 -226, 22 -190 Z" fill="#8fb3d9" />
    <path d="M -22 -190 C -36 -222, -32 -240, -20 -248" stroke="#fff" strokeOpacity={0.5} strokeWidth={6} fill="none" strokeLinecap="round" />
    {[-1, 0, 1].map((i) => {
      const sw = 6 * Math.sin(t * 1.1 + i * 1.7);
      const x = i * 34 + sw;
      return (
        <g key={i}>
          <path d={`M ${i * 6} -252 Q ${i * 14 + sw / 2} -300 ${x} ${-330 - 14 * (i === 0 ? 1 : 0)}`} stroke="#5f9a5a" strokeWidth={6} fill="none" strokeLinecap="round" />
          <g transform={`translate(${x} ${-330 - 14 * (i === 0 ? 1 : 0)})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx={0} cy={-16} rx={9} ry={15} fill={i === 0 ? '#f6a8a0' : i === 1 ? '#f6d06a' : '#fff'} transform={`rotate(${a})`} />
            ))}
            <circle r={8} fill="#e9a45a" />
          </g>
        </g>
      );
    })}
  </g>
);

/** Kệ sách đứng, gốc ở giữa chân kệ (rộng w, cao h) */
export const KeSach = ({w = 300, h = 440}: {w?: number; h?: number}) => {
  const mau = ['#d98c6c', '#8fb3d9', '#f0c777', '#9cc68f', '#c9a2d6', '#e9a08f'];
  const hang = 4;
  const hh = (h - 40) / hang;
  return (
    <g transform={`translate(${-w / 2} ${-h})`}>
      <Bong x={w / 2} y={h + 4} rx={w * 0.6} ry={14} />
      <rect x={0} y={0} width={w} height={h} rx={10} fill="#b9834f" />
      <rect x={10} y={10} width={w - 20} height={h - 20} rx={6} fill="#8a6a4a" />
      {Array.from({length: hang}, (_, r) => {
        const y0 = 10 + r * hh;
        let x = 20;
        const libros: ReactNode[] = [];
        for (let i = 0; i < 9 && x < w - 40; i++) {
          const bw = 18 + Math.floor(ngau(r * 11 + i) * 16);
          const bh = hh - 26 - Math.floor(ngau(r * 7 + i + 3) * 22);
          libros.push(<rect key={i} x={x} y={y0 + hh - 10 - bh} width={bw} height={bh} rx={3} fill={mau[(r * 3 + i) % mau.length]} />);
          libros.push(<rect key={`g${i}`} x={x + 3} y={y0 + hh - 10 - bh + 10} width={bw - 6} height={5} fill="#fff" opacity={0.45} />);
          x += bw + 4;
        }
        return (
          <g key={r}>
            {libros}
            <rect x={10} y={y0 + hh - 10} width={w - 20} height={10} fill="#b9834f" />
          </g>
        );
      })}
    </g>
  );
};

/** Sofa nhìn từ trước, gốc giữa đáy */
export const Sofa = ({w = 640, mau = '#7fa7a0'}: {w?: number; mau?: string}) => (
  <g>
    <Bong x={0} y={4} rx={w * 0.56} ry={18} />
    <rect x={-w / 2 + 20} y={-190} width={w - 40} height={130} rx={42} fill={mau} />
    <rect x={-w / 2 + 20} y={-190} width={w - 40} height={40} rx={20} fill="#fff" opacity={0.14} />
    <rect x={-w / 2} y={-112} width={70} height={106} rx={30} fill={mau} />
    <rect x={w / 2 - 70} y={-112} width={70} height={106} rx={30} fill={mau} />
    <rect x={-w / 2 + 60} y={-100} width={w - 120} height={80} rx={26} fill={mau} />
    <rect x={-w / 2 + 60} y={-100} width={w - 120} height={80} rx={26} fill="#000" opacity={0.08} />
    <path d={`M 0 -100 V -20`} stroke="#000" strokeOpacity={0.14} strokeWidth={4} />
    <rect x={-w / 2 + 16} y={-8} width={16} height={22} rx={5} fill="#7a5a3a" />
    <rect x={w / 2 - 32} y={-8} width={16} height={22} rx={5} fill="#7a5a3a" />
    <g transform={`translate(${-w * 0.26} -150) rotate(-10)`}>
      <rect x={-34} y={-34} width={68} height={68} rx={16} fill="#f0c777" />
      <path d="M -20 -16 H 20 M -20 0 H 20 M -20 16 H 20" stroke="#fff" strokeOpacity={0.5} strokeWidth={5} strokeLinecap="round" />
    </g>
  </g>
);

/* ---------- người ký hiệu ---------- */
/** Người nhỏ dạng ký hiệu (đầu tròn, thân bo), cao ~100 ở s = 1, gốc giữa hai chân */
export const NguoiKyHieu = ({s = 1, mau = '#9fb4cc', vien = '#7f95b0', sang = 0}: {s?: number; mau?: string; vien?: string; sang?: number}) => (
  <g transform={`scale(${s})`}>
    {sang > 0 && <circle cx={0} cy={-52} r={70} fill="url(#vg-hao-quang)" opacity={sang} />}
    <path d="M -24 0 L -24 -34 C -24 -62, 24 -62, 24 -34 L 24 0 Z" fill={mau} stroke={vien} strokeWidth={3} strokeLinejoin="round" />
    <circle cx={0} cy={-78} r={19} fill={mau} stroke={vien} strokeWidth={3} />
  </g>
);

/* ---------- biểu tượng nét (hộp -50..50) ---------- */
export const IconDauDo = ({s = 1, mau = NAVY}: {s?: number; mau?: string}) => (
  <g transform={`scale(${s})`}>
    <rect x={-11} y={-46} width={22} height={52} rx={9} fill={mau} />
    <path d="M -26 8 H 26 C 28 22 22 30 0 30 C -22 30 -28 22 -26 8 Z" fill={mau} />
    <rect x={-6} y={-40} width={5} height={30} rx={2.5} fill="#fff" opacity={0.3} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${-14 - i * 6} ${38 + i * 6} Q 0 ${45 + i * 6} ${14 + i * 6} ${38 + i * 6}`} stroke={CAM} strokeWidth={4} strokeLinecap="round" fill="none" opacity={1 - i * 0.25} />
    ))}
  </g>
);

export const IconOngNghiem = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s}) rotate(22)`}>
    <rect x={-13} y={-42} width={26} height={84} rx={13} fill="#eaf4fa" stroke={NAVY} strokeWidth={4} />
    <path d="M -13 -2 H 13 V 28 a 13 13 0 0 1 -26 0 Z" fill={DO} />
    <rect x={-17} y={-48} width={34} height={9} rx={4.5} fill={NAVY} />
    <path d="M -6 -30 V -10" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
  </g>
);

export const IconDiaAn = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={4} rx={40} ry={8} fill="#3a2614" opacity={0.12} />
    <circle cx={0} cy={-2} r={38} fill="#fff" stroke="#d9c4a2" strokeWidth={4} />
    <circle cx={0} cy={-2} r={26} fill="#fff8ec" stroke="#eadcc0" strokeWidth={3} />
    <path d="M -16 6 C -18 -12, 2 -20, 12 -10 C 20 -4, 18 8, 8 10 Z" fill="#7fb36f" />
    <path d="M -8 2 C -4 -6, 4 -8, 8 -4" stroke="#5f9a5a" strokeWidth={3} fill="none" strokeLinecap="round" />
    <circle cx={12} cy={-14} r={7} fill="#f2a24a" />
    <circle cx={-12} cy={-16} r={6} fill="#e9645a" />
  </g>
);

export const IconGiay = ({s = 1, mau = CAM}: {s?: number; mau?: string}) => (
  <g transform={`scale(${s})`}>
    <path d="M -42 14 L -42 -6 C -30 -8 -22 -18 -18 -32 L -2 -32 C 0 -18 14 -10 30 -8 C 42 -6 46 4 46 14 Z" fill={mau} />
    <path d="M -42 14 H 46 V 24 H -42 Z" fill="#fff" stroke="#d9c4a2" strokeWidth={3} />
    <path d="M -20 -20 L -6 -10 M -12 -26 L 2 -16 M -4 -30 L 8 -22" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    <path d="M -42 -6 C -30 -8 -22 -18 -18 -32" stroke="#000" strokeOpacity={0.15} strokeWidth={3} fill="none" />
  </g>
);

export const IconTich = ({s = 1, mau = XANH_LA}: {s?: number; mau?: string}) => (
  <g transform={`scale(${s})`}>
    <circle r={38} fill={mau} />
    <path d="M -18 0 L -5 14 L 20 -14" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const IconLyRuou = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -22 -40 H 22 C 24 -12 16 6 0 8 C -16 6 -24 -12 -22 -40 Z" fill="#f3d6dc" stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -21 -22 H 21 C 20 -8 14 4 0 6 C -14 4 -20 -8 -21 -22 Z" fill="#c9546a" opacity={0.85} />
    <path d="M 0 8 V 34 M -16 36 H 16" stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
    <circle r={44} fill="none" stroke={DO} strokeWidth={6} />
    <path d="M -31 -31 L 31 31" stroke={DO} strokeWidth={6} strokeLinecap="round" />
  </g>
);

export const IconGiotMau = ({s = 1, mo = false}: {s?: number; mo?: boolean}) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 -42 C 24 -12 32 4 32 16 C 32 34 18 44 0 44 C -18 44 -32 34 -32 16 C -32 4 -24 -12 0 -42 Z" fill={DO} />
    <path d="M -14 -4 C -20 8 -20 18 -14 26" stroke="#fff" strokeOpacity={0.5} strokeWidth={5} fill="none" strokeLinecap="round" />
    {mo && [[-6, 18], [8, 8], [8, 28], [-8, 2]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7 - (i % 2)} fill="#f6d06a" stroke="#fff" strokeWidth={2} />)}
  </g>
);

export const IconTieuDuong = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <g transform="translate(-16 -6) scale(0.8)">
      <IconGiotMau />
    </g>
    <g transform="translate(22 12)">
      <rect x={-18} y={-30} width={36} height={60} rx={9} fill={NAVY} />
      <rect x={-12} y={-24} width={24} height={20} rx={4} fill="#cfe6f5" />
      <circle cx={0} cy={10} r={7} fill={CAM} />
    </g>
  </g>
);

export const IconBeoBung = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={4} rx={40} ry={36} fill="#f4cfae" stroke="#d9a47c" strokeWidth={4} />
    <path d="M -28 -18 C -10 -30, 10 -30, 28 -18" stroke="#fff" strokeOpacity={0.5} strokeWidth={5} fill="none" strokeLinecap="round" />
    <circle cx={0} cy={6} r={4} fill="#d9a47c" />
    <path d="M -46 12 C -30 26, 30 26, 46 12 L 46 24 C 30 38, -30 38, -46 24 Z" fill="#f6d06a" stroke="#c9a22c" strokeWidth={3} strokeLinejoin="round" />
    {[-36, -24, -12, 0, 12, 24, 36].map((x) => (
      <path key={x} d={`M ${x} ${22 + 6 * (1 - (x / 46) ** 2) } v 6`} stroke="#8a6a20" strokeWidth={2.5} />
    ))}
    <path d="M 46 18 H 62" stroke="#c9a22c" strokeWidth={7} strokeLinecap="round" />
  </g>
);

export const IconHuyetAp = ({s = 1, t = 0}: {s?: number; t?: number}) => (
  <g transform={`scale(${s})`}>
    <circle r={38} fill="#fff" stroke={NAVY} strokeWidth={5} />
    <path d="M -30 12 A 32 32 0 0 1 -12 -28" stroke={XANH_LA} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M -12 -28 A 32 32 0 0 1 14 -28" stroke="#f0c777" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M 14 -28 A 32 32 0 0 1 30 12" stroke={DO} strokeWidth={8} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${40 + 4 * Math.sin(t * 3)})`}>
      <path d="M 0 0 L 0 -28" stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
    </g>
    <circle r={6} fill={NAVY} />
    <path d="M -22 40 Q 0 52 22 40" stroke={NAVY} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

export const IconCuonSach = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-36} y={-34} width={72} height={68} rx={8} fill="#fff" stroke={NAVY} strokeWidth={4} />
    {[-16, -2, 12, 26].map((y) => (
      <path key={y} d={`M -24 ${y} H 24`} stroke="#c9d6e4" strokeWidth={5} strokeLinecap="round" />
    ))}
  </g>
);

export const IconKinhLup = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <circle cx={-6} cy={-6} r={26} fill="#eaf6ff" fillOpacity={0.75} stroke={NAVY} strokeWidth={7} />
    <path d="M 14 14 L 40 40" stroke={NAVY} strokeWidth={10} strokeLinecap="round" />
    <path d="M -22 -12 A 18 18 0 0 1 -8 -22" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

export const IconLich = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <rect x={-38} y={-34} width={76} height={72} rx={10} fill="#fff" stroke={NAVY} strokeWidth={4} />
    <path d="M -38 -34 H 38 V -14 H -38 Z" fill={DO} />
    <path d="M -20 -42 V -26 M 20 -42 V -26" stroke={NAVY} strokeWidth={6} strokeLinecap="round" />
    <path d="M -22 4 L -8 18 L 20 -6" fill="none" stroke={XANH_LA} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const IconTim = ({s = 1, mau = DO}: {s?: number; mau?: string}) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 30 C -52 -6 -34 -46 0 -20 C 34 -46 52 -6 0 30 Z" fill={mau} />
    <path d="M -22 -18 C -30 -12 -30 -2 -24 6" stroke="#fff" strokeOpacity={0.55} strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

export const IconOngNghe = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M -22 -42 V -14 C -22 8 -4 8 -4 -14 V -42" stroke={NAVY} strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M -13 6 V 20 C -13 38 22 38 22 16" stroke={NAVY} strokeWidth={6} fill="none" strokeLinecap="round" />
    <circle cx={22} cy={10} r={13} fill={CAM} stroke={NAVY} strokeWidth={5} />
    <circle cx={-22} cy={-44} r={5} fill={NAVY} />
    <circle cx={-4} cy={-44} r={5} fill={NAVY} />
  </g>
);

export const IconChuong = ({s = 1}: {s?: number}) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 -36 C 22 -36 26 -14 26 0 C 26 14 34 20 36 26 H -36 C -34 20 -26 14 -26 0 C -26 -14 -22 -36 0 -36 Z" fill="#fff" />
    <circle cx={0} cy={34} r={9} fill="#fff" />
    <circle cx={0} cy={-42} r={5} fill="#fff" />
  </g>
);

/** Quả địa cầu đơn giản (hộp -50..50) */
export const IconDiaCau = ({s = 1, t = 0}: {s?: number; t?: number}) => (
  <g transform={`scale(${s})`}>
    <defs>
      <clipPath id="dc-cat">
        <circle r={40} />
      </clipPath>
    </defs>
    <circle r={40} fill="#bfe0f2" stroke={NAVY} strokeWidth={4} />
    <g clipPath="url(#dc-cat)">
      <g transform={`translate(${((t * 10) % 80) - 40} 0)`}>
        {[-80, 0, 80].map((dx) => (
          <g key={dx} transform={`translate(${dx} 0)`}>
            <path d="M -30 -14 C -18 -30, 4 -26, 8 -12 C 12 -2, -4 6, -10 18 C -18 30, -32 10, -30 -14 Z" fill="#9cc68f" />
            <path d="M 18 4 C 28 -6, 40 4, 36 18 C 32 30, 20 26, 18 4 Z" fill="#9cc68f" />
          </g>
        ))}
      </g>
      <ellipse cx={-14} cy={-16} rx={14} ry={22} fill="#fff" opacity={0.25} transform="rotate(-30)" />
    </g>
    <circle r={40} fill="none" stroke={NAVY} strokeWidth={4} />
  </g>
);

/* ---------- thẻ tên treo dây (c1-3) ---------- */
/** Thẻ tên treo trên dây, gốc ở TÂM-TRÊN thẻ (điểm treo); thân thẻ rộng w, cao h; dây kéo lên tới y = -daiDay. Lắc nhẹ theo t. */
export const TheTenTreo = ({t, at, w = 620, h = 540, band, bandChu, xoay = 0, daiDay = 220, children}: {t: number; at: number; w?: number; h?: number; band: string; bandChu: string; xoay?: number; daiDay?: number; children?: ReactNode}) => {
  const p = Math.max(0, Math.min(1, (t - at) / 0.6));
  if (p <= 0) return null;
  const roi = nay(t, at, 0.7);
  const lac = xoay + 1.6 * Math.sin(t * 1.3 + w) * (p < 1 ? 1 : 1);
  return (
    <g opacity={Math.min(1, p * 2)} transform={`translate(0 ${-(1 - roi) * 260})`}>
      <g transform={`rotate(${lac} 0 ${-daiDay})`}>
        <path d={`M -34 ${-daiDay} L -8 -14 M 34 ${-daiDay} L 8 -14`} stroke="#8a6a4a" strokeWidth={9} strokeLinecap="round" />
        {/* kẹp */}
        <rect x={-44} y={-30} width={88} height={34} rx={12} fill="#9aa7b5" stroke="#6f7f90" strokeWidth={3} />
        <rect x={-14} y={-12} width={28} height={10} rx={5} fill="#6f7f90" />
        {/* bóng và thân thẻ */}
        <rect x={-w / 2 + 10} y={26} width={w} height={h} rx={40} fill="#3a2614" opacity={0.14} />
        <rect x={-w / 2} y={10} width={w} height={h} rx={40} fill="#fffdf8" stroke="#e7d6b8" strokeWidth={5} />
        <path d={`M ${-w / 2} 50 Q ${-w / 2} 10 ${-w / 2 + 40} 10 H ${w / 2 - 40} Q ${w / 2} 10 ${w / 2} 50 V 112 H ${-w / 2} Z`} fill={band} />
        <path d={`M ${-w / 2} 50 Q ${-w / 2} 10 ${-w / 2 + 40} 10 H ${w / 2 - 40} Q ${w / 2} 10 ${w / 2} 50 V 40 H ${-w / 2} Z`} fill="url(#vg-sang)" opacity={0.5} />
        <text x={0} y={62} textAnchor="middle" dominantBaseline="central" fontFamily={FONT} fontWeight={900} fontSize={52} fill="#fff">
          {bandChu}
        </text>
        {children}
      </g>
    </g>
  );
};

/* ---------- tế bào gan có giọt mỡ (c1-1) ---------- */
/** Tế bào gan nhìn cắt ngang: viền mềm, nhân, giọt mỡ vàng to dần và nhiều dần theo u (0..1). Không mặt. Rộng ~ 360. */
export const TeBaoMo = ({u, t = 0}: {u: number; t?: number}) => {
  const giot = [
    [-90, -60, 1], [70, -80, 0.9], [100, 20, 1.1], [-110, 40, 0.8], [10, 70, 1], [-30, -10, 0.7], [60, -20, 0.6],
    [-60, 90, 0.7], [110, 90, 0.6], [-20, -90, 0.6], [30, 20, 0.6], [-100, -10, 0.55],
  ];
  return (
    <g>
      <path d="M -150 -30 C -160 -110, -60 -150, 20 -142 C 110 -136, 160 -90, 154 -10 C 160 70, 110 140, 20 140 C -70 146, -150 110, -150 -30 Z" fill="#f7d3c8" stroke="#d9988a" strokeWidth={6} />
      <path d="M -130 -50 C -128 -100, -70 -128, -10 -126" stroke="#fff" strokeOpacity={0.55} strokeWidth={8} fill="none" strokeLinecap="round" />
      <ellipse cx={-4} cy={0} rx={50} ry={42} fill="#c9a2d6" stroke="#a37fb3" strokeWidth={5} />
      <ellipse cx={-14} cy={-10} rx={16} ry={12} fill="#fff" opacity={0.3} />
      {giot.map(([x, y, r], i) => {
        const an = Math.max(0, Math.min(1, u * 1.35 - i * 0.07));
        if (an <= 0) return null;
        const rad = 30 * (r as number) * (0.45 + 0.55 * an) * (1 + 0.03 * Math.sin(t * 2 + i));
        return (
          <g key={i} transform={`translate(${x} ${y})`} opacity={Math.min(1, an * 2)}>
            <circle r={rad} fill="#f3c74a" stroke="#d9a62c" strokeWidth={3} />
            <ellipse cx={-rad * 0.3} cy={-rad * 0.35} rx={rad * 0.3} ry={rad * 0.18} fill="#fff" opacity={0.6} transform={`rotate(-30 ${-rad * 0.3} ${-rad * 0.35})`} />
          </g>
        );
      })}
    </g>
  );
};

/** Lưới người: mảng vị trí (cột, hàng) -> toạ độ */
export const OLuoi = ({cot, hang, x0, y0, bx, by}: {cot: number; hang: number; x0: number; y0: number; bx: number; by: number}) =>
  Array.from({length: cot * hang}, (_, i) => ({i, x: x0 + (i % cot) * bx, y: y0 + Math.floor(i / cot) * by}));

/** Gan 2D nhỏ làm biểu tượng (hộp ~ 100): GanVe thu nhỏ */
export const IconGan = ({s = 0.24, mo = 0, sang = 0}: {s?: number; mo?: number; sang?: number}) => <GanVe s={s} mo={mo} sang={sang} />;
