/* KHE D của khung ghép toàn video V022: Chương 6 "Xử lý" (c6-1…c6-9) và Chương 7 "Hai tình huống cần biết" (c7-1…c7-9).
   Chương 6: "Một ngày trên con phố" (ch-d-chuong6.tsx). Chương 7: hai khung bố cục cấp cứu, máy quay gần như đứng (ch-d-chuong7.tsx).
   Giữ tên `PhanD` và chữ ký {frame, hienPhuDe}: KheProps. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình. Phụ đề và dấu thương hiệu do day-du-tong.tsx vẽ. */
import {chuongTaiKhung, type KheProps} from './day-du-chung';
import {Chuong6} from './ch-d-chuong6';
import {Chuong7} from './ch-d-chuong7';

export const PhanD = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  if (c === 6) return <Chuong6 frame={frame} />;
  if (c === 7) return <Chuong7 frame={frame} />;
  return null;
};
