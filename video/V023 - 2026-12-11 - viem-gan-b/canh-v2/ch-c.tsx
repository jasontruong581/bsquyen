/* KHE C của khung ghép toàn video V023: Chương 3 "Cơ chế" (c3-1…c3-8) và Chương 7 "Khi nào cần đi khám hoặc cấp cứu" (c7-1…c7-6).
   Ghi đè tệp này nhưng giữ nguyên tên `PhanC` và chữ ký {frame, hienPhuDe}: KheProps. Vẽ theo khung tuyệt đối `frame` (30 fps, cả video), trả null ngoài chương của mình.
   Hiện là chỗ giữ: nền kem, "[CHỖ GIỮ: Chương N, cảnh id]" và lời đọc. Thay bằng cảnh thật tới đâu thì bỏ chỗ giữ tới đó (KheGiuCho trả null ngoài các chương cho trước).
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe). Mốc: khungCanh('c5-2'), tuKhoa('c5-2', 'HBsAg') ở day-du-chung.tsx / moc-day-du.ts. Bộ vật dùng chung: vat-gan.tsx.
   Đoạn NGHIÊM của khe này: c3-6, c3-7 và cả Chương 7 (không SFX, nhạc hạ, virus vắng mặt hoặc rất nhỏ, không nét vui). Chương 7 là bảng thông tin: máy quay gần đứng (trôi 1 đến 2%).
   Cuối Chương 7 khung co về 50% rồi Chương 8 mở ra (day-du-tong.tsx, heSoNoi78): khe C cứ vẽ đủ khung, không tự co.
   Tệp riêng của khe này đặt tên ch-c-*.tsx / ch-c-*.ts; chữ trên hình ở chu-c.ts; SFX ở ch-c-sfx.ts. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanC = ({frame}: KheProps) => <KheGiuCho frame={frame} chuong={[3, 7]} />;
