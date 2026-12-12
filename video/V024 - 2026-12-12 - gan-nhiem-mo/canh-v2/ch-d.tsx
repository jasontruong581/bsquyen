/* KHE D của khung ghép toàn video V024: Chương 5 "Chẩn đoán" (c5-1…c5-8, trạm xét nghiệm) và Chương 6 "Xử lý và phòng ngừa" (c6-1…c6-10, phố ban ngày).
   Ghi đè tệp này nhưng giữ nguyên tên `PhanD` và chữ ký ({frame, hienPhuDe}: KheProps). Vẽ theo khung tuyệt đối `frame` (30 fps, cả video), trả null ngoài chương của mình.
   Hiện là chỗ giữ: nền kem, "[CHỖ GIỮ: Chương N, cảnh id]" và lời đọc. Thay bằng cảnh thật tới đâu thì bỏ chỗ giữ tới đó (KheGiuCho trả null ngoài các chương cho trước).
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe). Mốc: khungCanh('c5-2'), tuKhoa('c5-2', 'cụm') ở day-du-chung.tsx / moc-day-du.ts. Bộ vật dùng chung: vat-mo.tsx, bieu-tuong-gan-mo.tsx (mới) và vat-gan.tsx của V023 (NhaGan, Gach, TuongGach, LaGan, HatDau*).
   Ranh 4→5 (cầu nối xuyên cửa): đầu c5-1 phòng xét nghiệm lộ dần sau ô cửa nhà ở (khe B vẽ phần cuối c4-8; chép sửa ch-d-cua-so của V023); xem chuyen-chuong.ts, bật CAU_NOI_4_5_DA_CO_VAT khi xong.
   Vùng mềm: c6-6 (ly mờ dần, có chữ "xơ gan" trong lời) và c5-7 (mẫu mô): không SFX vui (đã lọc ở nhac-bang-day-du.ts). SFX vui chỉ từ c6-10 trở đi.
   Vật chung dùng ở khe này: KhoMo (kho vơi dần), biểu tượng chuyển hoá, AoGile (c5-5), KinhHienVi (c5-7), đôi giày, rau và cá, hộp thực phẩm trơn, ly trơn.
   Khe D không có cảnh NGHIÊM thuộc [NGHIÊM]; vùng mềm: c6-6, c5-7.
   Tệp riêng của khe này đặt tên ch-d-*.tsx / ch-d-*.ts; chữ trên hình ở chu-d.ts; SFX ở ch-d-sfx.ts. Thiết kế: plans/261212-0730-video-gan-nhiem-mo/huong-hinh-va-bang-canh-gan-nhiem-mo.md. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanD = ({frame, hienPhuDe}: KheProps) => <KheGiuCho frame={frame} chuong={[5, 6]} />;