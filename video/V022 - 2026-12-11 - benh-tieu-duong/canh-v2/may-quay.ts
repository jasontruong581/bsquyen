/* Máy quay của cảnh mẫu s3 (hướng hình v2): từ cuối s2 (cận cửa tế bào) → lia nhanh lên xưởng tuỵ → theo chiếc chìa xuôi chute và dòng mạch
   → cận ổ khoá, cửa mở → bắt đầu lùi ra ở đầu s4. Mốc giờ lấy theo lời đọc (moc.ts), không đặt tay. */
import {makeCamera, tiLeCo, type Cam, type CamKey} from '../../src/dai/the-gioi/the-gioi-math';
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


/* ---------- toàn bộ phần "Phố tế bào": 0 → 41,5 giây (s1 bữa ăn, s2 trong lòng mạch, s3 như cảnh mẫu, s4 lùi ra, s5 góc rộng, nghỉ co thành hình vẽ trên giấy) ---------- */
/** giây cảnh phố ngừng ở tư thế cuối (hết lời s5); sau đó cả nhóm cảnh co dần thành hình vẽ trên tờ giấy */
export const T_DONG_BANG = 38.8;
export const T_HET_PHO = 41.5;
/** giây co xong: khung cuối của phần (khung 1244, giây 41,467) đã nằm đúng trên tờ giấy */
export const T_CO_XONG = T_HET_PHO - 1 / 30;

const DAU_PHO: CamKey[] = [
  [0, -1520, 545, 1.66], // cận đĩa ăn
  [2.0, -1440, 525, 1.5],
  [3.47, -1400, 510, 1.35], // thức ăn vỡ thành hạt
  [4.3, -1130, 460, 1.2], // theo hạt đầu tiên bay theo đường cong
  [5.06, -930, 540, 1.15], // lùi: cả hàng hạt chờ trước cửa mạch
  [5.93, -780, 590, 1.22],
  [6.55, -620, 730, 1.38], // chúi xuống cửa mạch
  [7.12, -190, 850, 1.45], // trong lòng mạch, theo hạt
  [8.0, 420, 860, 1.45],
  [9.0, 1330, 940, 1.4],
  [10.0, 2050, 1060, 1.08], // "Nhưng": lùi ra, hạ xuống thấy dãy nhà phía dưới sông
  [11.0, 2230, 790, 1.325],
];
const DUOI_PHO: CamKey[] = [
  [24.6, 2430, 770, 1.12], // lùi chậm, zoom 1,4 → 0,7 tới hết s4, hạ dần để thấy cả xưởng trên đồi lẫn dãy nhà bờ dưới
  [27.0, 2280, 780, 0.9],
  [29.5, 2130, 862, 0.75], // nâng mục tiêu máy quay: dãy nhà nhỏ nằm trên vùng đáy 12% khung (chỗ phụ đề)
  [32.0, 1990, 840, 0.67],
  [35.0, 1900, 800, 0.59], // s5: góc rộng (ba biển chỉ đường vẽ to hơn để vẫn đọc được)
  [T_DONG_BANG, 1800, 600, 0.5],
];
export const KHOA_PHO: CamKey[] = [...DAU_PHO, ...KHOA_MAY.slice(0, 10), ...DUOI_PHO];
export const mayPho = makeCamera(KHOA_PHO);

/** Máy quay hiệu dụng của cả đoạn: sau T_DONG_BANG máy quay đứng, nhưng cả nhóm cảnh co lại (độ phóng nhân tỉ lệ co): dùng cho phép đo chuyển động */
export const mayPhoHieuDung = (t: number): Cam => {
  const c = mayPho(Math.min(t, T_DONG_BANG));
  return {...c, z: c.z * tiLeCo(t, T_DONG_BANG, T_CO_XONG)};
};
