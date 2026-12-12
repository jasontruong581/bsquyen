/* KHE B của khung ghép toàn video V024: Chương 2 "Lịch sử tên gọi" (c2-1…c2-7, bàn giấy, ch-b-lich-su.tsx) và Chương 4 "Nguyên nhân và yếu tố nguy cơ" (c4-1…c4-8, quảng trường Phố gan buổi sáng, ch-b-nguyen-nhan.tsx).
   Vẽ theo khung tuyệt đối `frame` (30 fps, cả video), trả null ngoài hai chương. Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe).
   Ranh 1→2 (vật): Chương 2 mở bằng tờ giấy Phố gan ở giữa bàn, nối từ cuối Chương 1 do khe A vẽ; máy quay đúng HOME, không trôi trong 1,2 giây đầu.
   Ranh 4→5 (cửa): cuối c4-8 vẽ ô cửa vuông của một NGÔI NHÀ Ở (không phải nhà gan có chấm mắt); máy quay lùi, dừng tới hết lời, rồi đẩy xuyên ô cửa, phẳng #fff3d9 tới đầu Chương 5 (O_CUA ở ch-b-hang.ts; khe D vẽ phòng xét nghiệm lộ dần).
   Xong cầu nối này (cùng khe D) thì bật CAU_NOI_4_5_DA_CO_VAT trong chuyen-chuong.ts. SFX window-open-01 đã có ở bảng chung (nhac-bang-day-du.ts), không thêm lại.
   Tệp riêng của khe: ch-b-*.tsx / ch-b-*.ts; chữ trên hình ở chu-b.ts; SFX ở ch-b-sfx.ts. */
import {AbsoluteFill} from 'remotion';
import {KheGiuCho, RuyBangChuong, chuongTaiKhung, khungBatDauChuong, nhanChuong, type KheProps} from './day-du-chung';
import {LichSu} from './ch-b-lich-su';
import {NguyenNhan} from './ch-b-nguyen-nhan';

export const PhanB = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  // KheGiuCho trả null ngoài các chương cho trước: giữ để hợp đồng khe (khung-day-du.test.ts) vẫn đọc được chuong={[2, 4]}
  if (c !== 2 && c !== 4) return <KheGiuCho frame={frame} chuong={[2, 4]} />;
  return (
    <AbsoluteFill>
      {c === 2 ? <LichSu frame={frame} /> : <NguyenNhan frame={frame} />}
      <RuyBangChuong frame={frame} ten={nhanChuong(c)} batDau={khungBatDauChuong(c)} kieu={c === 2 ? 'giay' : 'pho'} />
    </AbsoluteFill>
  );
};
