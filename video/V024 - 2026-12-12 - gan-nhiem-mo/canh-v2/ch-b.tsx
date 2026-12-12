/* KHE B của khung ghép toàn video V024: Chương 2 "Lịch sử tên gọi" (c2-1…c2-7, bàn giấy) và Chương 4 "Nguyên nhân và yếu tố nguy cơ" (c4-1…c4-8, phố buổi sáng).
   Ghi đè tệp này nhưng giữ nguyên tên `PhanB` và chữ ký ({frame, hienPhuDe}: KheProps). Vẽ theo khung tuyệt đối `frame` (30 fps, cả video), trả null ngoài chương của mình.
   Hiện là chỗ giữ: nền kem, "[CHỖ GIỮ: Chương N, cảnh id]" và lời đọc. Thay bằng cảnh thật tới đâu thì bỏ chỗ giữ tới đó (KheGiuCho trả null ngoài các chương cho trước).
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe). Mốc: khungCanh('c5-2'), tuKhoa('c5-2', 'cụm') ở day-du-chung.tsx / moc-day-du.ts. Bộ vật dùng chung: vat-mo.tsx, bieu-tuong-gan-mo.tsx (mới) và vat-gan.tsx của V023 (NhaGan, Gach, TuongGach, LaGan, HatDau*).
   Ranh 1→2 (vật): Chương 2 mở bằng tờ giấy Phố gan co lại trên bàn, nối từ cuối Chương 1 do khe A vẽ; khung đầu Chương 2 máy quay đúng HOME, 1,2 giây không trôi.
   Ranh 4→5 (cửa sổ): cuối c4-8 vẽ ô cửa của một NGÔI NHÀ Ở (ô cửa vuông, KHÔNG phải nhà gan có chấm mắt); máy quay lùi, dừng tới hết lời (244,49 s), rồi đẩy xuyên cửa khoảng 1,95 giây, phẳng #fff3d9 tới đầu Chương 5; khe D vẽ phòng xét nghiệm lộ dần.
   Xong cầu nối này (cùng khe D) thì bật CAU_NOI_4_5_DA_CO_VAT trong chuyen-chuong.ts. SFX window-open-01 đã có ở bảng chung (nhac-bang-day-du.ts), đừng thêm lại.
   Vật chung dùng ở khe này: HopHoSo, KinhHienVi, VongThiTruong, LaGanMo (Ch4), biểu tượng chuyển hoá (c4-2, c4-4).
   Khe B (Chương 2, 4) không có cảnh NGHIÊM. Cảnh có mẫu mô viêm (c2-4): không SFX vui (đã lọc ở nhac-bang-day-du.ts).
   Tệp riêng của khe này đặt tên ch-b-*.tsx / ch-b-*.ts; chữ trên hình ở chu-b.ts; SFX ở ch-b-sfx.ts. Thiết kế: plans/261212-0730-video-gan-nhiem-mo/huong-hinh-va-bang-canh-gan-nhiem-mo.md. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanB = ({frame, hienPhuDe}: KheProps) => <KheGiuCho frame={frame} chuong={[2, 4]} />;