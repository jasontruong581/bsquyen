/* Các đại lượng theo thời gian dùng chung cho cảnh 3D và lớp phủ 2D (hàm thuần của t, giây): bộ phận nào đã được lắp, mặt cắt thận, dòng máu / nước tiểu, nephron phóng to.
   Toạ độ cm theo hệ trục của file .glb (xem hinh.ts). */
import * as THREE from 'three';
import {S, E, T, sm, win, clamp01} from './moc';

/** Mặt phẳng cắt thận (Z, cm) và vị trí đặt nephron phóng to (trên mặt cắt, gần vỏ thận) */
export const CUT_Z = 0.6;
export const NEPH_P = new THREE.Vector3(-7.95, -1.8, CUT_Z + 0.08);
export const nephWorld = (x: number, y: number, z = 0) => new THREE.Vector3(NEPH_P.x + 0.1 * x, NEPH_P.y + 0.1 * y, NEPH_P.z + 0.1 * z);

/** Hiện trong mở đầu (cả hệ tiết niệu trên đã lắp) rồi tháo ra trước Bản 1 */
export const hookAt = (t: number) => 1 - sm(t, T.b1 - 0.55, 0.45);
/** Từ cảnh "Xong rồi!" trở đi mọi thứ đều có mặt */
export const allAt = (t: number) => sm(t, T.done - 0.3, 0.6);

/** Mức mở mặt cắt thận (0 = còn nguyên, 1 = đã bỏ nửa trước): mở ở Bản 3, đóng lại trước Bản 5 */
export const cutAt = (t: number) => sm(t, T.inside + 0.1, 0.9) * (1 - sm(t, S(7) - 0.3, 0.7));
export const capAt = (t: number) => sm(cutAt(t), 0.9, 0.1);
/** Mặt phẳng cắt: giữ phần có Z <= clipZ */
export const clipZ = (t: number) => CUT_Z + (1 - cutAt(t)) * 8;

export const kidneyLAt = (t: number) => Math.max(hookAt(t), win(t, T.both - 0.25, E(2) + 0.1, 0.4), allAt(t));
export const spineAt = (t: number) => win(t, T.both - 0.25, E(2) + 0.1, 0.4);
const vesselHide = (t: number) => 1 - cutAt(t);
export const arteryAt = (t: number) => Math.max(hookAt(t), sm(t, T.artery - 0.1, 0.6), allAt(t)) * vesselHide(t);
export const veinAt = (t: number) => Math.max(hookAt(t), sm(t, T.vein - 0.1, 0.6), allAt(t)) * vesselHide(t);
export const ureterRAt = (t: number) => Math.max(hookAt(t), sm(t, T.ureter - 0.1, 0.7), allAt(t));
export const ureterLAt = (t: number) => Math.max(hookAt(t), sm(t, T.b7 - 0.1, 0.7), allAt(t));
export const bladderAt = (t: number) => Math.max(hookAt(t), 0.28 * sm(t, T.toBladder - 0.2, 0.5), sm(t, T.b7 - 0.1, 0.6), allAt(t));
/** Mực nước tiểu trong bàng quang (0..1) */
export const bladderFill = (t: number) => Math.max(0.55 * sm(t, T.bladder - 0.1, 3), 0.85 * sm(t, T.pBladder - 0.2, 1.5)) * (t < S(11) ? 1 : 1);

/** Nhấp nháy sáng nhẹ khi một bộ phận vừa được lắp */
export const flash = (t: number, t0: number) => (t < t0 || t > t0 + 1.6 ? 0 : Math.sin(((t - t0) / 1.6) * Math.PI) * (0.6 + 0.4 * Math.sin((t - t0) * 9)));

/* ---------- nephron phóng to ---------- */
export const STAGE_WINDOW: [number, number] = [S(5) - 0.7, S(7) + 0.1];
export const stageAt = (t: number) => win(t, STAGE_WINDOW[0], STAGE_WINDOW[1], 0.6);
/** Khoảng thời gian cảnh phóng to: dùng cho dòng "hình minh hoạ" */
export const onStage = (t: number) => t >= S(5) + 0.4 && t <= E(6) + 0.2;

/* ---------- dòng hạt: máu vào, máu đã lọc, nước tiểu ---------- */
export type Flow = {id: 'artery' | 'vein' | 'urine'; a: number; b: number; cycle: number; n: number};
export const FLOWS: Flow[] = [
  {id: 'artery', a: T.flow - 0.2, b: T.branch + 0.5, cycle: 2.6, n: 6},
  {id: 'artery', a: T.pArtery - 0.3, b: T.pArtery + 2.0, cycle: 2.2, n: 5},
  {id: 'vein', a: T.filtered - 0.2, b: T.back + 1.3, cycle: 2.6, n: 6},
  {id: 'vein', a: T.pVein - 0.3, b: T.pVein + 2.0, cycle: 2.2, n: 5},
  {id: 'urine', a: T.carry - 0.8, b: T.bladder + 0.4, cycle: 3.6, n: 5},
  {id: 'urine', a: T.pUrine - 0.3, b: T.pBladder + 1.0, cycle: 2.8, n: 5},
];
export const flowK = (t: number, f: Flow) => sm(t, f.a, 0.3) * (1 - sm(t, f.b, 0.4));

/** Các hạt trong nephron: tiến độ theo từng giai đoạn của lời đọc */
export const bloodRun = (t: number) => win(t, T.bloodFlows - 0.2, T.giveBack + 6.0, 0.3);
export const waterOut = (t: number) => win(t, T.waterOut - 0.5, T.giveBack + 1.8, 0.3);
export const waterBack = (t: number) => win(t, T.giveBack - 0.2, T.mineral + 0.6, 0.3);
export const mineralBack = (t: number) => win(t, T.mineral - 0.2, T.rest + 0.1, 0.3);
export const wasteRun = (t: number) => win(t, T.waterOut - 0.5, E(6) + 0.3, 0.3);
export const _used = [E, clamp01];
