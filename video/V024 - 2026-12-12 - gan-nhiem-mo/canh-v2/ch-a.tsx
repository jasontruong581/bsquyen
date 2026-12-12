/* KHE A của khung ghép toàn video V024: Chương 0 "Mở đầu" (c0-1…c0-4, thế giới G bàn giấy), Chương 1 "Gan nhiễm mỡ là gì" (c1-1…c1-5, thế giới P phố gan có kho mỡ) và Chương 8 "Kết" (c8-1…c8-5: bàn giấy, phố đêm, màn kết).
   Ghi đè tệp này nhưng giữ nguyên tên `PhanA` và chữ ký ({frame, hienPhuDe}: KheProps). Vẽ theo khung tuyệt đối `frame` (30 fps, cả video), trả null ngoài chương của mình.
   Đã dựng đủ Chương 0, 1, 8 (ch-a-chuong0/1/8.tsx); KheGiuCho chỉ còn là lưới an toàn ngoài ba chương (test hợp đồng khe đọc chuỗi chuong={[0, 1, 8]}).
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe). Mốc: khungCanh('c5-2'), tuKhoa('c5-2', 'cụm') ở day-du-chung.tsx / moc-day-du.ts. Bộ vật dùng chung: vat-mo.tsx, bieu-tuong-gan-mo.tsx (mới) và vat-gan.tsx của V023 (NhaGan, Gach, TuongGach, LaGan, HatDau*).
   Ranh nối bằng vật do khe vẽ: 0→1 (tờ tranh Phố gan, cửa sổ sáng, có kho mỡ nhỏ, lớn dần lấp khung, cuối Chương 0) và 1→2 (Phố gan co thành tờ giấy trên bàn, cuối Chương 1; khe B vẽ đầu Chương 2, khung đầu Chương 2 máy quay đúng HOME 1,2 giây).
   Ranh 7→8 do day-du-tong.tsx co/mở cả khung (heSoNoi78); khe A chỉ vẽ Chương 8 như bình thường (c8-1 là tờ trục thời gian lấp khung). c8-5 là màn kết thương hiệu: cảnh duy nhất được mờ.
   Vật chung dùng ở khe này: đôi giày, giọt đường, ống mỡ máu, đồng hồ huyết áp, AoGile (c1-2), KhoMo/NhaMo (c1-1, c8-4).
   Khe A (Chương 0, 1, 8) không có cảnh NGHIÊM.
   Tệp riêng của khe này đặt tên ch-a-*.tsx / ch-a-*.ts; chữ trên hình ở chu-a.ts; SFX ở ch-a-sfx.ts. Thiết kế: plans/261212-0730-video-gan-nhiem-mo/huong-hinh-va-bang-canh-gan-nhiem-mo.md. */
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {Chuong0} from './ch-a-chuong0';
import {Chuong1} from './ch-a-chuong1';
import {Chuong8} from './ch-a-chuong8';

export const PhanA = ({frame, hienPhuDe}: KheProps) => {
  const c = chuongTaiKhung(frame);
  if (c === 0) return <Chuong0 frame={frame} />;
  if (c === 1) return <Chuong1 frame={frame} />;
  if (c === 8) return <Chuong8 frame={frame} />;
  return <KheGiuCho frame={frame} chuong={[0, 1, 8]} />;
};