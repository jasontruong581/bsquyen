/* KHE C của khung ghép toàn video V022: Chương 3 "Cơ chế" (c3-1…c3-8) và Chương 5 "Chẩn đoán" (c5-1…c5-7).
   Chương 3: ch-c-chuong3.tsx (phố chiều muộn, kính xưởng, bản đồ). Chương 5: ch-c-chuong5.tsx (phố buổi sáng, các trạm xét nghiệm). Mốc và máy quay: ch-c-trang-thai.ts, ch-c-lab-may.ts.
   Vẽ theo khung tuyệt đối `frame`, trả null ngoài hai chương này. Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ. */
import {chuongTaiKhung, type KheProps} from './day-du-chung';
import {Chuong3} from './ch-c-chuong3';
import {Chuong5} from './ch-c-chuong5';

export const PhanC = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  if (c === 3) return <Chuong3 frame={frame} />;
  if (c === 5) return <Chuong5 frame={frame} />;
  return null;
};
