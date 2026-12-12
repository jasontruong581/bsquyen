/* SFX riêng của khe A (giây TUYỆT ĐỐI trong video, lấy từ tuKhoa/khungCanh; id âm ở public/sfx, xem src/common/mix.tsx).
   nhac-sfx-day-du gộp bảng này vào bảng chung và tự loại SFX rơi vào vùng im (VUNG_IM_SFX: c3-5 và cả Chương 7, cộng 2 giây trước và sau) và SFX vui trong c2-4, c5-7, c6-6 (nhac-bang-day-du.ts).
   Khe A (Chương 0, 1, 8) không có cảnh NGHIÊM: chỉ vài tiếng nhẹ (v 0,45-0,55) theo đúng lúc vật hiện; không riser, không splash (gợi dầu mỡ), hạt mỡ vào kho không SFX; chỉ dùng id có nguồn rõ (snap-fit-01, tick-soft-01, chime-soft-01); chuông nhẹ chime-soft-01 ở nhà nhỏ sáng đèn (Chương 8, sau vùng mềm).
   Bảng chung đã có: swoosh ở ranh 0→1 và 1→2, chuông nhẹ ở màn kết. */
import type {Sfx} from '../../src/common/mix';
import {M0, M8} from './ch-a-may-quay';
import {D8, P} from './ch-a-pho-may';

export const SFX_A: Sfx[] = [
  // Chương 0: bốn hạt đậu hiện, hạt ấm lên, ống máu và đôi giày đáp xuống tờ giấy
  {t: M0.bon + 0.1, src: 'snap-fit-01', v: 0.45},
  {t: M0.itNhat + 0.3, src: 'tick-soft-01', v: 0.45},
  {t: M0.phatHien + 0.7, src: 'snap-fit-01', v: 0.5},
  {t: M0.duocNgay + 0.7, src: 'snap-fit-01', v: 0.5},
  // Chương 1: biển gile hiện, hai biển tên, số liệu trên biển, ba trạm hiện lần lượt
  {t: P.neuCo + 0.15, src: 'tick-soft-01', v: 0.5},
  {t: P.tenMoi + 0.75, src: 'snap-fit-01', v: 0.5},
  {t: P.nafld - 0.45, src: 'tick-soft-01', v: 0.5},
  {t: P.s25 + 0.1, src: 'tick-soft-01', v: 0.55},
  {t: P.tram1 + 0.05, src: 'snap-fit-01', v: 0.5},
  {t: P.tram2 + 0.05, src: 'tick-soft-01', v: 0.5},
  {t: P.tram3 + 0.05, src: 'snap-fit-01', v: 0.5},
  // Chương 8: ba mốc trên dòng mực, bốn yếu tố cần hỏi, ba việc làm được ngay, nhà nhỏ sáng đèn
  {t: M8.daGoi + 0.05, src: 'tick-soft-01', v: 0.55},
  {t: M8.phatHien + 0.05, src: 'tick-soft-01', v: 0.5},
  {t: M8.theoDoi + 0.05, src: 'snap-fit-01', v: 0.5},
  {t: M8.tieuDuong + 0.05, src: 'tick-soft-01', v: 0.45},
  {t: M8.beoBung + 0.05, src: 'snap-fit-01', v: 0.45},
  {t: M8.moMau + 0.05, src: 'tick-soft-01', v: 0.45},
  {t: M8.huyetAp + 0.05, src: 'snap-fit-01', v: 0.45},
  {t: M8.anUong + 0.05, src: 'tick-soft-01', v: 0.5},
  {t: M8.vanDong + 0.05, src: 'snap-fit-01', v: 0.5},
  {t: D8.doc + 0.05, src: 'chime-soft-01', v: 0.4},
];
