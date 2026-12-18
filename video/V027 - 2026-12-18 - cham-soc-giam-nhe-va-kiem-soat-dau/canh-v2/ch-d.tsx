/* KHE D của khung ghép toàn video V027: Chương 5 "Morphin và những nỗi lo" (c5-1…c5-6) và Chương 6 "Chăm sóc tại nhà" (c6-1…c6-6).
   Vẽ theo khung tuyệt đối `frame`, trả null ngoài hai chương. Bảng từng cảnh ở ch-d-bang.tsx; chữ ở chu-d.ts; SFX ở ch-d-sfx.ts. */
import {BANG_D5, BANG_D6} from './ch-d-bang';
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {ChuongBang, NenGiay} from './ve-chung';

export const PhanD = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  const t = frame / 30;
  if (c === 5) return <ChuongBang frame={frame} chuong={5} cac={BANG_D5} nen={<NenGiay t={t} mau="#f2f7fb" dom={['#dcebf6', '#eef3e2']} seed={5} />} />;
  if (c === 6) return <ChuongBang frame={frame} chuong={6} cac={BANG_D6} nen={<NenGiay t={t} mau="#f5f8ef" dom={['#e1efd9', '#f8e8d0']} seed={6} />} />;
  return <KheGiuCho frame={frame} chuong={[5, 6]} />;
};
