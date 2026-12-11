/* Máy quay của cảnh mẫu s3 (hướng hình v2): từ cuối s2 (cận cửa tế bào) → lia nhanh lên xưởng tuỵ → theo chiếc chìa xuôi chute và dòng mạch
   → cận ổ khoá, cửa mở → bắt đầu lùi ra ở đầu s4. Mốc giờ lấy theo lời đọc (moc.ts), không đặt tay. */
import {makeCamera, type CamKey} from '../../src/dai/the-gioi/the-gioi-math';
import {S, T} from '../canh/moc';

/** Đoạn cắt để dựng mẫu: giữa hai câu của s2 (khoảng nghỉ) tới sau "thiếu insulin," của s4 */
export const DOAN_MAU = {tu: 11.9, den: 24.4};
export const HOME = {x: 1500, y: 700};

const whipTu = S(3) + 0.45; // lia nhanh trong lúc "Người giúp việc đó là", tới xưởng đúng lúc chữ "insulin"
const whipDen = whipTu + 0.85;

export const KHOA_MAY: CamKey[] = [
  [DOAN_MAU.tu, 2280, 780, 1.38],
  [13.3, 2360, 780, 1.46],
  [whipTu, 2410, 780, 1.55, 0],
  [whipDen, 1310, 450, 1.28, 0], // xưởng tuỵ
  [T.made - 0.1, 1340, 462, 1.38],
  [18.5, 1580, 560, 1.28], // theo chìa xuôi ống dẫn
  [19.25, 1760, 800, 1.32],
  [20.3, 2250, 780, 1.5], // theo chìa trôi tới ổ khoá
  [21.35, 2440, 780, 1.5],
  [22.55, 2540, 790, 1.4],
  [DOAN_MAU.den + 0.6, 2760, 740, 1.02],
];
export const may = makeCamera(KHOA_MAY);

