/* KHE A của khung ghép toàn video V024: Chương 0, 1, 8. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình.
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ. Bảng từng cảnh ở ch-a-bang.tsx; chữ trên hình ở chu-a.ts; SFX ở ch-a-sfx.ts. */
import {BANG_A0, BANG_A1, BANG_A8} from './ch-a-bang';
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {ChuongBang, NenGiay} from './ve-chung';

export const PhanA = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  const t = frame / 30;
  if (c === 0) return <ChuongBang frame={frame} chuong={0} cac={BANG_A0} nen={<NenGiay t={t} seed={0} />} />;
  if (c === 1) return <ChuongBang frame={frame} chuong={1} cac={BANG_A1} nen={<NenGiay t={t} seed={1} />} />;
  if (c === 8) return <ChuongBang frame={frame} chuong={8} cac={BANG_A8} nen={<NenGiay t={t} seed={8} />} />;
  return <KheGiuCho frame={frame} chuong={[0, 1, 8]} />;
};
