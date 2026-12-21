/* Các đại lượng theo thời gian dùng chung cho cảnh 3D và lớp phủ 2D (hàm thuần của t, giây): bộ phận nào đã được lắp, các kính lúp phóng to
   (men cắt thức ăn, tiểu đảo, cửa tế bào), dòng dịch tuỵ / dịch mật / glucagon / đường. Toạ độ cm theo hệ trục của file .glb (xem hinh.ts). */
import {S, E, T, sm, win, clamp01} from './moc';

/** Hiện trong mở đầu (cả vùng bụng trên đã lắp) rồi tháo ra trước Bản 1 */
export const hookAt = (t: number) => 1 - sm(t, T.b1 - 0.55, 0.45);
/** Từ cảnh "Xong rồi!" trở đi mọi thứ đều có mặt */
export const allAt = (t: number) => sm(t, T.done - 0.3, 0.6);

/* ---------- cơ quan thật ---------- */
/** Dạ dày và gan chỉ có mặt ở cảnh xong và màn kết; từ cảnh "Bạn có biết" tới hết phần khuyến nghị thì ẩn để thẻ chữ không đè lên */
const bigAt = (t: number) => 1 - sm(t, S(12) - 0.3, 0.6) * (1 - sm(t, S(16) - 0.3, 0.6));
export const stomachAt = (t: number) => Math.max(hookAt(t), win(t, T.stomach - 0.1, T.head - 0.15, 0.4), allAt(t) * bigAt(t));
export const spineAt = (t: number) => Math.max(hookAt(t), win(t, T.spine - 0.1, T.head - 0.15, 0.4), allAt(t));
export const duodenumAt = (t: number) => Math.max(hookAt(t), sm(t, T.duodenum - 0.1, 0.6), allAt(t));
export const spleenAt = (t: number) => Math.max(hookAt(t), win(t, T.spleen - 0.1, S(4) + 0.3, 0.4), allAt(t));
export const gallAt = (t: number) => Math.max(hookAt(t), sm(t, T.bile - 0.15, 0.6) * (1 - sm(t, S(6) - 0.2, 0.5)), allAt(t));
export const liverAt = (t: number) => Math.max(hookAt(t), sm(t, T.tellLiver - 0.6, 0.7) * (1 - sm(t, S(10) - 0.1, 0.6)), allAt(t) * 0.6 * bigAt(t));
/** Mô hình tuỵ trong suốt để thấy ống tuỵ và các tiểu đảo bên trong */
export const glassAt = (t: number) =>
  Math.max(win(t, T.spine - 0.2, T.head - 0.15, 0.4), win(t, T.duct - 0.4, S(6) - 0.2, 0.5), win(t, S(6) - 0.2, T.hormone + 0.5, 0.4), allAt(t) * (1 - sm(t, S(13), 0.5)));
export const ductAt = (t: number) => Math.max(win(t, T.duct - 0.2, S(6) - 0.2, 0.45), allAt(t) * (1 - sm(t, S(13), 0.5)));
export const dotsAt = (t: number) => win(t, S(6) - 0.1, T.hormone - 0.55, 0.4);

/** Vùng của tuỵ được tô màu khi nhắc tới: 0..1 */
export const headAt = (t: number) => win(t, T.head - 0.1, T.tail - 0.25, 0.3);
export const tailAt = (t: number) => win(t, T.tail - 0.1, T.spleen + 0.9, 0.3);
export const bodyAt = (t: number) => win(t, T.body - 0.1, T.fish + 0.3, 0.3);
/** Tuỵ có tô vùng đầu/thân/đuôi hay chỉ một màu */
export const regionsAt = (t: number) => Math.max(headAt(t), tailAt(t), bodyAt(t));

/** Nhấp nháy sáng nhẹ khi một bộ phận vừa được lắp */
export const flash = (t: number, t0: number) => (t < t0 || t > t0 + 1.6 ? 0 : Math.sin(((t - t0) / 1.6) * Math.PI) * (0.6 + 0.4 * Math.sin((t - t0) * 9)));

/* ---------- kính lúp: men cắt thức ăn (Bản 3) ---------- */
export const ENZ_WINDOW: [number, number] = [T.cut - 1.0, E(5) + 0.25];
export const enzStageAt = (t: number) => win(t, ENZ_WINDOW[0], ENZ_WINDOW[1], 0.5);
export const foodCutAt = (t: number, id: 'carb' | 'fat' | 'protein') => sm(t, T[id] + 0.35, 1.0);
/** Khoảng thời gian cảnh men phóng to: dùng cho dòng "hình minh hoạ" */
export const onEnzStage = (t: number) => t >= ENZ_WINDOW[0] + 0.4 && t <= ENZ_WINDOW[1];

/* ---------- kính lúp: tiểu đảo, cửa tế bào (Bản 4 đến Bản 6) ---------- */
export const ISL_WINDOW: [number, number] = [T.hormone - 1.0, T.tellLiver + 0.3];
export const isletStageAt = (t: number) => win(t, ISL_WINDOW[0], ISL_WINDOW[1], 0.55);
export const isletAt = (t: number) => Math.max(win(t, ISL_WINDOW[0], S(8) - 0.05, 0.4), win(t, S(9) - 0.2, ISL_WINDOW[1], 0.4));
export const cellSceneAt = (t: number) => win(t, S(8) - 0.05, S(9) - 0.05, 0.4);
export const onIsletStage = (t: number) => t >= ISL_WINDOW[0] + 0.4 && t <= ISL_WINDOW[1];
/** Tế bào beta / an-pha lộ màu khi lời đọc nhắc tới */
export const betaColorAt = (t: number) => sm(t, T.beta - 0.2, 0.5);
export const alphaColorAt = (t: number) => sm(t, T.b6 + 0.1, 0.5);
/** Mức đường trong máu (0..1) tại kính lúp: tăng sau bữa ăn, thấp ở Bản 6 */
export const sugarLevelAt = (t: number) => {
  if (t < T.meal) return 0.3;
  if (t < S(9)) return 0.3 + 0.7 * sm(t, T.meal, 2.0);
  return 1 - 0.85 * sm(t, T.low, 1.2);
};
/** Cửa tế bào: mở dần từ lúc chìa khoá tới */
export const doorOpenAt = (t: number) => sm(t, T.open + 0.3, 0.8);
export const keyArriveAt = (t: number) => sm(t, S(8) + 0.1, Math.max(0.8, T.open - S(8)));

/* ---------- dòng dịch và hạt trong cảnh lớn ---------- */
export type Flow = {id: 'juice' | 'bile' | 'glucagon' | 'liverSugar'; a: number; b: number; cycle: number; n: number};
export const FLOWS: Flow[] = [
  {id: 'juice', a: T.duct - 0.2, b: T.cut - 1.0, cycle: 2.8, n: 8},
  {id: 'bile', a: T.bile - 0.2, b: T.cut - 1.0, cycle: 2.8, n: 5},
  {id: 'juice', a: T.done + 0.2, b: S(12) - 0.2, cycle: 2.6, n: 8},
  {id: 'bile', a: T.done + 0.2, b: S(12) - 0.2, cycle: 2.6, n: 5},
  {id: 'glucagon', a: T.tellLiver - 0.1, b: T.use + 0.4, cycle: 2.2, n: 5},
  {id: 'liverSugar', a: T.store - 0.2, b: E(9) + 0.6, cycle: 2.2, n: 6},
];
export const flowK = (t: number, f: Flow) => sm(t, f.a, 0.3) * (1 - sm(t, f.b, 0.4));

export const _used = [clamp01];
