/* KHE D của khung ghép toàn video V023: Chương 5 "Chẩn đoán" (c5-1…c5-8) và Chương 6 "Xử lý và phòng ngừa" (c6-1…c6-10).
   Giữ tên `PhanD` và chữ ký {frame, hienPhuDe}: KheProps. Vẽ theo khung tuyệt đối `frame` (30 fps, cả video), trả null ngoài chương của mình.
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe). Mốc: ch-d-moc.ts (tuKhoa). Bộ vật dùng chung: vat-gan.tsx; vật riêng ch-d-vat*.tsx.
   Đoạn NGHIÊM của khe này: c6-6, c6-8, c6-9 (không SFX, nhạc hạ, virus vắng mặt hoặc rất nhỏ, không nét vui). SFX vui chỉ từ c6-10 trở đi (ch-d-sfx.ts).
   Ranh 4→5 (cầu nối xuyên cửa sổ): đầu c5-1 máy quay đi qua ô cửa sổ vào phòng xét nghiệm (ch-d-cua-so.tsx). */
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {Chuong5} from './ch-d-chuong5';
import {Chuong6} from './ch-d-chuong6';

export const PhanD = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  if (c === 5) return <Chuong5 frame={frame} />;
  if (c === 6) return <Chuong6 frame={frame} />;
  return <KheGiuCho frame={frame} chuong={[5, 6]} />;
};
