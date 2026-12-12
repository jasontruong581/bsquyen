/* KHE A của khung ghép toàn video V024: Chương 0 "Mở đầu" (c0-1…c0-4, thế giới G bàn giấy), Chương 1 "Gan nhiễm mỡ là gì" (c1-1…c1-5, thế giới P phố gan có kho mỡ) và Chương 8 "Kết" (c8-1…c8-5: bàn giấy, phố đêm, màn kết).
   Ghi đè tệp này nhưng giữ nguyên tên `PhanA` và chữ ký ({frame, hienPhuDe}: KheProps). Vẽ theo khung tuyệt đối `frame` (30 fps, cả video), trả null ngoài chương của mình.
   Hiện là chỗ giữ: nền kem, "[CHỖ GIỮ: Chương N, cảnh id]" và lời đọc. Thay bằng cảnh thật tới đâu thì bỏ chỗ giữ tới đó (KheGiuCho trả null ngoài các chương cho trước).
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe). Mốc: khungCanh('c5-2'), tuKhoa('c5-2', 'cụm') ở day-du-chung.tsx / moc-day-du.ts. Bộ vật dùng chung: vat-mo.tsx, bieu-tuong-gan-mo.tsx (mới) và vat-gan.tsx của V023 (NhaGan, Gach, TuongGach, LaGan, HatDau*).
   Ranh nối bằng vật do khe vẽ: 0→1 (tờ tranh Phố gan, cửa sổ sáng, có kho mỡ nhỏ, lớn dần lấp khung, cuối Chương 0) và 1→2 (Phố gan co thành tờ giấy trên bàn, cuối Chương 1; khe B vẽ đầu Chương 2, khung đầu Chương 2 máy quay đúng HOME 1,2 giây).
   Ranh 7→8 do day-du-tong.tsx co/mở cả khung (heSoNoi78); khe A chỉ vẽ Chương 8 như bình thường (c8-1 là tờ trục thời gian lấp khung). c8-5 là màn kết thương hiệu: cảnh duy nhất được mờ.
   Vật chung dùng ở khe này: đôi giày, giọt đường, ống mỡ máu, đồng hồ huyết áp, AoGile (c1-2), KhoMo/NhaMo (c1-1, c8-4).
   Khe A (Chương 0, 1, 8) không có cảnh NGHIÊM.
   Tệp riêng của khe này đặt tên ch-a-*.tsx / ch-a-*.ts; chữ trên hình ở chu-a.ts; SFX ở ch-a-sfx.ts. Thiết kế: plans/261212-0730-video-gan-nhiem-mo/huong-hinh-va-bang-canh-gan-nhiem-mo.md. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanA = ({frame, hienPhuDe}: KheProps) => <KheGiuCho frame={frame} chuong={[0, 1, 8]} />;