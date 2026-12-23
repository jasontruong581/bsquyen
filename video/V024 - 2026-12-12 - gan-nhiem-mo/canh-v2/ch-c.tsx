/* KHE C của khung ghép toàn video V024: Chương 3, 7. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình.
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ. Bảng từng cảnh ở ch-c-bang.tsx; chữ trên hình ở chu-c.ts; SFX ở ch-c-sfx.ts. */
import {BANG_C3, BANG_C7} from './ch-c-bang';
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {ChuongBang, NenGiay} from './ve-chung';

export const PhanC = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  const t = frame / 30;
  if (c === 3) return <ChuongBang frame={frame} chuong={3} cac={BANG_C3} nen={<NenGiay t={t} seed={3} />} />;
  if (c === 7) return <ChuongBang frame={frame} chuong={7} cac={BANG_C7} nen={<NenGiay t={t} seed={7} />} />;
  return <KheGiuCho frame={frame} chuong={[3, 7]} />;
};
