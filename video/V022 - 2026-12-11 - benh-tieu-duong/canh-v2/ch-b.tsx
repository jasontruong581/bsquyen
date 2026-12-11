/* KHE B của khung ghép toàn video V022: Chương 2 "Lịch sử" (c2-1…c2-3 → bàn giấy s6-s8 có sẵn → c2-4…c2-6) và Chương 4 "Nguyên nhân" (c4-1…c4-5).
   Builder khe B GHI ĐÈ tệp này nhưng giữ nguyên tên `PhanB` và chữ ký {frame, hienPhuDe}: KheProps. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình.
   Đã xong: đoạn s6-s8 (DoanBanGiayS6S8, ch2-ban-giay.tsx). Giữ lại và đặt đúng chỗ; các cảnh c2-1…c2-3 và c2-4…c2-6 còn là chỗ giữ, builder dựng mới (nên dùng the-gioi-ban-giay.tsx).
   Điểm nối vào s6: ở khung KHUNG_BAN_GIAY.tu màn hình phải đúng là khung đầu của PhanBanGiay (xem chú thích ch2-ban-giay.tsx).
   Ruy băng Chương 2 kiểu 'giay' do tệp này vẽ (PhanBanGiay đã tắt ruy băng riêng). Phụ đề và dấu thương hiệu do day-du-tong.tsx vẽ. Quy ước: quy-uoc-builder-day-du.md. */
import {DoanBanGiayS6S8, KHUNG_BAN_GIAY} from './ch2-ban-giay';
import {KheGiuCho, RuyBangChuong, chuongTaiKhung, khungBatDauChuong, nhanChuong, type KheProps} from './day-du-chung';

export const PhanB = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  if (c === 2) {
    const trongBanGiay = frame >= KHUNG_BAN_GIAY.tu && frame < KHUNG_BAN_GIAY.den;
    return (
      <>
        {trongBanGiay ? <DoanBanGiayS6S8 frame={frame} /> : <KheGiuCho frame={frame} chuong={2} ruyBang={false} />}
        <RuyBangChuong frame={frame} ten={nhanChuong(2)} batDau={khungBatDauChuong(2)} kieu="giay" />
      </>
    );
  }
  if (c === 4) return <KheGiuCho frame={frame} chuong={4} />;
  return null;
};
