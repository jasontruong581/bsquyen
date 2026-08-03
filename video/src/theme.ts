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
//
// Cao 330px để chứa được 3 dòng ở cỡ 52px. Bản đầu đặt 250px kèm luật "tối đa 2
// dòng", nhưng câu dài nhất của kịch bản đã được bác sĩ duyệt ra đúng 3 dòng — nới
// băng rẻ hơn nhiều so với tách lại câu y khoa đã duyệt. Vẫn nằm trong vùng an toàn
// (đáy 1450 < 1500) và không lấn vùng shot (đỉnh 1120 > 1100).
export const SUBTITLE_BAND = {
  top: 1120,
  bottom: 1450,
} as const;

// Vùng shot được phép vẽ. Tách rời khỏi băng phụ đề vì phụ đề LUÔN hiện
// (người xem trên feed thường tắt tiếng), nên shot không được lấn xuống đó.
//
// Kéo theo một ràng buộc nội dung: shot KHÔNG lặp lại nguyên văn câu đang đọc
// dưới dạng chữ lớn — phụ đề đã làm việc đó. Chữ trong shot phải là bản rút gọn.
export const SHOT_ZONE = {
  left: SAFE.left,
  right: SAFE.right,
  top: SAFE.top,
  bottom: 1100,
} as const;

export const SHOT_ZONE_WIDTH = SHOT_ZONE.right - SHOT_ZONE.left;
export const SHOT_ZONE_HEIGHT = SHOT_ZONE.bottom - SHOT_ZONE.top;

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
