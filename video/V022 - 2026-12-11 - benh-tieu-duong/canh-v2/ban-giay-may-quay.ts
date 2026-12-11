/* Máy quay của "Bàn giấy lịch sử" (s6 - s8 + màn kết), theo thời gian tuyệt đối của video (giây 41,5 → 76,5).
   Khung đầu (giây 41,5) đúng HOME, độ phóng 1, không trôi: trùng khung cuối của phần "Phố tế bào" (tờ giấy con phố nằm giữa màn hình).
   Mốc giây bám theo lời đọc (moc.ts): ảnh in tới ngay khi nói "1921", mặt người ở "Frederick", chú chó ở "thử nghiệm trên chó", bộ lọc ở "Nhà hoá sinh", lịch ở "11", v.v. */
import {makeCamera, smooth, type Cam, type CamKey} from '../../src/dai/the-gioi/the-gioi-math';
import {T} from '../canh/moc';
import {GIAY_BAT_DAU, HOME, MO} from './ban-giay-hang';

export const KHOA_BAN_GIAY: CamKey[] = [
  [GIAY_BAT_DAU, HOME.x, HOME.y, 1.0, 0], // đúng điểm nối: đứng trên tờ giấy con phố
  [42.75, 1980, 575, 0.9], // trượt khỏi tờ giấy, hơi lùi để thấy mặt bàn
  [43.95, 3010, 590, 1.0, 0.6], // tới tấm ảnh in
  [45.4, 3200, 585, 1.04], // biển Macleod (lời: giáo sư John Macleod)
  [46.6, 3030, 480, 1.08],
  [47.75, 2760, 330, 1.12], // hai khuôn mặt (Frederick, Charles)
  [49.3, 2810, 372, 1.19],
  [50.95, 2800, 612, 1.21, 0.5], // chú chó (thử nghiệm trên chó)
  [T.doctor, 2800, 628, 1.2],
  [53.4, 4380, 560, 1.12], // bộ bình lọc (Nhà hoá sinh James Collip)
  [54.8, 4520, 585, 1.2],
  [56.3, 6330, 420, 1.0, 0.6], // theo lọ trượt tới lịch tường
  [57.6, 6300, 450, 1.03],
  [58.6, 5900, 1060, 1.06], // hạ xuống hình giường bệnh (Leonard Thompson)
  [60.9, 6150, 1100, 1.08],
  [61.6, 6600, 1110, 1.1], // khay có lọ và ống tiêm (nhận mũi insulin đầu tiên)
  [63.2, 6750, 900, 1.1],
  [64.6, 6950, 580, 1.12], // tờ biểu đồ
  [66.0, 6800, 500, 1.12],
  [66.8, 6450, 430, 1.1], // quay lại lịch: khoanh ngày 23
  [67.9, 6650, 800, 1.0],
  [69.0, 6780, 1060, 1.0], // lọ trong trượt vào khay
  [70.4, 6850, 880, 1.06],
  [71.6, 6950, 560, 1.12], // đường rơi vào dải bình thường
  [72.6, 6700, 650, 1.05],
  [MO.ketThuc, 6350, 850, 0.85], // lùi cho thấy cả bàn
  [76.55, 6350, 850, 0.72], // tiếp tục lùi xa dưới màn kết
];

const co = makeCamera(KHOA_BAN_GIAY, {troi: false});
const TROI = {px: 6, zoom: 0.005};

/** Máy quay (giây tuyệt đối của video). Trôi nhẹ liên tục chỉ bật dần sau 1 giây đầu để khung đầu khớp điểm nối. */
export const mayBanGiay = (t: number): Cam => {
  const b = co(t);
  const k = smooth((t - GIAY_BAT_DAU) / 1.2);
  return {x: b.x + k * TROI.px * Math.sin(t * 0.8), y: b.y + k * TROI.px * 0.9 * Math.cos(t * 0.6), z: b.z * (1 + k * TROI.zoom * Math.sin(t * 1.1))};
};

/** Đoạn đo chuyển động theo tiêu chí (trừ màn kết) */
export const DOAN_DO = {tu: GIAY_BAT_DAU, den: MO.ketThuc};
