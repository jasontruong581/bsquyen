/* Biểu tượng nét thêm cho khuôn lai (SVG 64x64, cùng kiểu với bieu-tuong.tsx; được gộp vào ICONS ở đó).
   Nhóm: thận/huyết áp/xét nghiệm (V050), gan/ung thư/chăm sóc (V054), và vài biểu tượng dùng chung. */
import type {ReactNode} from 'react';

export const ICONS_THEM: Record<string, ReactNode> = {
  // --- thận, máu, xét nghiệm ---
  than: (
    <>
      <path d="M40 8 C52 10 57 22 53 34 C49 46 42 55 34 55 C25 55 23 45 30 39 C34 35 26 31 22 25 C17 16 28 6 40 8 Z" />
      <path d="M30 36 Q24 36 20 40" />
    </>
  ),
  giot: <path d="M32 7 C32 7 15 27 15 40 A17 17 0 0 0 49 40 C49 27 32 7 32 7 Z" />,
  duong: (
    <>
      <path d="M8 34 L22 28 L36 34 L22 40 Z M8 34 V48 L22 54 V40 M36 34 V48 L22 54" />
      <path d="M32 18 L42 14 L52 18 L42 22 Z M32 18 V28 M52 18 V28 L42 32 V22" />
    </>
  ),
  huyetAp: (
    <>
      <circle cx="32" cy="34" r="22" />
      <path d="M32 34 L44 22" />
      <circle cx="32" cy="34" r="3" fill="currentColor" />
      <path d="M14 34 H18 M46 34 H50 M32 16 V20 M19 21 L22 24 M45 21 L42 24" />
    </>
  ),
  tim: <path d="M32 55 C9 39 7 22 17 16 C25 12 32 18 32 23 C32 18 39 12 47 16 C57 22 55 39 32 55 Z" />,
  nhipTim: <path d="M5 34 H19 L26 18 L35 50 L41 30 H59" />,
  thuoc: (
    <>
      <rect x="6" y="22" width="52" height="20" rx="10" transform="rotate(-40 32 32)" />
      <path d="M32 32 L40 24" transform="rotate(0 32 32)" />
      <path d="M22 18 L46 46" />
    </>
  ),
  loThuoc: (
    <>
      <path d="M24 8 H40 V16 H24 Z M20 16 H44 V56 H20 Z M26 30 H38 M32 24 V36 M26 46 H38" />
    </>
  ),
  ongNghiem: (
    <>
      <path d="M22 8 H42 M26 8 V48 A6 6 0 0 0 38 48 V8 M26 30 H38" />
      <path d="M29 38 H35" />
    </>
  ),
  coc: <path d="M14 14 H50 L45 56 H19 Z M16 24 H48 M24 36 H40" />,
  canNang: <path d="M8 52 H56 M32 52 V14 M14 22 H50 M14 22 L8 38 H20 Z M50 22 L44 38 H56 Z" />,
  mayLoc: (
    <>
      <rect x="8" y="8" width="26" height="48" rx="4" />
      <rect x="13" y="14" width="16" height="12" rx="2" />
      <path d="M34 22 H50 V44 H40 M50 32 H57 M13 34 H29 M13 42 H24" />
    </>
  ),
  ghepThan: (
    <>
      <path d="M36 14 C46 16 50 26 47 36 C44 46 38 54 31 54 C23 54 22 46 27 41 C30 37 24 34 20 29 C16 22 25 12 36 14 Z" />
      <path d="M50 6 V20 M43 13 H57" />
    </>
  ),
  hoSo: <path d="M8 12 H26 L31 19 H56 V52 H8 Z M8 26 H56" />,
  toDanhSach: <path d="M16 8 H44 V56 H16 Z M22 20 H38 M22 30 H38 M22 40 H32" />,
  mayDoDuong: (
    <>
      <rect x="18" y="6" width="28" height="52" rx="6" />
      <rect x="24" y="14" width="16" height="14" rx="2" />
      <circle cx="32" cy="44" r="5" />
    </>
  ),
  dongHo: (
    <>
      <circle cx="32" cy="32" r="24" />
      <path d="M32 16 V32 L44 38" />
    </>
  ),
  sieuAm: <path d="M20 8 H44 V28 L38 38 V56 H26 V38 L20 28 Z M26 18 H38" />,
  canhBao: <path d="M32 8 L58 54 H6 Z M32 24 V38 M32 46 V47" />,
  hoSoNguoiThan: (
    <>
      <circle cx="22" cy="18" r="7" />
      <circle cx="44" cy="22" r="6" />
      <path d="M8 54 V42 Q8 32 18 32 H26 Q36 32 36 42 V54 M38 54 V46 Q38 38 46 38 Q56 38 56 46 V54" />
    </>
  ),
  // --- triệu chứng ---
  trang: <path d="M42 8 A24 24 0 1 0 56 42 A19 19 0 0 1 42 8 Z" />,
  bot: (
    <>
      <circle cx="22" cy="42" r="10" />
      <circle cx="44" cy="30" r="7" />
      <circle cx="42" cy="50" r="5" />
      <circle cx="26" cy="20" r="4" />
    </>
  ),
  mat: (
    <>
      <circle cx="32" cy="32" r="24" />
      <path d="M20 26 Q24 22 28 26 M36 26 Q40 22 44 26 M22 44 Q32 38 42 44" />
    </>
  ),
  chuotRut: <path d="M36 6 L18 34 H30 L26 58 L46 26 H34 Z" />,
  chanPhu: (
    <>
      <path d="M22 6 V32 C22 40 14 43 10 50 C9 53 12 55 16 55 H46 C54 55 54 44 46 41 L40 38 V6" />
      <path d="M26 26 H36 M24 20 H38" strokeDasharray="1 5" />
    </>
  ),
  ngua: <path d="M8 20 L16 12 L24 20 L32 12 L40 20 L48 12 L56 20 M8 36 L16 28 L24 36 L32 28 L40 36 L48 28 L56 36 M8 52 L16 44 L24 52 L32 44 L40 52 L48 44 L56 52" />,
  thieuMau: (
    <>
      <ellipse cx="32" cy="32" rx="24" ry="18" />
      <ellipse cx="32" cy="32" rx="9" ry="6" />
    </>
  ),
  xuong: <path d="M22 12 A7 7 0 0 0 12 22 A7 7 0 0 0 20 28 L36 44 A7 7 0 0 0 42 52 A7 7 0 0 0 52 42 A7 7 0 0 0 44 36 L28 20 A7 7 0 0 0 22 12 Z" />,
  kali: (
    <>
      <circle cx="32" cy="32" r="26" />
      <path d="M24 18 V46 M42 18 L24 34 L42 46" />
    </>
  ),
  muoi: <path d="M20 24 H44 V54 H20 Z M22 24 L25 10 H39 L42 24 M26 34 H38 M26 42 H38" />,
  photpho: (
    <>
      <circle cx="32" cy="32" r="26" />
      <path d="M26 46 V18 H35 A8 8 0 0 1 35 34 H26" />
    </>
  ),
  dam: <path d="M12 42 C12 24 28 12 44 16 C56 20 56 34 46 40 C38 46 28 50 20 50 C15 50 12 47 12 42 Z M44 40 L56 52" />,
  // --- chung ---
  nutChiSe: <path d="M10 32 H50 M36 18 L50 32 L36 46" />,
  ngoiSao: <path d="M32 6 L39 24 L58 25 L43 37 L48 56 L32 45 L16 56 L21 37 L6 25 L25 24 Z" />,
  khienBaoVe: <path d="M32 6 L54 14 V32 C54 44 44 52 32 58 C20 52 10 44 10 32 V14 Z M22 32 L30 40 L44 24" />,
  // --- gan, ung thư, chăm sóc (V054) ---
  gan: (
    <>
      <path d="M6 28 C6 17 22 12 40 14 C54 16 59 26 55 35 C51 46 36 51 25 47 C13 43 6 38 6 28 Z" />
      <path d="M36 14 C34 24 36 34 44 44" />
    </>
  ),
  tuiMat: <path d="M42 14 C54 18 56 34 46 42 C40 47 32 44 34 36 C36 28 34 20 42 14 Z M34 36 H18" />,
  kinhHienVi: <path d="M30 8 L40 12 L36 22 M26 18 L42 26 M22 56 H46 M34 56 C46 52 50 38 42 30 M30 36 A10 10 0 0 1 36 28" />,
  tiaXa: (
    <>
      <circle cx="32" cy="32" r="6" />
      <path d="M32 6 V18 M32 46 V58 M6 32 H18 M46 32 H58 M14 14 L22 22 M42 42 L50 50 M50 14 L42 22 M22 42 L14 50" />
    </>
  ),
  daDuong: (
    <>
      <path d="M32 8 V24 M32 24 C22 24 16 34 20 44 C22 50 28 54 32 54 C36 54 42 50 44 44 C48 34 42 24 32 24 Z" />
      <path d="M26 38 H38" />
    </>
  ),
  ongSoi: <path d="M12 52 C12 30 24 22 36 24 C46 26 52 18 50 8 M50 8 L44 14 M50 8 L56 14" />,
  mauNhay: <path d="M32 8 L50 20 V44 L32 56 L14 44 V20 Z M32 8 V56 M14 20 L50 44 M50 20 L14 44" />,
  banTay: <path d="M20 54 V30 L16 22 Q16 18 20 20 L24 28 V12 Q24 8 28 12 V26 V8 Q28 4 32 8 V26 V10 Q32 6 36 10 V28 V16 Q36 12 40 16 V40 Q46 36 50 30 Q54 36 46 48 L42 56" />,
  tuoiGia: (
    <>
      <circle cx="26" cy="14" r="6" />
      <path d="M26 22 V40 L20 56 M26 40 L34 56 M26 28 L40 32 L42 56 M14 28 H26" />
    </>
  ),
  thuocGiot: (
    <>
      <path d="M26 6 H38 V14 H26 Z M22 14 H42 V50 H22 Z M22 26 H42" />
      <path d="M32 54 V60" />
    </>
  ),
  hat: (
    <>
      <circle cx="20" cy="24" r="7" />
      <circle cx="42" cy="20" r="5" />
      <circle cx="36" cy="42" r="9" />
      <circle cx="16" cy="46" r="4" />
    </>
  ),
  bung: (
    <>
      <path d="M18 8 H46 L50 30 C50 44 44 56 32 58 C20 56 14 44 14 30 Z" />
      <path d="M38 26 C45 26 46 34 42 40 C38 44 32 40 34 34 C35 30 36 27 38 26 Z" />
    </>
  ),
  virus: (
    <>
      <circle cx="32" cy="32" r="11" />
      <path d="M32 21 V9 M32 43 V55 M21 32 H9 M43 32 H55 M24 24 L16 16 M40 40 L48 48 M40 24 L48 16 M24 40 L16 48" />
      <circle cx="32" cy="8" r="2" fill="currentColor" />
      <circle cx="32" cy="56" r="2" fill="currentColor" />
      <circle cx="8" cy="32" r="2" fill="currentColor" />
      <circle cx="56" cy="32" r="2" fill="currentColor" />
    </>
  ),
  mayCT: (
    <>
      <circle cx="32" cy="26" r="18" />
      <circle cx="32" cy="26" r="9" />
      <path d="M8 54 H56 M14 46 H50" />
    </>
  ),
};
