/* Các đại lượng theo thời gian dùng chung cho cảnh 3D và lớp phủ 2D (hàm thuần của t, giây): bộ phận nào đã được lắp, tiến độ mọc cây phế quản, nhịp thở,
   cảnh phóng to (phế nang, màng phổi, lông chuyển), dòng hạt khí. Toạ độ cm theo hệ trục của file .glb (xem hinh.ts). */
import * as THREE from 'three';
import {S, E, T, sm, win, clamp01} from './moc';

/** Cảnh phóng to đặt ở trước ngực (không bị xương sườn che), máy quay nhìn thẳng từ phía trước */
export const STAGE_P = new THREE.Vector3(-6, 1, 17);

/** Hiện trong mở đầu (cả bộ phổi đã lắp) rồi tháo ra trước Bản 1 */
export const hookAt = (t: number) => 1 - sm(t, T.b1 - 0.55, 0.45);
/** Từ cảnh "Xong rồi!" trở đi mọi thứ đều có mặt */
export const allAt = (t: number) => sm(t, T.done - 0.3, 0.6);
const base = (t: number) => Math.max(hookAt(t), allAt(t));

export const tracheaAt = (t: number) => Math.max(base(t), sm(t, T.trachea - 0.1, 0.6));
export const larynxAt = (t: number) => Math.max(base(t), sm(t, T.larynx - 0.1, 0.6));
export const bronchiAt = (t: number) => Math.max(base(t), sm(t, T.b2 + 0.7, 0.7));
/** Bán kính (cm) tính từ chỗ khí quản chẻ đôi mà cây phế quản đã mọc tới */
export const treeReach = (t: number) => (base(t) > 0.5 ? 99 : 1.5 + 26 * sm(t, T.branch - 0.3, T.bronchiole + 0.2 - (T.branch - 0.3)));
export const treeAt = (t: number) => (base(t) > 0.5 || t >= T.branch - 0.3 ? 1 : 0);
export const twigsAt = (t: number) => Math.max(base(t), sm(t, T.bronchiole - 0.1, 0.8));
export const lungsAt = (t: number) => Math.max(base(t), sm(t, E(4) - 1.2, 0.9));
export const pleuraAt = (t: number) => Math.max(0.22 * allAt(t), sm(t, T.pleura - 0.1, 0.7));
export const diaphragmAt = (t: number) => Math.max(base(t), sm(t, T.dia - 0.1, 0.7));
/** Khung xương ngực mờ làm mốc: hiện khi nhìn cả bộ phổi, mờ đi khi phóng to vào đường thở */
export const cageAt = (t: number) => Math.max(0.55 * base(t), 0.55 * sm(t, T.b4 - 0.2, 0.8)) * (1 - 0.7 * win(t, T.b1 - 0.1, E(4) + 0.5, 0.5));
export const heartAt = (t: number) => 0.7 * Math.max(base(t), sm(t, T.b4 - 0.2, 0.8)) * (1 - win(t, T.b1 - 0.1, E(4) + 0.5, 0.5));

/** Nhịp thở 0..1 (1 = hít vào hết cỡ): cơ hoành hạ, phổi nở. Bản 6 thở một nhịp theo lời đọc; mở đầu và cảnh sau "Xong rồi" thở đều */
export const breath = (t: number) => {
  const bản6 = sm(t, T.pull - 0.2, 1.3) * (1 - sm(t, T.space + 2.2, 1.2));
  const cycle = 0.5 - 0.5 * Math.cos(((t % 5) / 5) * Math.PI * 2);
  const free = Math.max(0.6 * hookAt(t), allAt(t)) * cycle * (1 - win(t, S(12) - 0.4, E(13) + 0.6, 0.5));
  return Math.max(bản6, free);
};
/** Độ lệch cơ hoành (cm, âm = hạ xuống) và tỉ lệ phổi nở theo nhịp thở */
export const diaphragmDrop = (t: number) => -1.7 * breath(t);

/** Nhấp nháy sáng nhẹ khi một bộ phận vừa được lắp */
export const flash = (t: number, t0: number) => (t < t0 || t > t0 + 1.6 ? 0 : Math.sin(((t - t0) / 1.6) * Math.PI) * (0.6 + 0.4 * Math.sin((t - t0) * 9)));

