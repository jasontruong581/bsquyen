/* Các đại lượng theo thời gian dùng chung cho cảnh 3D, máy quay và lớp phủ 2D (hàm thuần của t, giây). */
import {DISC_H, ELEMS, poseAll} from './tu-the';
import {T, S, E, kf, sm, win} from './moc';

/* ---------- mốc thời gian dùng chung với lớp phủ ---------- */
export const TT = {
  s1Fade: 4.6,
  rodIn: T.rod - 0.15,
  rodOut: T.cut + 0.1,
  discAdd: T.addDisc,
  cutIn: T.disc + 0.2,
  cutOut: S(6) + 0.9,
  sacrumIn: T.b4 + 0.25,
  plinthIn: T.onBase + 0.1,
  curveA: T.curve - 0.1,
  curveB: T.curve + 2.2,
  ligFront: [T.lig + 0.1, T.front + 0.5] as [number, number],
  ligBack: [T.back - 0.1, T.back + 1.8] as [number, number],
  cordA: T.cord - 0.1,
  cordB: T.l1 + 0.4,
  nerveA: T.n31 - 0.1,
  nerveB: T.gap + 1.2,
  slumpA: T.sit + 0.7,
};

export const kappaAt = (t: number) => {
  if (t < 5.4) return 1;
  const slump = slumpAt(t);
  return (t < TT.curveA ? 0 : sm(t, TT.curveA, TT.curveB - TT.curveA)) * (1 - 0.5 * slump);
};
export const slumpAt = (t: number) => sm(t, TT.slumpA, 1.8) * (1 - sm(t, T.standUp - 0.1, 1.1));
export const closeAt = (t: number) => (t < 5.4 ? 0 : 1 - sm(t, TT.discAdd - 0.1, 1.5));
export const bendAt = (t: number) => kf([[T.flex - 0.2, 0], [T.flex + 0.4, 0.85], [T.rotate - 0.1, 0]], t) + 0.95 * slumpAt(t);
export const twistAt = (t: number) => kf([[T.rotate - 0.3, 0], [T.rotate + 0.4, 0.95], [T.rotate + 0.9, 0]], t);

export const skinAt = (t: number) => {
  const hook = sm(t, 0.2, 0.8) * (1 - sm(t, TT.s1Fade, 0.7));
  const muscle = win(t, T.muscles - 0.5, T.b7 + 0.3, 0.6);
  const fin = sm(t, T.done - 0.3, 1.0) * (1 - slumpAt(t));
  return Math.max(hook, muscle, fin);
};
export const ribsAt = (t: number) => {
  const hook = sm(t, 0.4, 0.8) * (1 - sm(t, TT.s1Fade, 0.7));
  const fin = sm(t, T.done - 0.3, 1.0) * (1 - slumpAt(t));
  return Math.max(hook, fin) * 0.85;
};
export const boneOpacityAt = (t: number) => {
  const hook = 1 - sm(t, TT.s1Fade + 0.1, 0.7) * (t < 5.5 ? 1 : 0);
  const ligGhost = 1 - 0.55 * win(t, T.back - 0.3, S(10) + 0.2, 0.4);
  const canalGhost = 1 - 0.72 * win(t, T.canal - 0.4, T.done - 0.2, 0.7);
  return Math.min(hook, ligGhost, canalGhost);
};
export const tintAt = (t: number) => (t < T.curve ? 1 : kf([[T.curve, 1], [T.curve + 2, 0.55], [T.done, 0.55], [T.done + 1.2, 0.25]], t));


/** Độ cao y (cm, hệ mô hình) của một mảnh (vd 'L3', 'C4', 'L3L4', 'S') theo tư thế lúc t */
export const yOf = (key: string, t: number) => {
  const i = ELEMS.findIndex((e) => e.key === key);
  return poseAll({kappa: kappaAt(t), close: closeAt(t)})[i].pos.y;
};
export {DISC_H};
