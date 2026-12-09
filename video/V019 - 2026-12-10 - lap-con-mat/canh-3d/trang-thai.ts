/* Các đại lượng theo thời gian dùng chung cho cảnh 3D và lớp phủ 2D (hàm thuần của t, giây): bộ phận nào đã được lắp, mặt cắt, độ dài nhãn cầu,
   độ dày thủy tinh thể, đồng tử và đường đi của các tia sáng. Toạ độ: cm, gốc ở tâm nhãn cầu, hướng nhìn +y, trục quang học x = X0. */
import {S, E, T, kf, sm, win} from './moc';

export const X0 = -0.065; // trục quang học (tâm mống mắt) so với gốc
export const Y_CORNEA_TOP = 1.36;
export const Y_IRIS = 1.03; // mặt trước mống mắt
export const Y_LENS = 0.68; // tâm thủy tinh thể
export const Y_RETINA = -1.05; // mặt trong võng mạc ở cực sau (mắt bình thường)
export const R_RETINA = 1.1;
export const E_MAX = 0.55; // độ dài thêm của nhãn cầu cận thị (vẽ to hơn thật để nhìn rõ)
export const IRIS_R_IN = 0.15;
export const IRIS_R_OUT = 0.656;
export const Y_LAMP = 1.8; // nguồn sáng (đèn nhỏ) phía trên mắt
const Y_SRC = 1.95;

/** Hiện trong mở đầu (mắt hoàn chỉnh nhìn từ ngoài) rồi tắt trước Bản 1 */
export const hookAt = (t: number) => 1 - sm(t, T.b1 - 0.55, 0.45);
/** Hiện lại ở màn kết */
export const finaleAt = (t: number) => sm(t, S(16) + 0.2, 0.5);
/** Giữ mặt cắt đóng ở mở đầu và màn kết */
export const cutAt = (t: number) => {
  const open = kf([[T.b2 - 0.35, 1.6], [T.b2 + 1.3, 0.023]], t);
  const close = kf([[S(16) - 0.4, 0], [S(16) + 0.4, 1]], t);
  return open + (1.6 - open) * close;
};
/** Giác mạc: 0 = trắng đặc (cầu kín), 1 = trong suốt */
export const clearAt = (t: number) => Math.max(hookAt(t), sm(t, T.cornea - 0.05, 0.9), finaleAt(t));

export const irisAt = (t: number) => Math.max(hookAt(t), sm(t, T.iris - 0.1, 0.6), finaleAt(t));
export const lensAt = (t: number) => Math.max(hookAt(t), sm(t, T.lens - 0.1, 0.6), finaleAt(t));
export const vitAt = (t: number) => Math.max(hookAt(t), sm(t, T.gel - 0.1, 0.8), finaleAt(t));
export const retinaAt = (t: number) => Math.max(hookAt(t), sm(t, T.retina - 0.1, 0.8), finaleAt(t));
export const nerveAt = (t: number) => Math.max(sm(t, T.nerve - 0.1, 0.8), finaleAt(t));

/** Nhân bản màu sáng nhẹ khi một bộ phận vừa được lắp (cho người xem biết "cái mới") */
export const flash = (t: number, t0: number) => (t < t0 || t > t0 + 1.8 ? 0 : Math.sin(((t - t0) / 1.8) * Math.PI) * (0.6 + 0.4 * Math.sin((t - t0) * 9)));

/** Độ dài thêm của nhãn cầu */
export const elongAt = (t: number) => E_MAX * kf([[T.longer - 0.4, 0], [T.longer + 2.4, 1], [S(16) - 0.3, 1], [S(16) + 0.3, 0]], t);
/** Hệ số độ dày thủy tinh thể: dày lên (nhìn gần), mỏng đi (nhìn xa), rồi về bình thường */
export const lensThickAt = (t: number) => kf([[T.thick - 0.3, 1], [T.thick + 0.5, 1.3], [T.thin - 0.2, 1.3], [T.thin + 0.5, 0.74], [E(6) + 0.1, 0.74], [E(6) + 0.8, 1]], t);
/** Bán kính đồng tử (cm): mở to rồi thu nhỏ, rồi mở vừa */
export const pupilAt = (t: number) => kf([[T.iris, 0.4], [T.adjust - 0.2, 0.4], [T.adjust + 0.7, 0.2], [T.adjust + 1.9, 0.4], [E(4) + 0.3, 0.4]], t);

/* ---------- tia sáng ---------- */
export const HS = [-0.45, -0.3, -0.15, 0, 0.15, 0.3, 0.45];
const retinaY = (dx: number, e: number) => Y_RETINA - e + (R_RETINA - Math.sqrt(R_RETINA * R_RETINA - dx * dx));
const corneaY = (dx: number) => Y_CORNEA_TOP - (dx * dx) / (2 * 0.78);
const xAt = (h: number, y: number) => X0 + (h * (Y_SRC - y)) / (Y_SRC - 0.9);

/** Mức hiện của các tia sáng */
export const rayK = (t: number) => win(t, T.light - 0.3, S(9) - 0.1, 0.4) + win(t, S(10) - 0.3, S(12) + 0.2, 0.4);

export type Ray = {pts: [number, number][]; stopped: boolean; end: [number, number]};

/** Đường đi một tia (h = độ cao so với trục lúc tới thủy tinh thể): các điểm (x, y) trong mặt phẳng cắt */
export const rayPath = (h: number, t: number): Ray => {
  const e = elongAt(t);
  const yTop = Y_LAMP;
  const pts: [number, number][] = [[xAt(h, yTop), yTop]];
  const stop = (y: number): Ray => {
    pts.push([xAt(h, y), y]);
    return {pts, stopped: true, end: [xAt(h, y), y]};
  };
  // giác mạc còn trắng đặc (Bản 1): tia dừng ngay ở mặt cầu
  if (t < T.cornea + 0.2) {
    let y = Y_CORNEA_TOP;
    for (let i = 0; i < 4; i++) y = corneaY(xAt(h, y) - X0);
    return stop(y);
  }
  // mống mắt chặn các tia ngoài đồng tử
  if (t > T.iris + 0.4 && Math.abs(h) > pupilAt(t)) return stop(Y_IRIS + 0.0);
  const hl = xAt(h, Y_LENS) - X0;
  const xl = X0 + hl;
  pts.push([xl, Y_LENS]);
  // sau thủy tinh thể: thẳng (chưa có thấu kính) hoặc hội tụ về điểm F trên trục
  const bend = sm(t, T.converge - 0.1, 1.0);
  const yF = Y_RETINA + 1.8 * (lensThickAt(t) - 1);
  const slope = (1 - bend) * (h / (Y_SRC - 0.9)) + bend * (-hl / (Y_LENS - yF));
  // đi tiếp tới võng mạc (hoặc tường sau): giải gần đúng vì võng mạc hơi cong
  let y = retinaY(0, e);
  for (let i = 0; i < 4; i++) y = retinaY(xl + slope * (Y_LENS - y) - X0, e);
  const x = xl + slope * (Y_LENS - y);
  pts.push([x, y]);
  return {pts, stopped: false, end: [x, y]};
};
