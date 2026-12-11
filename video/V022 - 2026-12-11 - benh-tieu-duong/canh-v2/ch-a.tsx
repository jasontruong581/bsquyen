/* KHE A của khung ghép toàn video V022: Chương 0 "Mở đầu" (4 cảnh c0-1…c0-4, không ruy băng chương), Chương 1 "Tiểu đường là gì" (PhanPho đã đồng bộ, xem ch1-pho.tsx) và Chương 8 "Kết" (c8-1…c8-6 và màn kết).
   Builder khe A GHI ĐÈ tệp này nhưng giữ nguyên tên `PhanA` và chữ ký {frame, hienPhuDe}: KheProps. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình (khung ghép chỉ gắn khe này ở Chương 0, 1, 8).
   Chương 1 đã xong: giữ nguyên dòng gọi Chuong1Pho. Hiện còn là chỗ giữ cho Chương 0 và Chương 8. Phụ đề và dấu thương hiệu do day-du-tong.tsx vẽ (không vẽ trong khe). Quy ước: quy-uoc-builder-day-du.md. */
import {Chuong1Pho} from './ch1-pho';
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';

export const PhanA = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  if (c === 1) return <Chuong1Pho frame={frame} />;
  if (c === 0 || c === 8) return <KheGiuCho frame={frame} chuong={[0, 8]} />;
  return null;
};
