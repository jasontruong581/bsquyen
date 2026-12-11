/* Đoạn "Bàn giấy lịch sử" của bản thử (s6 → s8: ảnh Banting và Best, Collip tinh chế, 11/01/1922, 23/01/1922) đặt đúng chỗ trong Chương 2 của bản đầy đủ.
   Chạy từ lúc lời s6 bắt đầu (trừ 0,01 s để khớp giây 41,5 của bản thử) tới hết s8 (đầu cảnh c2-4). Ngoài khoảng đó trả null.
   Điểm nối cho builder Chương 2 (xem ch-b.tsx): ở khung đầu của đoạn (KHUNG_BAN_GIAY.tu), màn hình phải ĐÚNG là khung đầu của PhanBanGiay: mặt bàn phẳng #E3CFA6, giữa màn hình
   là tờ giấy con phố 1500x844 (ảnh tĩnh PHO_SRC), máy quay HOME (960, 540) độ phóng 1; máy quay trượt đi ngay sau đó (~1,25 s tới tấm ảnh in). Cảnh c2-1 → c2-3 (trước s6) nên kết thúc ở đúng trạng thái này
   (hoặc chuyển cắt/mờ sang nó). Sau s8 (cảnh c2-4) đoạn này kết thúc ở bàn xa, camera lùi (zoom 0,85 → 0,72); cảnh kế nên bắt đầu bằng cắt hoặc mờ.
   Ruy băng chương, màn kết, phụ đề đều tắt (do khe và khung ghép lo). Tệp của bộ khung: builder chỉ import, không sửa. */
import {PhanBanGiay} from './ban-giay-phan';
import {KHUNG_BAT_DAU_BAN_GIAY} from './dong-bo-day-du';
import {khungCanh} from './day-du-chung';

export {KHUNG_BAT_DAU_BAN_GIAY};
/** Khung (tuyệt đối) đoạn s6-s8 chiếm: tu = đầu s6 trừ 0,01 s (điểm nối), den = đầu cảnh sau s8 (độc quyền) */
export const KHUNG_BAN_GIAY = {tu: KHUNG_BAT_DAU_BAN_GIAY, den: khungCanh('s8').den};

/** Phần bàn giấy s6-s8 tại khung tuyệt đối `frame`; null ngoài [KHUNG_BAN_GIAY.tu, den) */
export const DoanBanGiayS6S8 = ({frame}: {frame: number}) => {
  if (frame < KHUNG_BAN_GIAY.tu || frame >= KHUNG_BAN_GIAY.den) return null;
  return <PhanBanGiay frame={frame} batDau={KHUNG_BAT_DAU_BAN_GIAY} hienPhuDe={false} veKet={false} ruyBang={false} />;
};
