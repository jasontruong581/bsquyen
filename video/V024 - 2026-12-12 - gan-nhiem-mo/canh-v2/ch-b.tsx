/* KHE B của khung ghép toàn video V024: Chương 2, 4. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình.
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ. Bảng từng cảnh ở ch-b-bang.tsx; chữ trên hình ở chu-b.ts; SFX ở ch-b-sfx.ts. */
import {BANG_B2, BANG_B4} from './ch-b-bang';
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {ChuongBang, NenGiay} from './ve-chung';

export const PhanB = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  const t = frame / 30;
  if (c === 2) return <ChuongBang frame={frame} chuong={2} cac={BANG_B2} nen={<NenGiay t={t} seed={2} />} />;
  if (c === 4) return <ChuongBang frame={frame} chuong={4} cac={BANG_B4} nen={<NenGiay t={t} seed={4} />} />;
  return <KheGiuCho frame={frame} chuong={[2, 4]} />;
};
