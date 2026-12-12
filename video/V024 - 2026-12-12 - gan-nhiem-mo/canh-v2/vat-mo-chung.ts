/* Phần THUẦN (không React, không import vật V022/V023) của bộ vật kho mỡ V024: bảng màu, hàm băm ổn định, nội suy theo mức 1..4. Tách riêng để test chạy được dưới node (vat-mo.tsx kéo theo ảnh của V022).
   vat-mo.tsx re-export các tên này nên khe chỉ cần import từ vat-mo. */

/** Màu mỡ vàng bơ nhạt #F3DC97 viền nâu mật #B98F3A: KHÔNG BAO GIỜ chung khung với đèn vàng cam đất của c7-3 (vàng da). Cam đất #C0561B và #D9753A chỉ cho "viêm" nhạt. */
export const MAU_MO = {
  mo: '#F3DC97',
  moVien: '#B98F3A',
  moDuc: '#D9CFA8',
  kinh: '#EAF4F3',
  quang: '#D9753A',
  seo: '#A9A396',
  seoVien: '#6F6A5E',
  be: '#CBB9A5',
  go: '#D8B98A',
  goDam: '#B88F5A',
  giay: '#FFF8E6',
} as const;

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
/** số giả ngẫu nhiên ổn định 0..1 từ hai số */
export const bam = (a: number, b: number) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
/** Nội suy tuyến tính theo mức liên tục: m (1..4, kẹp ngoài khoảng) → giá trị từ 4 mốc ys ứng với mức 1, 2, 3, 4 */
export const noiSuyMuc = (m: number, ys: [number, number, number, number]) => {
  const k = Math.max(1, Math.min(4, m)) - 1;
  const i = Math.min(2, Math.floor(k));
  return lerp(ys[i], ys[i + 1], k - i);
};