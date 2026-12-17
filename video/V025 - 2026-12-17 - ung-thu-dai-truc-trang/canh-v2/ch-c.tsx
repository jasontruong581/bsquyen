/* KHE C của khung ghép toàn video V025: Chương 3 "Ai có nguy cơ cao hơn" (c3-1…c3-6) và Chương 7 "Khi nào cần đi khám hoặc cấp cứu" (c7-1…c7-5, nghiêm: nền trầm, không SFX).
   Vẽ theo khung tuyệt đối `frame`, trả null ngoài hai chương. Bảng từng cảnh ở ch-c-bang.tsx; chữ ở chu-c.ts; SFX ở ch-c-sfx.ts. */
import {BANG_C3, BANG_C7} from './ch-c-bang';
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {ChuongBang, NenGiay} from './ve-chung';

export const PhanC = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  const t = frame / 30;
  if (c === 3) return <ChuongBang frame={frame} chuong={3} cac={BANG_C3} nen={<NenGiay t={t} mau="#fbf3ef" dom={['#f6dcd4', '#efe4f3']} seed={3} />} />;
  if (c === 7) return <ChuongBang frame={frame} chuong={7} cac={BANG_C7} nen={<NenGiay t={t} mau="#f4ede2" dom={['#eadfcd', '#e6e2da']} seed={7} />} />;
  return <KheGiuCho frame={frame} chuong={[3, 7]} />;
};
