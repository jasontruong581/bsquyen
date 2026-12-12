/* KHE C của khung ghép toàn video V024: Chương 3 "Cơ chế" (c3-1…c3-8, phố chiều muộn, bốn mức) và Chương 7 "Khi nào cần đi khám hoặc cấp cứu" (c7-1…c7-6, bảng thông tin).
   Ghi đè tệp này nhưng giữ nguyên tên `PhanC` và chữ ký ({frame, hienPhuDe}: KheProps). Vẽ theo khung tuyệt đối `frame` (30 fps, cả video), trả null ngoài chương của mình.
   Hiện là chỗ giữ: nền kem, "[CHỖ GIỮ: Chương N, cảnh id]" và lời đọc. Thay bằng cảnh thật tới đâu thì bỏ chỗ giữ tới đó (KheGiuCho trả null ngoài các chương cho trước).
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe). Mốc: khungCanh('c5-2'), tuKhoa('c5-2', 'cụm') ở day-du-chung.tsx / moc-day-du.ts. Bộ vật dùng chung: vat-mo.tsx, bieu-tuong-gan-mo.tsx (mới) và vat-gan.tsx của V023 (NhaGan, Gach, TuongGach, LaGan, HatDau*).
   Đoạn NGHIÊM của khe này: c3-5 (mức bốn xơ gan: nhạc hạ, SFX im 153,07–164,23 s; kem trầm, be xám ấm, không đen, không đỏ, không nhân vật) và c7-2, c7-3 (cả Chương 7 im SFX, từ 383,15 đến 433,64 s). SFX vui chỉ từ c3-7 (sau 164,23 s).
   Ranh 7→8 do day-du-tong.tsx co/mở cả khung (heSoNoi78); khe C cứ vẽ đủ khung Chương 7.
   Vật chung dùng ở khe này: ThanhBonMuc, NhaMo (muc 1 đến 4), SoiSeo, LaGanMo, KhoMo, biểu tượng chuyển hoá (c3-8, c7-5).
   NGHIÊM: c3-5, c7-2, c7-3.
   Tệp riêng của khe này đặt tên ch-c-*.tsx / ch-c-*.ts; chữ trên hình ở chu-c.ts; SFX ở ch-c-sfx.ts. Thiết kế: plans/261212-0730-video-gan-nhiem-mo/huong-hinh-va-bang-canh-gan-nhiem-mo.md. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanC = ({frame, hienPhuDe}: KheProps) => <KheGiuCho frame={frame} chuong={[3, 7]} />;