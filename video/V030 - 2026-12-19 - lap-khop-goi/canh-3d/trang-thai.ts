/* Các đại lượng theo thời gian dùng chung cho cảnh 3D và lớp phủ 2D (hàm thuần của t, giây): bộ phận nào đã được lắp, xương đùi nhấc lên hay hạ xuống, xương mờ để thấy dây chằng,
   bọt khí, cơ nâng đỡ gối. Toạ độ cm theo hệ trục của file .glb (xem hinh.ts). */
import {S, E, T, sm, win, kf, clamp01} from './moc';

/** Hiện trong mở đầu (cả khớp gối đã lắp) rồi tháo ra trước Bản 1 */
export const hookAt = (t: number) => 1 - sm(t, T.b1 - 0.55, 0.45);
/** Từ cảnh "Xong rồi!" trở đi mọi thứ đều có mặt */
export const allAt = (t: number) => sm(t, T.done - 0.3, 0.6);
const part = (t: number, at: number, d = 0.6) => Math.max(hookAt(t), sm(t, at - 0.1, d), allAt(t));

export const femurAt = (t: number) => part(t, T.femur);
export const tibiaAt = (t: number) => part(t, T.tibia);
export const cartAt = (t: number) => part(t, T.cart);
export const meniscusAt = (t: number) => part(t, T.menisc);
export const aclAt = (t: number) => part(t, T.acl);
export const pclAt = (t: number) => part(t, T.cross);
export const mclAt = (t: number) => part(t, T.inside);
export const lclAt = (t: number) => part(t, T.outside);
export const patellaAt = (t: number) => part(t, T.patella);
export const muscleAt = (t: number) => part(t, T.quadTendon, 0.8);
/** Màng hoạt dịch: hiện ở Bản 7, ẩn đi ở cảnh sụn (s10, s11 cần thấy sụn) rồi hiện lại cho bọt khí */
export const synAt = (t: number) => {
  const base = Math.max(sm(t, T.membrane - 0.1, 0.7), 0);
  const hideCart = win(t, S(10) - 0.3, S(12) - 0.2, 0.4);
  return t < S(9) - 0.2 ? (t < T.membrane - 0.1 ? 0 : base) : base * (1 - hideCart) * (1 - sm(t, S(13) - 0.1, 0.5) * 0.7);
};
export const filmAt = (t: number) => sm(t, T.film - 0.1, 0.8) * (1 - win(t, S(10) - 0.3, S(11) - 0.2, 0.4));

/** Độ lệch của cụm xương đùi (xương đùi, sụn, xương bánh chè, cơ) so với vị trí lắp xong, cm (dương = nhấc lên) */
export const femurDy = (t: number) =>
  kf(
    [
      [0, 0],
      [T.b1 - 0.55, 0],
      [T.femur - 0.15, 5.5],
      [T.femur + 0.9, 1.5],
      [T.bare + 0.3, 1.5],
      [T.rub - 0.1, 0.9],
      [T.rub + 0.3, -0.42],
      [S(3) + 0.1, -0.42],
      [T.cart + 0.4, 0],
      [T.b3 + 0.3, 0],
      [T.menisc + 0.5, 3.0],
      [T.between - 0.1, 3.0],
      [T.between + 0.7, 0],
      [T.cushion + 0.25, -0.14],
      [T.cushion + 0.7, 0],
      [T.pressure - 0.2, 0],
      [T.pockets + 0.3, 0.45],
      [T.noise + 0.5, 0.45],
      [T.painless - 0.1, 0],
    ],
    t,
  );
/** Rung nhẹ khi hai đầu xương trần cọ vào nhau (cm theo X) */
export const rubShake = (t: number) => (t < T.rub - 0.1 || t > T.rub + 1.7 ? 0 : Math.sin((t - T.rub) * 22) * 0.07 * (1 - clamp01((t - T.rub) / 1.7)));

/** Xương mờ (0 = đặc, 1 = mờ hẳn) để thấy dây chằng chéo ở giữa gối */
export const ghostAt = (t: number) => win(t, T.b4 - 0.1, T.b5 - 0.15, 0.5);

/** Nhấp nháy sáng nhẹ khi một bộ phận vừa được lắp */
export const flash = (t: number, t0: number) => (t < t0 || t > t0 + 1.6 ? 0 : Math.sin(((t - t0) / 1.6) * Math.PI) * (0.6 + 0.4 * Math.sin((t - t0) * 9)));

/** Sụn sáng lên ở cảnh nói sụn không có mạch máu */
export const cartGlow = (t: number) => win(t, T.noVessel - 0.4, E(11) + 0.2, 0.4);
/** Cơ tứ đầu "gồng" nhẹ ở cảnh tập cơ */
export const musclePulse = (t: number) => win(t, T.support - 0.3, E(14) - 0.9, 0.4) * (0.5 + 0.5 * Math.sin((t - T.support) * 4.2));

/** Bọt khí: số lượng đã hình thành (0..1) và độ trôi */
export const bubbleK = (t: number) => sm(t, T.pockets - 0.3, 1.4) * (1 - sm(t, T.painless - 0.2, 0.6));
export const _used = [E];
