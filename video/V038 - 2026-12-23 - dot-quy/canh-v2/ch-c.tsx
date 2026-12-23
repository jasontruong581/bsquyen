/* KHE C của V038: Chương 3 "Thời gian là não" (c3-1…c3-9) và Chương 4 "Gọi 115 và chờ xe" (c4-1…c4-5).
   Vẽ theo khung tuyệt đối `frame`, trả chỗ giữ ngoài hai chương. Bảng từng cảnh ở ch-c-bang.tsx; chữ ở chu-c.ts; SFX ở ch-c-sfx.ts; vật vẽ riêng ở vat-c.tsx. */
import {BANG_C3, BANG_C4} from './ch-c-bang';
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {ChuongBang, NenGiay} from './ve-chung';

export const PhanC = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  const t = frame / 30;
  if (c === 3) return <ChuongBang frame={frame} chuong={3} cac={BANG_C3} nen={<NenGiay t={t} mau="#fbf3e0" dom={['#f7e3b8', '#f1e8d0']} seed={3} />} />;
  if (c === 4) return <ChuongBang frame={frame} chuong={4} cac={BANG_C4} nen={<NenGiay t={t} mau="#f3f4e6" dom={['#d9e8ec', '#e6eed9']} seed={4} />} />;
  return <KheGiuCho frame={frame} chuong={[3, 4]} />;
};