/* ---------- cảnh phóng to ---------- */
/** Phế nang (Bản 4) */
export const ALV_WINDOW: [number, number] = [S(5) - 0.7, E(5) + 0.5];
export const alveoliAt = (t: number) => win(t, ALV_WINDOW[0], ALV_WINDOW[1], 0.6);
/** Màng phổi cắt ngang (Bản 5) */
export const PLEURA_WINDOW: [number, number] = [T.fluid - 0.9, E(6) + 0.5];
export const pleuraStageAt = (t: number) => win(t, PLEURA_WINDOW[0], PLEURA_WINDOW[1], 0.6);
/** Lông chuyển (Bản 7, rồi cảnh khói thuốc và bỏ thuốc) */
export const CILIA_WINDOWS: [number, number][] = [[S(8) + 0.2, E(8) + 0.5], [S(12) - 0.5, E(13) + 0.5]];
export const ciliaStageAt = (t: number) => Math.max(...CILIA_WINDOWS.map(([a, b]) => win(t, a, b, 0.6)));
export const onStage = (t: number) => alveoliAt(t) > 0.5 || pleuraStageAt(t) > 0.5 || ciliaStageAt(t) > 0.5;

/** Hai khoảng thời gian cảnh lông chuyển phải tách nhau; khoảng nghỉ giữa Bản 7 và cảnh khói không bật cảnh */
/** Sức khoẻ lông chuyển 0..1: 1 = khoẻ, về 0 khi khói thuốc làm tê liệt, về 1 dần khi bỏ thuốc */
export const ciliaHealth = (t: number) => {
  const hit = sm(t, T.paralyze - 0.3, 2.0);
  const heal = sm(t, T.regrow - 0.2, 4.0);
  return 1 - hit * (1 - heal);
};
/** Lông chuyển mọc lên lần đầu ở Bản 7 */
export const ciliaGrow = (t: number) => sm(t, T.cilia - 0.1, 0.9);
export const mucusAt = (t: number) => (t < S(12) ? sm(t, T.mucus - 0.1, 0.7) : 1);
export const dustAt = (t: number) => (t < S(12) ? sm(t, T.dust - 0.2, 0.6) : 1);
/** Quãng đường hạt bụi bị quét đi (cm cục bộ): chạy từ lúc "đẩy", chậm dần khi lông chuyển hỏng, chạy lại khi hồi phục */
export const sweepSpeed = (t: number) => 0.9 * ciliaHealth(t) * sm(t, T.push - 0.2, 0.6);
/** Khói thuốc: trôi vào từ lúc "Khói", tan khi bỏ thuốc */
export const smokeAt = (t: number) => sm(t, T.smoke - 0.1, 1.0) * (1 - sm(t, T.quit - 0.1, 3.0));

/* ---------- dòng hạt khí chạy dọc đường thở ---------- */
export type Flow = {id: 'trachea' | 'right' | 'left'; a: number; b: number; cycle: number; n: number};
export const FLOWS: Flow[] = [
  {id: 'trachea', a: T.enter - 0.4, b: T.oneTube + 1.5, cycle: 2.2, n: 5},
  {id: 'trachea', a: T.b2 - 0.3, b: T.lead + 2.8, cycle: 2.2, n: 5},
  {id: 'right', a: T.lead - 0.6, b: T.lead + 2.8, cycle: 2.4, n: 4},
  {id: 'left', a: T.lead - 0.6, b: T.lead + 2.8, cycle: 2.4, n: 4},
  {id: 'trachea', a: T.pTrachea - 0.3, b: E(9) + 0.3, cycle: 2.6, n: 4},
  {id: 'right', a: T.pTrachea - 0.3, b: E(9) + 0.3, cycle: 2.6, n: 3},
  {id: 'left', a: T.pTrachea - 0.3, b: E(9) + 0.3, cycle: 2.6, n: 3},
];
export const flowK = (t: number, f: Flow) => sm(t, f.a, 0.3) * (1 - sm(t, f.b, 0.4));
export const _used = [clamp01];
