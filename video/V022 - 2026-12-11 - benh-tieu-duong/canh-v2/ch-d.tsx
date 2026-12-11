/* KHE D của khung ghép toàn video V022: Chương 6 "Xử lý" (c6-1…c6-9) và Chương 7 "Hai tình huống cần biết" (c7-1…c7-9). Hiện là chỗ giữ.
   Builder khe D GHI ĐÈ tệp này nhưng giữ nguyên tên `PhanD` và chữ ký {frame, hienPhuDe}: KheProps. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình.
   Mỗi chương nên có ruy băng RuyBangChuong ở đầu chương. Chương 7 là đoạn nặng (hạ đường huyết, nhiễm toan ceton): mắt trung tính, không hình gợi giải phẫu, người bệnh không có mặt.
   Phụ đề và dấu thương hiệu do day-du-tong.tsx vẽ (không vẽ trong khe). Quy ước: quy-uoc-builder-day-du.md. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanD = ({frame}: KheProps) => <KheGiuCho frame={frame} chuong={[6, 7]} />;
