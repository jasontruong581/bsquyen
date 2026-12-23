/* KHE A của khung ghép toàn video V038: Chương 0 "Mở đầu" (c0-1…c0-4), Chương 1 "Chuyện gì xảy ra trong não" (c1-1…c1-6) và Chương 7 "Hồi phục và lời kết" (c7-1…c7-7, màn kết).
   Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình. Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ.
   Bảng từng cảnh ở ch-a-bang.tsx; chữ trên hình ở chu-a.ts; SFX ở ch-a-sfx.ts. */
import {BANG_A0, BANG_A1, BANG_A7} from './ch-a-bang';
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {ChuongBang, NenGiay} from './ve-chung';

export const PhanA = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  const t = frame / 30;
  if (c === 0) return <ChuongBang frame={frame} chuong={0} cac={BANG_A0} nen={<NenGiay t={t} seed={0} />} />;
  if (c === 1) return <ChuongBang frame={frame} chuong={1} cac={BANG_A1} nen={<NenGiay t={t} mau="#fbf2ee" dom={['#f6dcd4', '#e4f0fa']} seed={1} />} />;
  if (c === 7) return <ChuongBang frame={frame} chuong={7} cac={BANG_A7} nen={<NenGiay t={t} mau="#fdf6ea" dom={['#fbe3c4', '#e4f0fa']} seed={7} />} />;
  return <KheGiuCho frame={frame} chuong={[0, 1, 7]} />;
};