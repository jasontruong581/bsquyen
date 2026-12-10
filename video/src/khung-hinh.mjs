/* Kích thước composition của một video. Mặc định khổ dọc 1080x1920 (Reels, mọi video cũ).
   Video dài khổ ngang khai `width`/`height` trong mục của nó ở Root.tsx (dùng KHUNG.ngang) và `"khung": "ngang"` trong post.json. */
export const KHUNG = {
  doc: {width: 1080, height: 1920},
  ngang: {width: 1920, height: 1080},
};

/** Giá trị `khung` hợp lệ trong post.json (bỏ trống = dọc) */
export const KHUNG_HOP_LE = ['doc', 'ngang'];

/** Kích thước của một mục video ở Root.tsx: width/height tùy chọn, thiếu thì dùng khổ dọc */
export const kichThuoc = (muc = {}) => ({
  width: muc.width ?? KHUNG.doc.width,
  height: muc.height ?? KHUNG.doc.height,
});
