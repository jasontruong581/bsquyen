/* KHE A của khung ghép toàn video V023: Chương 0 "Mở đầu" (c0-1…c0-4), Chương 1 "Viêm gan B là gì" (c1-1…c1-5) và Chương 8 "Kết" (c8-1…c8-5, màn kết).
   Ghi đè tệp này nhưng giữ nguyên tên `PhanA` và chữ ký {frame, hienPhuDe}: KheProps. Vẽ theo khung tuyệt đối `frame` (30 fps, cả video), trả null ngoài chương của mình.
   Hiện là chỗ giữ: nền kem, "[CHỖ GIỮ: Chương N, cảnh id]" và lời đọc. Thay bằng cảnh thật tới đâu thì bỏ chỗ giữ tới đó (KheGiuCho trả null ngoài các chương cho trước).
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe). Mốc: khungCanh('c5-2'), tuKhoa('c5-2', 'HBsAg') ở day-du-chung.tsx / moc-day-du.ts. Bộ vật dùng chung: vat-gan.tsx.
   Ranh nối bằng vật do khe vẽ: 0→1 (tờ tranh Phố gan lớn dần lấp khung, cuối Chương 0) và 1→2 (Phố gan co thành tờ giấy trên bàn, cuối Chương 1; khe B vẽ đầu Chương 2).
   Ranh 7→8 do day-du-tong.tsx co/mở cả khung (heSoNoi78); khe A chỉ vẽ Chương 8 như bình thường.
   Tệp riêng của khe này đặt tên ch-a-*.tsx / ch-a-*.ts; chữ trên hình ở chu-a.ts; SFX ở ch-a-sfx.ts. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanA = ({frame}: KheProps) => <KheGiuCho frame={frame} chuong={[0, 1, 8]} />;
