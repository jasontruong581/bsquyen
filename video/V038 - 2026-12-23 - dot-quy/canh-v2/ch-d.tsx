/* KHE D của khung ghép V038: Chương 5 "Những điều đừng làm" (c5-1…c5-6) và Chương 6 "Ai có nguy cơ, và phòng ngừa" (c6-1…c6-6).
   Vẽ theo khung tuyệt đối `frame`, trả chỗ giữ ngoài chương của mình. Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ.
   Bảng từng cảnh ở ch-d-bang.tsx; chữ trên hình ở chu-d.ts; vật vẽ ở vat-d.tsx; SFX ở ch-d-sfx.ts. */
import {BANG_D5, BANG_D6} from './ch-d-bang';
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {ChuongBang, NenGiay} from './ve-chung';

export const PhanD = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  const t = frame / 30;
  if (c === 5) return <ChuongBang frame={frame} chuong={5} cac={BANG_D5} nen={<NenGiay t={t} mau="#fbefe8" dom={['#f6d6cc', '#f1e6d3']} seed={5} />} />;
  if (c === 6) return <ChuongBang frame={frame} chuong={6} cac={BANG_D6} nen={<NenGiay t={t} mau="#f3f4e2" dom={['#dcecd0', '#fbe3c4']} seed={6} />} />;
  return <KheGiuCho frame={frame} chuong={[5, 6]} />;
};
