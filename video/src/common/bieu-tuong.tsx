/* Bộ biểu tượng nét đơn giản (SVG 64x64, nét `currentColor`) dùng cho thẻ 2D của khuôn lai ảnh AI: lưới biểu tượng, danh sách, hàng người.
   Dùng: <BieuTuong ten="lich" size={96} color="#FFB347" />. Thêm biểu tượng mới: thêm một khoá vào ICONS (nét vẽ trong khung 0..64). */
import type {ReactNode} from 'react';
import {ICONS_THEM} from './bieu-tuong-them';

const ICONS: Record<string, ReactNode> = {
  ...ICONS_THEM,
  // --- chung ---
  tick: <path d="M14 34 L27 46 L51 18" />,
  dauHoi: (
    <>
      <path d="M22 24 Q22 12 32 12 Q44 12 44 23 Q44 30 34 35 Q32 37 32 42" />
      <circle cx="32" cy="53" r="2.5" fill="currentColor" />
    </>
  ),
  lich: (
    <>
      <rect x="9" y="14" width="46" height="42" rx="6" />
      <path d="M9 26 H55 M21 8 V19 M43 8 V19" />
      <path d="M20 36 H26 M30 36 H36 M40 36 H46 M20 46 H26 M30 46 H36" />
    </>
  ),
  dongHoCat: (
    <>
      <path d="M16 8 H48 M16 56 H48" />
      <path d="M20 8 C20 26 32 28 32 32 C32 36 20 38 20 56 M44 8 C44 26 32 28 32 32 C32 36 44 38 44 56" />
      <path d="M24 50 H40" />
    </>
  ),
  // --- người, y tế ---
  nguoi: (
    <>
      <circle cx="32" cy="16" r="9" />
      <path d="M14 56 V40 Q14 30 24 30 H40 Q50 30 50 40 V56" />
    </>
  ),
  nguoiLeoDoc: (
    <>
      <circle cx="30" cy="12" r="6" />
      <path d="M30 20 L36 34 L28 44 L30 58 M36 34 L48 30 M30 24 L18 34 M28 44 L14 54" />
      <path d="M6 58 H58 L52 42" />
    </>
  ),
  bacSi: (
    <>
      <path d="M18 8 V26 Q18 38 28 38 Q38 38 38 26 V8" />
      <path d="M28 38 V44 Q28 54 40 54 Q50 54 50 44" />
      <circle cx="50" cy="38" r="6" />
    </>
  ),
  bangHoi: (
    <>
      <rect x="12" y="10" width="40" height="48" rx="5" />
      <path d="M24 6 H40 V14 H24 Z" />
      <path d="M20 26 H44 M20 36 H44 M20 46 H34" />
    </>
  ),
  ongTiem: (
    <>
      <path d="M40 8 L56 24 M44 14 L22 36 L18 52 L34 48 L56 26 M12 58 L22 48 M30 28 L36 34 M24 34 L30 40" />
    </>
  ),
  // --- phổi, hô hấp ---
  phoi: (
    <>
      <path d="M32 8 V30 M32 30 L22 38 M32 30 L42 38" />
      <path d="M26 20 Q8 24 8 46 Q8 56 16 56 Q24 56 24 44 V24" />
      <path d="M38 20 Q56 24 56 46 Q56 56 48 56 Q40 56 40 44 V24" />
    </>
  ),
  hoDai: (
    <>
      <path d="M8 24 H28 M8 34 H34 M8 44 H28" />
      <path d="M40 16 Q54 16 54 32 Q54 48 40 48" />
      <circle cx="48" cy="32" r="2" fill="currentColor" />
    </>
  ),
  khoKhe: (
    <>
      <path d="M6 22 Q16 14 26 22 T46 22 T58 20 M6 34 Q16 26 26 34 T46 34 T58 32 M6 46 Q16 38 26 46 T46 46 T58 44" />
    </>
  ),
  nhiemTrung: (
    <>
      <circle cx="32" cy="32" r="12" />
      <path d="M32 6 V16 M32 48 V58 M6 32 H16 M48 32 H58 M14 14 L21 21 M43 43 L50 50 M50 14 L43 21 M21 43 L14 50" />
      <circle cx="28" cy="30" r="2" fill="currentColor" />
      <circle cx="37" cy="35" r="2" fill="currentColor" />
    </>
  ),
  xQuang: (
    <>
      <rect x="8" y="8" width="48" height="48" rx="5" />
      <path d="M32 16 V34 M32 34 L24 40 M32 34 L40 40 M24 24 Q14 28 14 42 Q14 48 20 48 Q26 48 26 40 V28 M40 24 Q50 28 50 42 Q50 48 44 48 Q38 48 38 40 V28" />
    </>
  ),
  latCat: (
    <>
      <circle cx="32" cy="32" r="22" />
      <circle cx="32" cy="32" r="12" />
      <path d="M32 10 V20 M32 44 V54 M10 32 H20 M44 32 H54" />
    </>
  ),
  doHoHap: (
    <>
      <path d="M8 44 A24 24 0 0 1 56 44" />
      <path d="M32 44 L44 26" />
      <circle cx="32" cy="44" r="4" fill="currentColor" />
      <path d="M12 44 H8 M56 44 H52 M32 20 V24" />
    </>
  ),
  // --- thuốc lá, khói, lửa ---
  thuocLa: (
    <>
      <rect x="6" y="38" width="38" height="9" rx="2" />
      <path d="M32 38 V47" />
      <rect x="44" y="38" width="12" height="9" rx="2" fill="currentColor" />
      <path d="M50 30 Q44 24 50 18 Q56 12 50 6" />
    </>
  ),
  khoi: (
    <>
      <path d="M12 54 Q4 44 14 38 Q12 26 26 26 Q30 14 42 20 Q54 20 52 32 Q60 40 50 48 Q48 54 40 54 Z" />
      <path d="M24 44 Q28 38 34 44" />
    </>
  ),
  lua: (
    <>
      <path d="M32 6 C34 18 48 24 48 40 C48 51 41 58 32 58 C23 58 16 51 16 40 C16 32 22 28 24 20 C28 24 28 28 30 28 C34 22 30 14 32 6 Z" />
      <path d="M32 58 C27 58 24 54 24 49 C24 43 30 41 32 36 C34 41 40 43 40 49 C40 54 37 58 32 58 Z" />
    </>
  ),
  binhOxy: (
    <>
      <rect x="20" y="16" width="24" height="42" rx="10" />
      <path d="M26 16 V10 H38 V16 M32 10 V4 M32 4 H44" />
      <path d="M26 34 H38" />
    </>
  ),
  // --- xe, nhà ---
  xeCapCuu: (
    <>
      <path d="M4 46 V22 Q4 16 10 16 H38 V46 M38 26 H50 L60 36 V46 H38" />
      <circle cx="16" cy="48" r="6" fill="#1a0508" />
      <circle cx="48" cy="48" r="6" fill="#1a0508" />
      <path d="M21 22 V34 M15 28 H27" />
    </>
  ),
  xeMay: (
    <>
      <circle cx="14" cy="46" r="8" />
      <circle cx="50" cy="46" r="8" />
      <path d="M14 46 L24 26 H34 L44 46 H50 M30 26 L34 16 H42 M24 26 H18" />
    </>
  ),
  nha: <path d="M8 30 L32 10 L56 30 M14 26 V54 H50 V26 M26 54 V38 H38 V54" />,
  // --- điều trị, lối sống ---
  ongHit: (
    <>
      <path d="M22 8 H40 V28 H22 Z M22 28 L16 46 H34 L40 28" />
      <rect x="14" y="46" width="22" height="10" rx="3" />
      <path d="M44 48 H58 M44 54 H56 M44 42 H56" />
    </>
  ),
  taDa: (
    <>
      <path d="M6 32 H58 M14 20 V44 M22 14 V50 M42 14 V50 M50 20 V44" />
    </>
  ),
  sach: (
    <>
      <path d="M6 12 Q20 8 32 14 Q44 8 58 12 V52 Q44 48 32 54 Q20 48 6 52 Z M32 14 V54" />
    </>
  ),
  hitTho: (
    <>
      <path d="M12 24 Q12 12 24 12 H40 Q52 12 52 24 V30 Q52 40 40 40 H32 M12 24 V30" />
      <path d="M8 50 Q20 44 32 50 T56 50" />
    </>
  ),
  rau: (
    <>
      <path d="M12 52 C12 24 30 10 54 10 C54 36 40 52 12 52 Z" />
      <path d="M12 52 L38 26" />
    </>
  ),
  ca: (
    <>
      <path d="M6 32 Q22 12 42 32 Q22 52 6 32 Z M42 32 L58 20 V44 Z" />
      <circle cx="18" cy="29" r="2" fill="currentColor" />
    </>
  ),
  diTruyen: (
    <>
      <path d="M18 6 C18 22 46 22 46 38 C46 50 18 50 18 58 M46 6 C46 22 18 22 18 38 C18 50 46 50 46 58" />
      <path d="M22 14 H42 M24 30 H40 M24 46 H40 M22 54 H42" />
    </>
  ),
  hatPhan: (
    <>
      <circle cx="20" cy="22" r="4" />
      <circle cx="40" cy="16" r="3" />
      <circle cx="46" cy="36" r="5" />
      <circle cx="24" cy="44" r="3" />
      <circle cx="12" cy="36" r="2.5" />
      <circle cx="36" cy="52" r="3.5" />
    </>
  ),
  dienThoai: (
    <>
      <rect x="18" y="6" width="28" height="52" rx="6" />
      <path d="M28 50 H36" />
      <path d="M26 20 Q26 26 32 30 L35 27 L30 22 Z" fill="currentColor" />
    </>
  ),
  chiaSe: (
    <>
      <circle cx="46" cy="14" r="7" />
      <circle cx="16" cy="32" r="7" />
      <circle cx="46" cy="50" r="7" />
      <path d="M22 29 L40 17 M22 35 L40 47" />
    </>
  ),
  // --- rượu bia, gan ---
  ly: (
    <>
      <path d="M16 12 H48 L44 56 H20 Z" />
      <path d="M16 20 H48" />
      <path d="M26 30 V44 M32 28 V46 M38 30 V44" />
    </>
  ),
};

export type TenBieuTuong = keyof typeof ICONS;
export const BieuTuong = ({ten, size = 64, color = '#ffffff', width = 3.5}: {ten: string; size?: number; color?: string; width?: number}) => {
  const body = ICONS[ten];
  if (!body) throw new Error(`Không có biểu tượng "${ten}" trong bieu-tuong.tsx`);
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" style={{color, display: 'block', overflow: 'visible'}}>
      {body}
    </svg>
  );
};

/** Gạch chéo đỏ phủ lên một biểu tượng (cấm, không nên): đặt trong khung vuông cùng cỡ */
export const GachCheo = ({size = 64, color = '#ff4d4d'}: {size?: number; color?: string}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" style={{position: 'absolute', inset: 0, display: 'block'}}>
    <circle cx="32" cy="32" r="28" />
    <path d="M12 52 L52 12" />
  </svg>
);
