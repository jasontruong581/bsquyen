/* KHE B của khung ghép toàn video V023: Chương 2 "Lịch sử" (c2-1…c2-7) và Chương 4 "Nguyên nhân và lây truyền" (c4-1…c4-7).
   Ghi đè tệp này nhưng giữ nguyên tên `PhanB` và chữ ký {frame, hienPhuDe}: KheProps. Vẽ theo khung tuyệt đối `frame` (30 fps, cả video), trả null ngoài chương của mình.
   Hiện là chỗ giữ: nền kem, "[CHỖ GIỮ: Chương N, cảnh id]" và lời đọc. Thay bằng cảnh thật tới đâu thì bỏ chỗ giữ tới đó (KheGiuCho trả null ngoài các chương cho trước).
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe). Mốc: khungCanh('c5-2'), tuKhoa('c5-2', 'HBsAg') ở day-du-chung.tsx / moc-day-du.ts. Bộ vật dùng chung: vat-gan.tsx.
   Ranh 1→2 (vật): Chương 2 mở bằng bàn giấy, nhận Phố gan co thành tờ giấy từ cuối Chương 1 (khe A vẽ nửa đầu).
   Ranh 4→5 (cầu nối xuyên cửa sổ): khe B vẽ phần ô cửa sổ sáng đèn ở cuối c4-7; khe D vẽ phần máy quay ra khỏi ô cửa vào phòng xét nghiệm ở đầu c5-1.
   Trong lúc chưa có cảnh vật, chuyen-chuong.ts để lớp kem ấm sáng che ranh này (CAU_NOI_4_5_DA_CO_VAT = false).
   Tệp riêng của khe này đặt tên ch-b-*.tsx / ch-b-*.ts; chữ trên hình ở chu-b.ts; SFX ở ch-b-sfx.ts. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanB = ({frame}: KheProps) => <KheGiuCho frame={frame} chuong={[2, 4]} />;
