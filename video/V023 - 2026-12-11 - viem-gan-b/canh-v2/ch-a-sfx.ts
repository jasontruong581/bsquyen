/* SFX riêng của khe A (giây TUYỆT ĐỐI trong video, lấy từ tuKhoa/khungCanh; id âm ở public/sfx, xem src/common/mix.tsx).
   nhac-sfx-day-du gộp bảng này vào bảng chung và tự loại mọi SFX rơi vào vùng NGHIÊM (VUNG_IM_SFX): c3-6, c3-7, c6-6, c6-8, c6-9, cả Chương 7, cộng 2 giây trước và sau.
   SFX vui chỉ từ c3-8 và c6-10 trở đi. Bảng chung đã có: swoosh ở ranh 0→1 và 1→2, chuông nhẹ ở màn kết.
   Khe A (Chương 0, 1, 8) không nằm trong vùng NGHIÊM: chỉ vài tiếng nhẹ theo đúng lúc vật hiện. */
import type {Sfx} from '../../src/common/mix';
import {M0, M8} from './ch-a-may-quay';
import {D8, P} from './ch-a-pho-may';

export const SFX_A: Sfx[] = [
  // Chương 0: lọ vắc-xin và ống máu trượt vào đáp xuống tờ giấy
  {t: M0.phongNgua + 0.7, src: 'snap-fit-01', v: 0.5},
  {t: M0.phatHien + 0.7, src: 'snap-fit-01', v: 0.5},
  // Chương 1: số liệu trên tấm biển, ba trạm hiện lần lượt
  {t: P.s240, src: 'tick-soft-01', v: 0.55},
  {t: P.phongNgua, src: 'pop-01', v: 0.5},
  {t: P.theoDoi, src: 'pop-01', v: 0.5},
  {t: P.dieuTri, src: 'pop-03', v: 0.5},
  // Chương 8: bốn đồ hiện theo lời, số liệu, nhà nhỏ sáng đèn
  {t: M8.xetNghiem, src: 'pop-01', v: 0.5},
  {t: M8.vacXin, src: 'pop-03', v: 0.5},
  {t: M8.thuoc, src: 'pop-01', v: 0.5},
  {t: M8.theoDoi, src: 'pop-03', v: 0.5},
  {t: M8.s240, src: 'tick-soft-01', v: 0.55},
  {t: M8.s27 + 0.1, src: 'ding-01', v: 0.5},
  {t: D8.doc + 0.05, src: 'ping-01', v: 0.55},
];
