/* Khung 16:9 (1920x1080) cho video dài về bệnh. Mọi vị trí tính bằng px trên khung cao 1080.
   Phong cách: 2D sạch, nền sáng hoặc xanh nhạt, chữ lớn, nhịp chậm. Vùng an toàn là đề xuất, chủ kênh chốt ở bản thử. */
export const W = 1920;
export const H = 1080;

export const SAFE_NGANG = {
  /** Lề trái/phải của nội dung */
  sideMargin: 96,
  /** Watermark "HIỂU ĐÚNG Y KHOA" ở góc trên phải, mờ */
  watermarkTop: 36,
  watermarkRight: 56,
  /** Thẻ chương nằm trong 40% chiều cao phía trên: mép dưới thẻ ≤ chapterBottom */
  chapterTop: 150,
  chapterBottom: 0.4 * H, // 432
  /** Vùng nội dung chính (hình, thẻ số liệu, mốc thời gian): trên phụ đề, dưới watermark */
  contentTop: 120,
  contentBottom: 790,
  /** Phụ đề: đáy khối ở 88% chiều cao (950), tối đa 2 dòng ~48 px; đỉnh khối cao nhất ≈ 800 */
  captionBottomY: 0.88 * H, // 950.4
  captionFont: 48,
  captionMaxWidth: 1600,
  /** Ghi công ảnh: góc dưới trái, đáy cách mép 20 px */
  creditLeft: 40,
  creditBottom: 20,
  /** Chữ nguồn trên hình tối thiểu (px) */
  sourceFontMin: 28,
} as const;

/** Vùng nội dung chính dưới dạng hình chữ nhật */
export const CONTENT = {
  x: SAFE_NGANG.sideMargin,
  y: SAFE_NGANG.contentTop,
  w: W - 2 * SAFE_NGANG.sideMargin,
  h: SAFE_NGANG.contentBottom - SAFE_NGANG.contentTop,
} as const;

/** Bảng màu của dòng video bệnh: nền sáng, chữ navy, nhấn cam (cùng NAVY/ORANGE với Reels) */
export const MAU = {
  navy: '#123b63',
  cam: '#f26e21',
  nen: '#f6fafd',
  nenXanh: '#e4f0fa',
  vien: '#c7dcee',
  chuPhu: '#4d6275',
  trang: '#ffffff',
} as const;
