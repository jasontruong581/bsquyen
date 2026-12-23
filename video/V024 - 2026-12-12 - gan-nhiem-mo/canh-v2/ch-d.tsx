/* KHE D của khung ghép toàn video V024: Chương 5, 6. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình.
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ. Bảng từng cảnh ở ch-d-bang.tsx; chữ trên hình ở chu-d.ts; SFX ở ch-d-sfx.ts. */
import {BANG_D5, BANG_D6} from './ch-d-bang';
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {ChuongBang, NenGiay} from './ve-chung';

export const PhanD = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  const t = frame / 30;
  if (c === 5) return <ChuongBang frame={frame} chuong={5} cac={BANG_D5} nen={<NenGiay t={t} seed={5} />} />;
  if (c === 6) return <ChuongBang frame={frame} chuong={6} cac={BANG_D6} nen={<NenGiay t={t} seed={6} />} />;
  return <KheGiuCho frame={frame} chuong={[5, 6]} />;
};
