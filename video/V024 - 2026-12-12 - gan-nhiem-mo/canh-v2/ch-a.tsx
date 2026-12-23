/* KHE A của khung ghép toàn video V024: Chương 0, 1, 8. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình.
   Phụ đề, dấu thương hiệu, âm thanh do day-du-tong.tsx vẽ. Bảng từng cảnh ở ch-a-bang.tsx (Chương 0), vat-a1.tsx (Chương 1), vat-a8.tsx (Chương 8);
   chữ trên hình ở chu-a.ts; SFX ở ch-a-sfx.ts. Màn kết (ManKetNgang) phủ kín ở 2,45 s cuối video, cùng lúc phụ đề và dấu thương hiệu tự ẩn. */
import {ManKetNgang} from '../../src/dai';
import {BANG_A0, BANG_A1, BANG_A8} from './ch-a-bang';
import {CHU_A} from './chu-a';
import {KheGiuCho, chuongTaiKhung, type KheProps} from './day-du-chung';
import {timelineDayDu} from './moc-day-du';
import {MAU_BAN} from './vat-a8';
import {ChuongBang, NenGiay} from './ve-chung';

const DUOI_KET = 2.45;

export const PhanA = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  const t = frame / 30;
  if (c === 0) return <ChuongBang frame={frame} chuong={0} cac={BANG_A0} nen={<NenGiay t={t} seed={0} />} />;
  if (c === 1) return <ChuongBang frame={frame} chuong={1} cac={BANG_A1} nen={<NenGiay t={t} seed={1} />} />;
  if (c === 8)
    return (
      <>
        <ChuongBang frame={frame} chuong={8} cac={BANG_A8} nen={<NenGiay t={t} seed={8} mau={MAU_BAN} dom={['#dcc291', '#eadbb8']} />} ruyBang="giay" />
        <ManKetNgang t={t} at={timelineDayDu.total - DUOI_KET} moi={CHU_A.a_moiFollow} thamKhao={CHU_A.a_thamKhao} />
      </>
    );
  return <KheGiuCho frame={frame} chuong={[0, 1, 8]} />;
};
