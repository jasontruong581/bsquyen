// Nạp Be Vietnam Pro. Font nhúng thẳng vào bundle dạng data URI.
//
// KHÔNG dùng staticFile + loadFont + delayRender như tài liệu Remotion gợi ý.
// Cách đó chạy được với ảnh still nhưng chết ở frame ngẫu nhiên khi render clip dài:
// "delayRender was called but not cleared after 28000ms". Lý do đầy đủ ghi trong
// tao-font-inline.mjs — đọc đó trước khi định "đơn giản hoá" lại chỗ này.
//
// Không cần delayRender vì không có gì bất đồng bộ: data URI có sẵn trong cùng
// bundle, `font-display: block` bảo trình duyệt chờ font thật chứ không vẽ tạm bằng
// font dự phòng. Frame 0 của mỗi clip đã được kiểm bằng mắt để chắc điều này.
import { FONT_CSS } from "./fonts-inline";

const ID = "be-vietnam-pro-inline";

if (typeof document !== "undefined" && !document.getElementById(ID)) {
  const style = document.createElement("style");
  style.id = ID;
  style.textContent = FONT_CSS;
  document.head.appendChild(style);
}
