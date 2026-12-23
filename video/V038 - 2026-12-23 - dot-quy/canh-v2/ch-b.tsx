/* KHE B của V038: Chương 2 "BE-FAST: sáu dấu hiệu" (c2-1 … c2-9), vẽ theo khung tuyệt đối `frame`, trả null ngoài chương này.
   Bảng từng cảnh ở ch-b-bang.tsx; vật vẽ ở vat-b.tsx; chữ ở chu-b.ts; SFX ở ch-b-sfx.ts. Dải theo dõi sáu chữ vẽ trên khung, trên cả máy quay của bảng. */
import {BANG_B2} from './ch-b-bang';
import {chuongTaiKhung, type KheProps} from './day-du-chung';
import {tuKhoa} from './moc-day-du';
import {TheoDoi} from './vat-b';
import {ChuongBang, NenGiay} from './ve-chung';

/** Giây từng chữ B E F A S T bắt đầu (lời đầu của cảnh c2-2 … c2-7); dải hiện từ chữ B và ẩn khi sang cảnh so sánh c2-8 */
const MOC_CHU = ['c2-2', 'c2-3', 'c2-4', 'c2-5', 'c2-6', 'c2-7'].map((id) => tuKhoa(id, 0));
const RA = tuKhoa('c2-8', 0);

export const PhanB = ({frame}: KheProps) => {
  if (chuongTaiKhung(frame) !== 2) return null;
  const t = frame / 30;
  return (
    <>
      <ChuongBang frame={frame} chuong={2} cac={BANG_B2} nen={<NenGiay t={t} mau="#f8efe3" dom={['#f1e0d8', '#e4eef3']} seed={2} />} />
      <TheoDoi t={t} moc={MOC_CHU} vao={MOC_CHU[0] - 0.15} ra={RA - 0.1} />
    </>
  );
};
