/* SFX riêng của khe D (giây TUYỆT ĐỐI trong video, lấy từ tuKhoa/khungCanh; id âm ở public/sfx, xem src/common/mix.tsx).
   nhac-sfx-day-du gộp bảng này vào bảng chung và tự loại SFX rơi vào vùng im (VUNG_IM_SFX: c3-5 và cả Chương 7, cộng 2 giây trước và sau) và SFX vui trong c2-4, c5-7, c6-6 (nhac-bang-day-du.ts).
   SFX vui (chime-soft-01, ding-01, levelup-01) chỉ từ c3-7 (sau đệm) và từ c6-10 trở đi. Không dùng riser, splash (gợi dầu mỡ); hạt mỡ vào kho: thump-soft-01 rất nhỏ hoặc không SFX.
   Bảng chung đã có: swoosh ở ranh 0→1 và 1→2, window-open ở ranh 4→5, chuông nhẹ ở màn kết. */
import type {Sfx} from '../../src/common/mix';

export const SFX_D: Sfx[] = [];