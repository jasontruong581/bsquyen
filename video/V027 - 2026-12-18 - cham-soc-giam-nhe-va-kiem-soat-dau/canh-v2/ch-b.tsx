/* KHE B của khung ghép toàn video V027: Chương 2 "Lịch sử" (c2-1…c2-6, giấy cũ, ruy băng giấy) và Chương 4 "Kiểm soát đau" (c4-1…c4-7).
   Vẽ theo khung tuyệt đối `frame`, trả null ngoài hai chương. Bảng từng cảnh ở ch-b-bang.tsx; chữ ở chu-b.ts; SFX ở ch-b-sfx.ts. */
import {BANG_B2, BANG_B4} from './ch-b-bang';
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {ChuongBang, NenGiay} from './ve-chung';

export const PhanB = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  const t = frame / 30;
  if (c === 2) return <ChuongBang frame={frame} chuong={2} cac={BANG_B2} ruyBang="giay" nen={<NenGiay t={t} mau="#f3ead8" dom={['#eadbbd', '#f6e7cc']} seed={2} />} />;
  if (c === 4) return <ChuongBang frame={frame} chuong={4} cac={BANG_B4} nen={<NenGiay t={t} mau="#f7f4ec" dom={['#e3efe0', '#f8e2cf']} seed={4} />} />;
  return <KheGiuCho frame={frame} chuong={[2, 4]} />;
};
