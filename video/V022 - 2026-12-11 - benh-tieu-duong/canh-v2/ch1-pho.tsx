/* Chương 1 "Tiểu đường là gì" của bản đầy đủ = PhanPho (Phố tế bào, s1 → s5 và 2,4 s nghỉ co thành hình vẽ trên tờ giấy) đặt đúng chỗ Chương 1 trong video.
   Mốc: phố chạy 1245 khung (41,5 s) từ khung KHUNG_BAT_DAU_PHO (đầu s1) tới đầu Chương 2; mọi mốc lời của s1-s5 giống hệt bản thử nên PhanPho dùng nguyên (dong-bo-day-du.ts kiểm bằng test).
   Phụ đề và dấu thương hiệu do khung ghép toàn video vẽ (PhanPho được tắt hai thứ này), ruy băng "Chương 1 · Tiểu đường là gì" là của PhanPho (0,2 s → 3,0 s sau đầu chương).
   Tệp của bộ khung: builder chỉ import, không sửa. */
import {PhanPho} from './phan-pho';
import {KHUNG_BAT_DAU_PHO} from './dong-bo-day-du';
import {chuongTaiKhung} from './day-du-chung';

export {KHUNG_BAT_DAU_PHO};

/** Chương 1 tại khung tuyệt đối `frame`; null ngoài Chương 1 */
export const Chuong1Pho = ({frame}: {frame: number}) => {
  if (chuongTaiKhung(frame) !== 1) return null;
  return <PhanPho frame={frame} batDau={KHUNG_BAT_DAU_PHO} hienPhuDe={false} dauThuongHieu={false} />;
};
