/* KHE C của khung ghép toàn video V022: Chương 3 "Cơ chế" (c3-1…c3-8) và Chương 5 "Chẩn đoán" (c5-1…c5-7). Hiện là chỗ giữ.
   Builder khe C GHI ĐÈ tệp này nhưng giữ nguyên tên `PhanC` và chữ ký {frame, hienPhuDe}: KheProps. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình.
   Mỗi chương (từ Chương 1 trở đi) nên có ruy băng RuyBangChuong ở đầu chương; Chương 3 dùng được thế giới Phố tế bào (the-gioi-pho.tsx), Chương 5 tuỳ hướng hình.
   Phụ đề và dấu thương hiệu do day-du-tong.tsx vẽ (không vẽ trong khe). Quy ước: quy-uoc-builder-day-du.md. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanC = ({frame}: KheProps) => <KheGiuCho frame={frame} chuong={[3, 5]} />;
