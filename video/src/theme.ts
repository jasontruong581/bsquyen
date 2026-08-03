// Nguồn duy nhất cho màu, khung hình và vùng an toàn.
// Không hard-code màu trong component — thêm màu mới thì thêm ở đây.
//
// Palette lấy nguyên từ .claude/skills/bai-kien-thuc/references/minh-hoa.md
// để video và ảnh minh họa trong bài viết trông cùng một nhà.

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

// UI của TikTok/Reels che mép phải (nút tim, chia sẻ) và đáy (tên tài khoản,
// caption). Mọi chữ và hình phải nằm trong khung này.
export const SAFE = {
  left: 80,
  right: 930,
  top: 220,
  bottom: 1500,
} as const;

// Băng phụ đề — nằm trong vùng an toàn, đủ thấp để không đè hình minh họa.
export const SUBTITLE_BAND = {
  top: 1150,
  bottom: 1400,
} as const;

export const COLORS = {
  bg: "#fff9f4",
  decorWarm: "#fdeee2",
  decorCool: "#e8f1fa",
  organ: "#f2a56e",
  organStroke: "#e08b4f",
  lumen: "#fdeee2",
  brand: "#f26e21",
  brandDark: "#d85a10",
  highlight: "#ffd9bd",
  navy: "#123b63",
  textMuted: "#5b6b7b",
  cardBorder: "#ecdfd3",
  white: "#ffffff",
} as const;

// Cỡ chữ tối thiểu cho màn hình điện thoại. Cỡ chữ của SVG trong bài viết
// (16-22px trên khung 760) quy ra khung 1080 là quá nhỏ để đọc trên feed.
export const FONT_SIZE = {
  subtitle: 52,
  heading: 68,
  label: 36,
  min: 44,
} as const;

export const FONT_FAMILY = "'Be Vietnam Pro', system-ui, sans-serif";
