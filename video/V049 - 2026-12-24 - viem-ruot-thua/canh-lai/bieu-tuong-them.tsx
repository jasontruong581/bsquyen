/* Biểu tượng nét thêm riêng cho video này, cùng khuôn với src/common/bieu-tuong.tsx: SVG 64x64, nét `currentColor`. */
import type {ReactNode} from 'react';

export const ICONS_THEM: Record<string, ReactNode> = {
  matTroi: (
    <>
      <circle cx="32" cy="32" r="11" />
      <path d="M32 6 V14 M32 50 V58 M6 32 H14 M50 32 H58 M13.6 13.6 L19.3 19.3 M44.7 44.7 L50.4 50.4 M13.6 50.4 L19.3 44.7 M44.7 19.3 L50.4 13.6" />
    </>
  ),
  canhBao: (
    <>
      <path d="M32 8 L58 54 H6 Z" />
      <path d="M32 24 V38" />
      <circle cx="32" cy="46" r="2.5" fill="currentColor" />
    </>
  ),
  mu: (
    <>
      <path d="M4 42 Q32 56 60 42" />
      <path d="M15 40 Q15 14 32 14 Q49 14 49 40" />
      <path d="M16 32 H48" />
    </>
  ),
  kinh: (
    <>
      <circle cx="19" cy="38" r="11" />
      <circle cx="45" cy="38" r="11" />
      <path d="M30 36 Q32 32 34 36 M8 36 L5 26 M56 36 L59 26" />
    </>
  ),
  ao: <path d="M22 8 L7 18 L13 31 L22 27 V57 H42 V27 L51 31 L57 18 L42 8 Q32 17 22 8 Z" />,
  cay: (
    <>
      <path d="M18 36 Q6 36 8 24 Q8 12 22 12 Q26 5 36 8 Q48 6 52 16 Q60 20 56 30 Q52 38 42 36 Z" />
      <path d="M32 36 V58 M32 48 L24 41 M32 44 L41 38" />
    </>
  ),
  tuyp: (
    <>
      <path d="M26 4 H38 V10 H26 Z" />
      <path d="M20 10 H44 L43 18 H21 Z" />
      <path d="M21 18 L19 54 Q19 58 23 58 H41 Q45 58 45 54 L43 18" />
      <path d="M26 34 H38 M26 44 H38" />
    </>
  ),
  dongHo: (
    <>
      <circle cx="32" cy="32" r="24" />
      <path d="M32 16 V32 L42 38" />
    </>
  ),
  dna: (
    <>
      <path d="M20 6 C20 20 44 20 44 32 C44 44 20 44 20 58" />
      <path d="M44 6 C44 20 20 20 20 32 C20 44 44 44 44 58" />
      <path d="M26 13 H38 M24 50 H40" />
    </>
  ),
  giot: <path d="M32 6 Q50 28 50 40 A18 18 0 0 1 14 40 Q14 28 32 6 Z" />,
  khien: (
    <>
      <path d="M32 6 L52 14 V32 Q52 50 32 59 Q12 50 12 32 V14 Z" />
      <path d="M22 32 L30 40 L43 24" />
    </>
  ),
  tebao: (
    <>
      <circle cx="32" cy="32" r="25" />
      <circle cx="29" cy="30" r="9" />
      <circle cx="46" cy="44" r="2" fill="currentColor" />
      <circle cx="18" cy="48" r="2" fill="currentColor" />
    </>
  ),
  kinhLup: (
    <>
      <circle cx="27" cy="27" r="17" />
      <path d="M40 40 L58 58" />
    </>
  ),
  bongRam: (
    <>
      <path d="M8 22 Q32 2 56 22 Z" />
      <path d="M32 22 V58" />
    </>
  ),
  tiaUV: (
    <>
      <path d="M12 6 L26 34 M30 6 L44 34 M48 6 L58 24" />
      <path d="M20 44 L26 34 L32 44" />
    </>
  ),
  ly30: (
    <>
      <path d="M16 14 H48 L45 58 H19 Z" />
      <path d="M17 30 H47" />
    </>
  ),
  layers: (
    <>
      <path d="M32 8 L58 22 L32 36 L6 22 Z" />
      <path d="M6 32 L32 46 L58 32" />
      <path d="M6 42 L32 56 L58 42" />
    </>
  ),
  mat: (
    <>
      <path d="M4 32 Q32 8 60 32 Q32 56 4 32 Z" />
      <circle cx="32" cy="32" r="9" />
      <circle cx="32" cy="32" r="3" fill="currentColor" />
    </>
  ),
  thauKinh: (
    <>
      <path d="M32 6 Q50 32 32 58 Q14 32 32 6 Z" />
      <path d="M2 24 H14 M2 32 H12 M2 40 H14 M50 32 H62" />
    </>
  ),
  may: (
    <>
      <path d="M18 42 Q6 42 8 32 Q9 24 18 24 Q20 12 32 12 Q44 12 46 24 Q58 24 56 34 Q55 42 46 42 Z" />
      <path d="M16 50 H40 M24 56 H50" />
    </>
  ),
  bongDen: (
    <>
      <circle cx="32" cy="26" r="13" />
      <path d="M26 42 H38 M27 48 H37 M29 54 H35" />
      <path d="M32 4 V8 M8 26 H12 M52 26 H56 M14 8 L17 11 M50 8 L47 11" />
    </>
  ),
  quangSang: (
    <>
      <circle cx="32" cy="32" r="8" />
      <circle cx="32" cy="32" r="16" />
      <circle cx="32" cy="32" r="24" />
    </>
  ),  xuong: <path d="M19 8 A8 8 0 1 0 8 19 L45 56 A8 8 0 1 0 56 45 Z" />,
  tuanHoan: (
    <>
      <path d="M10 32 A22 22 0 0 1 48 16" />
      <path d="M50 6 V18 H38" />
      <path d="M54 32 A22 22 0 0 1 16 48" />
      <path d="M14 58 V46 H26" />
    </>
  ),
  giam: <path d="M32 8 V52 M17 38 L32 54 L47 38" />,
  cotSong: (
    <>
      <rect x="18" y="4" width="28" height="12" rx="5" />
      <rect x="18" y="19" width="28" height="12" rx="5" />
      <rect x="18" y="34" width="28" height="12" rx="5" />
      <rect x="18" y="49" width="28" height="11" rx="5" />
    </>
  ),
  diBo: (
    <>
      <circle cx="34" cy="10" r="5" />
      <path d="M34 17 L30 36 L22 52 M30 36 L40 48 L42 60 M34 22 L24 32 M34 22 L46 30" />
    </>
  ),
  ghe: (
    <>
      <path d="M10 36 V24 Q10 20 14 20 H50 Q54 20 54 24 V36" />
      <path d="M6 36 H58 V47 H6 Z M12 47 V55 M52 47 V55" />
    </>
  ),
  nguoiGay: (
    <>
      <circle cx="32" cy="11" r="6" />
      <path d="M32 19 V44 M23 28 H41 M32 44 L26 59 M32 44 L38 59" />
    </>
  ),};

