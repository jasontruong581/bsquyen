/* KHE C của khung ghép toàn video V024: Chương 3 "Cơ chế" (c3-1…c3-8) và Chương 7 "Khi nào cần đi khám hoặc cấp cứu" (c7-1…c7-6).
   Chương 3: ch-c-chuong3.tsx (phố gan chiều muộn bốn đoạn là bốn mức, thanh bốn mức, kho mỡ, sợi chỉ xám, gạch xám). Chương 7: ch-c-chuong7.tsx (bảng thông tin, máy quay gần đứng). Mốc/máy quay/nhãn: ch-c-moc.ts; vật: ch-c-vat.tsx.
   Vẽ theo khung tuyệt đối `frame`, trả null ngoài hai chương này. Đoạn NGHIÊM: c3-5 (nhạc hạ, SFX im) và cả Chương 7 (SFX im, nhạc đã hạ trong bảng nhạc). Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ.
   Ranh 7→8 do day-du-tong.tsx co/mở cả khung (heSoNoi78); khe C vẽ đủ khung Chương 7. Ranh 2→3, 3→4, 6→7 là dip kem do khung ghép lo. */
import {chuongTaiKhung, KheGiuCho, type KheProps} from './day-du-chung';
import {Chuong3} from './ch-c-chuong3';
import {Chuong7} from './ch-c-chuong7';

export const PhanC = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  if (c === 3) return <Chuong3 frame={frame} />;
  if (c === 7) return <Chuong7 frame={frame} />;
  // KheGiuCho trả null ngoài các chương cho trước: giữ để hợp đồng khe (khung-day-du.test.ts) vẫn đọc được chuong={[3, 7]}
  return <KheGiuCho frame={frame} chuong={[3, 7]} />;
};
