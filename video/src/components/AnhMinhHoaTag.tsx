// Nhãn "Ảnh minh họa" — bắt buộc trên mọi shot có hình giải phẫu.
//
// Cùng quy ước với figcaption của bài viết: hình vẽ cách điệu không được để người
// xem hiểu là ảnh y khoa thật. Đây là ràng buộc YMYL, không phải trang trí.
import { COLORS, SHOT_ZONE, SHOT_ZONE_WIDTH } from "../theme";

export const AnhMinhHoaTag: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: SHOT_ZONE.left,
      top: SHOT_ZONE.bottom - 46,
      width: SHOT_ZONE_WIDTH,
      textAlign: "right",
      fontSize: 28,
      fontWeight: 500,
      color: COLORS.textMuted,
      opacity: 0.85,
    }}
  >
    Ảnh minh họa
  </div>
);
