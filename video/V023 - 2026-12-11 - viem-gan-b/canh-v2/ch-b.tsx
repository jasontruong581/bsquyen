/* KHE B của khung ghép toàn video V023: Chương 2 "Lịch sử" (c2-1…c2-7, bàn giấy) và Chương 4 "Nguyên nhân và lây truyền" (c4-1…c4-7, ngã tư và bếp nhà).
   Vẽ theo khung tuyệt đối `frame` (30 fps, cả video), trả null ngoài hai chương. Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ (không vẽ trong khe).
   Ranh 1→2 (vật): Chương 2 mở bằng tờ giấy Phố gan ở giữa bàn (ch-b-lich-su.tsx), nối từ cuối Chương 1 do khe A vẽ.
   Ranh 4→5 (cửa sổ): cuối c4-7 vẽ ô cửa sổ sáng đèn (ch-b-nga-tu.tsx, O_CUA ở ch-b-hang.ts), máy quay lùi, dừng, hết câu thì tiến xuyên ô cửa; khe D vẽ phòng xét nghiệm đầu c5-1.
   Tệp riêng của khe: ch-b-*.tsx / ch-b-*.ts; chữ trên hình ở chu-b.ts; SFX ở ch-b-sfx.ts. */
import {AbsoluteFill} from 'remotion';
import {KheGiuCho, RuyBangChuong, chuongTaiKhung, khungBatDauChuong, nhanChuong, type KheProps} from './day-du-chung';
import {LichSu} from './ch-b-lich-su';
import {NgaTu} from './ch-b-nga-tu';

export const PhanB = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  // KheGiuCho trả null ngoài các chương cho trước: giữ để hợp đồng khe (khung-day-du.test.ts) vẫn đọc được chuong={[2, 4]}
  if (c !== 2 && c !== 4) return <KheGiuCho frame={frame} chuong={[2, 4]} />;
  return (
    <AbsoluteFill>
      {c === 2 ? <LichSu frame={frame} /> : <NgaTu frame={frame} />}
      <RuyBangChuong frame={frame} ten={nhanChuong(c)} batDau={khungBatDauChuong(c)} kieu={c === 2 ? 'giay' : 'pho'} />
    </AbsoluteFill>
  );
};
