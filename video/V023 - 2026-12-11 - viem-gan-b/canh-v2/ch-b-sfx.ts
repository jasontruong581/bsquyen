/* SFX riêng của khe B (giây TUYỆT ĐỐI trong video, lấy từ tuKhoa/khungCanh; id âm ở public/sfx, xem src/common/mix.tsx).
   nhac-sfx-day-du gộp bảng này vào bảng chung và tự loại mọi SFX rơi vào vùng NGHIÊM (VUNG_IM_SFX): c3-6, c3-7, c6-6, c6-8, c6-9, cả Chương 7, cộng 2 giây trước và sau.
   Chương 2 và 4 không nằm trong vùng NGHIÊM: chỉ vài tiếng nhẹ đúng lúc vật hiện (lịch xé, huy chương, lọ sáng), giữ Chương 4 thưa vì nhạc nền thoáng. */
import type {Sfx} from '../../src/common/mix';
import {T21, T22, T23, T24, T25, T26, T27, T41, T42, T43, T44, T45, T46, T47} from './ch-b-hang';
import {T_XUYEN} from './ch-b-may-quay';

export const SFX_B: Sfx[] = [
  // Chương 2 (bàn giấy)
  {t: T21.nam, src: 'tick-soft-01', v: 0.5},
  {t: T21.mau, src: 'pop-01', v: 0.45},
  {t: T22.virus - 0.2, src: 'pop-03', v: 0.5},
  {t: T23.hbsag, src: 'ping-01', v: 0.5},
  {t: T23.xetNghiem, src: 'pop-01', v: 0.45},
  {t: T24.n1976, src: 'tick-soft-01', v: 0.5},
  {t: T24.nobel, src: 'stamp-impact-01', v: 0.4},
  {t: T25.tinhChe, src: 'splash-01', v: 0.3},
  {t: T25.moDuong, src: 'chime-soft-01', v: 0.45},
  {t: T26.n1981, src: 'tick-soft-01', v: 0.5},
  {t: T26.n1986, src: 'tick-soft-01', v: 0.5},
  {t: T27.dauTien, src: 'ding-01', v: 0.5},
  // Chương 4 (ngã tư và bếp nhà): thưa, nhẹ
  {t: T41.dich, src: 'pop-01', v: 0.4},
  {t: T42.mot, src: 'pop-01', v: 0.4},
  {t: T42.hai, src: 'pop-03', v: 0.4},
  {t: T43.ba, src: 'pop-01', v: 0.4},
  {t: T43.bon, src: 'pop-03', v: 0.4},
  {t: T44.an, src: 'pop-01', v: 0.35},
  {t: T44.om, src: 'pop-03', v: 0.35},
  {t: T45.anCom, src: 'click-01', v: 0.4},
  {t: T46.xetNghiem, src: 'pop-01', v: 0.4},
  {t: T46.vacxin, src: 'pop-03', v: 0.4},
  {t: T47.moiSinh, src: 'chime-soft-01', v: 0.4},
  {t: T_XUYEN.tu + 0.1, src: 'window-open-01', v: 0.5},
];
