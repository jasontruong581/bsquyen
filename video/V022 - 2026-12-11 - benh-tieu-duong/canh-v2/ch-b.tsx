/* KHE B của khung ghép toàn video V022: Chương 2 "Lịch sử" (c2-1…c2-3 → bàn giấy s6-s8 có sẵn → c2-4…c2-6) và Chương 4 "Nguyên nhân" (c4-1…c4-5).
   Ghi đè tệp này nhưng giữ nguyên tên `PhanB` và chữ ký {frame, hienPhuDe}: KheProps. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình.
   - Chương 2: LichSuTruoc [KHUNG_CH2, KHUNG_S6) → DoanBanGiayS6S8 [KHUNG_S6, KHUNG_C24) → LichSuSau [KHUNG_C24, KHUNG_HET_CH2). Nối vào s6 ở khung KHUNG_S6: bàn trơn, tờ giấy con phố 1500x844 ở giữa, máy quay HOME.
   - Chương 4: NguyenNhan, thế giới "phòng khám" (ch-b-phong-kham.tsx).
   Ruy băng chương do tệp này vẽ (Chương 2 kiểu 'giay', Chương 4 kiểu 'pho'); phụ đề và dấu thương hiệu do day-du-tong.tsx vẽ. Quy ước: quy-uoc-builder-day-du.md. */
import {DoanBanGiayS6S8, KHUNG_BAN_GIAY} from './ch2-ban-giay';
import {RuyBangChuong, chuongTaiKhung, khungBatDauChuong, nhanChuong, type KheProps} from './day-du-chung';
import {LichSuSau, LichSuTruoc} from './ch-b-lich-su';
import {NguyenNhan} from './ch-b-nguyen-nhan';
import {KHUNG_C24, KHUNG_CH2, KHUNG_S6} from './ch-b-hang';

export const PhanB = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  if (c === 2) {
    const trongBanGiay = frame >= KHUNG_BAN_GIAY.tu && frame < KHUNG_BAN_GIAY.den;
    return (
      <>
        {frame >= KHUNG_CH2 && frame < KHUNG_S6 && <LichSuTruoc frame={frame} />}
        {trongBanGiay && <DoanBanGiayS6S8 frame={frame} />}
        {frame >= KHUNG_C24 && <LichSuSau frame={frame} />}
        <RuyBangChuong frame={frame} ten={nhanChuong(2)} batDau={khungBatDauChuong(2)} kieu="giay" />
      </>
    );
  }
  if (c === 4) {
    return (
      <>
        <NguyenNhan frame={frame} />
        <RuyBangChuong frame={frame} ten={nhanChuong(4)} batDau={khungBatDauChuong(4)} kieu="pho" />
      </>
    );
  }
  return null;
};
