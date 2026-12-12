/* KHE D của khung ghép toàn video V024: Chương 5 "Chẩn đoán" (c5-1…c5-8, trạm xét nghiệm) và Chương 6 "Xử lý và phòng ngừa" (c6-1…c6-10, phố ban ngày).
   Giữ tên `PhanD` và chữ ký {frame, hienPhuDe}: KheProps. Vẽ theo khung tuyệt đối `frame` (30 fps, cả video); ngoài hai chương của mình rơi về KheGiuCho (trả null).
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe). Mốc: ch-d-moc.ts (tuKhoa); chữ: chu-d.ts; SFX: ch-d-sfx.ts. Vật riêng: ch-d-vat.tsx (chung), ch-d-vat5.tsx, ch-d-vat6.tsx; bộ chung: vat-mo.tsx, bieu-tuong-gan-mo.tsx, vat-gan.tsx (V023).
   Ranh 4→5 (cầu nối xuyên cửa nhà ở): đầu c5-1 máy quay đi qua ô cửa vào phòng xét nghiệm (ch-d-cua-so.tsx); khi khe B vẽ xong ô cửa cuối c4-8, bật CAU_NOI_4_5_DA_CO_VAT trong chuyen-chuong.ts.
   Khe D không có cảnh [NGHIÊM]; vùng mềm: c5-7 (mẫu mô) và c6-6 (ly mờ dần, có chữ "xơ gan" trong lời): không SFX vui. SFX vui chỉ ở c6-10. */
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {Chuong5} from './ch-d-chuong5';
import {Chuong6} from './ch-d-chuong6';

export const PhanD = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  if (c === 5) return <Chuong5 frame={frame} />;
  if (c === 6) return <Chuong6 frame={frame} />;
  return <KheGiuCho frame={frame} chuong={[5, 6]} />;
};