export const ICONS_V049: Record<string, ReactNode> = {
  nhietKe: (
    <>
      <path d="M26 8 H38 V36 A12 12 0 1 1 26 36 Z" />
      <path d="M32 22 V42" />
      <circle cx="32" cy="46" r="5" fill="currentColor" />
    </>
  ),
  buonNon: (
    <>
      <circle cx="32" cy="32" r="24" />
      <path d="M19 24 L28 28 M45 24 L36 28" />
      <path d="M20 45 Q26 38 32 45 Q38 52 44 45" />
    </>
  ),
  chanAn: (
    <>
      <circle cx="38" cy="32" r="18" />
      <circle cx="38" cy="32" r="9" />
      <path d="M6 8 V24 M12 8 V24 M18 8 V24 M6 24 Q12 30 18 24 M12 30 V58" />
    </>
  ),
  dao: (
    <>
      <path d="M8 56 L44 20" />
      <path d="M38 14 L50 6 Q58 6 58 14 L50 26 Z" />
      <path d="M14 50 L22 58" />
    </>
  ),
  thuoc: (
    <>
      <rect x="6" y="22" width="52" height="20" rx="10" transform="rotate(-35 32 32)" />
      <path d="M24 17 L40 47" />
    </>
  ),
  suoiAm: (
    <>
      <rect x="8" y="12" width="44" height="38" rx="6" />
      <path d="M20 22 V40 M30 22 V40 M40 22 V40" />
      <path d="M52 44 Q60 44 60 54" />
    </>
  ),
  apLuc: (
    <>
      <path d="M8 46 A24 24 0 0 1 56 46" />
      <path d="M32 46 L45 26" />
      <circle cx="32" cy="46" r="3.5" fill="currentColor" />
    </>
  ),
  thanKinh: (
    <>
      <circle cx="12" cy="32" r="5" />
      <circle cx="32" cy="12" r="5" />
      <circle cx="52" cy="32" r="5" />
      <circle cx="32" cy="52" r="5" />
      <path d="M16 28 L28 16 M36 16 L48 28 M48 36 L36 48 M28 48 L16 36" />
    </>
  ),
  ho: (
    <>
      <circle cx="16" cy="32" r="10" />
      <path d="M30 20 Q40 14 52 20 M30 32 H58 M30 44 Q40 50 52 44" />
    </>
  ),
  ongNho: (
    <>
      <path d="M10 58 C6 38 18 24 34 20 C44 17 50 12 54 6" />
      <path d="M22 60 C18 44 28 34 40 30 C50 27 56 22 60 14" />
      <path d="M54 6 L60 14" />
    </>
  ),
  dauBung: (
    <>
      <path d="M16 6 H48 Q54 24 50 34 Q46 44 48 58 H16 Q18 44 14 34 Q10 24 16 6 Z" />
      <circle cx="26" cy="44" r="4.5" fill="currentColor" />
    </>
  ),
};
Object.assign(ICONS_THEM, ICONS_V049);
