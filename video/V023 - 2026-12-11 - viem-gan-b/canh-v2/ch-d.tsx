/* KHE D của khung ghép toàn video V023: Chương 5 "Chẩn đoán" (c5-1…c5-8) và Chương 6 "Xử lý và phòng ngừa" (c6-1…c6-10).
   Ghi đè tệp này nhưng giữ nguyên tên `PhanD` và chữ ký {frame, hienPhuDe}: KheProps. Vẽ theo khung tuyệt đối `frame` (30 fps, cả video), trả null ngoài chương của mình.
   Hiện là chỗ giữ: nền kem, "[CHỖ GIỮ: Chương N, cảnh id]" và lời đọc. Thay bằng cảnh thật tới đâu thì bỏ chỗ giữ tới đó (KheGiuCho trả null ngoài các chương cho trước).
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe). Mốc: khungCanh('c5-2'), tuKhoa('c5-2', 'HBsAg') ở day-du-chung.tsx / moc-day-du.ts. Bộ vật dùng chung: vat-gan.tsx.
   Ranh 4→5 (cầu nối xuyên cửa sổ): đầu c5-1 máy quay ra khỏi ô cửa sổ sáng đèn (khe B vẽ phần cuối c4-7); xem chuyen-chuong.ts.
   Đoạn NGHIÊM của khe này: c6-6, c6-8, c6-9 (không SFX, nhạc hạ, virus vắng mặt hoặc rất nhỏ, không nét vui). SFX vui chỉ từ c6-10 trở đi.
   Tệp riêng của khe này đặt tên ch-d-*.tsx / ch-d-*.ts; chữ trên hình ở chu-d.ts; SFX ở ch-d-sfx.ts. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanD = ({frame}: KheProps) => <KheGiuCho frame={frame} chuong={[5, 6]} />;
