/* Trạng thái các nhân vật và hiệu ứng của V034 theo thời gian t: hàm thuần, khung nào cũng tính độc lập.
   HP "chính" là con vi khuẩn được kể: lúc mở đầu nằm giữa axit trên lớp nhầy; từ s5 theo nước bọt xuống thực quản,
   rơi qua khoang, dùng hai bí kíp rồi khoan vào lớp nhầy, bám vào tế bào lót; s12 bị thuốc diệt; s15 một con HP khác hiện lại ở đúng chỗ mở đầu. */
import * as THREE from 'three';
import {S, E, T, clamp01, sm, smooth, win} from './moc';

/** Lớp tế bào lót ở y = 0, mặt trên lớp nhầy */
export const MUCUS_TOP = 5;
/** Vị trí HP ở khung mở đầu (và khung cuối) */
export const HOOK_HP = new THREE.Vector3(0, 7.6, 0);
/** Mặt bàn ăn, tâm chén nước chấm ở (0, TABLE_Y, 0) */
export const TABLE_Y = 296;
export const SAUCE_Y = 299.6;

const lerpV = (a: THREE.Vector3, b: THREE.Vector3, p: number) => a.clone().lerp(b, p);
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export type Hero = {
  show: boolean;
  pos: THREE.Vector3;
  /** Hướng trục dài (đầu đi trước) */
  dir: THREE.Vector3;
  /** Góc xoay quanh trục dài (xoắn như mũi khoan) */
  spin: number;
  scale: number;
  /** Đám mây trung hoà axit quanh mình, 0..1 */
  cloud: number;
  /** Lớp nước bọt bọc quanh khi trôi xuống thực quản */
  saliva: number;
  /** Tan dần khi bị thuốc diệt: 0 nguyên vẹn, 1 tan hết */
  dying: number;
};

const DIR_HOOK = V(-0.55, -0.45, 0.35).normalize();
const DIR_DOWN = V(0.15, -1, 0.1).normalize();
const DIR_FLAT = V(1, -0.25, 0.35).normalize();

export const heroAt = (t: number): Hero => {
  const base = {dir: DIR_HOOK.clone(), spin: t * 2.2, scale: 1, cloud: 0, saliva: 0, dying: 0};
  // s1-s2 mở đầu: lơ lửng giữa axit, nhấp nhô nhẹ
  if (t < S(3) + 0.3) {
    const bob = V(Math.sin(t * 1.3) * 0.25, Math.sin(t * 1.7) * 0.3, Math.cos(t * 1.1) * 0.2);
    return {...base, show: true, pos: HOOK_HP.clone().add(bob), cloud: 0.35 + 0.25 * win(t, T.axit, E(2) + 0.3, 0.3)};
  }
  // s3-s4: đang nằm trong chén nước chấm (vẽ thành chấm nhỏ ở mâm cơm), con chính ẩn
  if (t < T.nuocBot) return {...base, show: false, pos: HOOK_HP.clone()};
  // s5: theo giọt nước bọt trôi xuống thực quản, ngay trước camera
  if (t < E(5)) {
    const p = smooth(clamp01((t - T.nuocBot) / (E(5) - 0.15 - T.nuocBot)));
    const y = 299 - p * (299 - 200);
    return {...base, show: true, pos: V(0.6 * Math.sin(t * 3), y - 1.5, 0.6 * Math.cos(t * 2.4)), dir: DIR_FLAT.clone(), saliva: 1 - sm(t, E(5) - 0.4, 0.6), scale: 0.55};
  }
  // s6: rơi qua khoang dạ dày tới gần lớp nhầy
  if (t < T.trungHoa - 0.3) {
    const p = smooth(clamp01((t - E(5)) / (T.biKip + 0.3 - E(5))));
    const pos = lerpV(V(0, 190, 0), V(0, 11, 0), p);
    pos.x += Math.sin(t * 1.4) * 0.8 * (1 - p);
    return {...base, show: true, pos, dir: lerpV(DIR_FLAT, DIR_HOOK, p).normalize(), scale: 0.55 + 0.45 * p};
  }
  // s7 bí kíp 1: mây trung hoà axit; bí kíp 2: xoay như mũi khoan, chui xuống lớp nhầy
  if (t < T.bam) {
    const cloud = sm(t, T.trungHoa - 0.2, 0.6);
    const drill = sm(t, T.khoan - 0.3, T.bam - T.khoan + 0.3);
    const spinBoost = sm(t, T.hai, 0.5) * (t - T.hai) * 9;
    const pos = lerpV(V(0, 10.4, 0), V(0.3, 1.9, 0.2), drill);
    pos.y += Math.sin(t * 1.6) * 0.2 * (1 - drill);
    return {...base, show: true, pos, dir: lerpV(DIR_HOOK, DIR_DOWN, drill).normalize(), spin: t * 2.2 + spinBoost, cloud};
  }
  // s8-s12: bám vào tế bào lót; s12 thuốc tới thì tan dần
  const dying = sm(t, T.dieuTri + 0.9, 1.6);
  const attach = V(0.3, 1.9, 0.2);
  attach.y += Math.sin(t * 0.9) * 0.06;
  if (t < T.coThe - 0.2) {
    return {...base, show: dying < 0.999, pos: attach, dir: DIR_DOWN.clone().add(V(0.25, 0, 0.1)).normalize(), spin: t * 1.2, cloud: (0.6 - 0.35 * sm(t, T.bam, 1)) * (1 - dying), dying};
  }
  // s15 "Có thể là bạn": một con HP hiện lại đúng chỗ mở đầu, khớp vòng lặp
  const bob = V(Math.sin(t * 1.3) * 0.25, Math.sin(t * 1.7) * 0.3, Math.cos(t * 1.1) * 0.2);
  const appear = sm(t, T.coThe - 0.2, 0.7);
  return {...base, show: true, pos: HOOK_HP.clone().add(bob), scale: 0.4 + 0.6 * appear, cloud: 0.35 * appear};
};

/** Đàn HP con quanh chỗ bám: 0 → 1 khi "ở lì nhiều năm", tan cùng con chính khi điều trị */
export const colonyAt = (t: number) => sm(t, T.nhieuNam - 0.2, 1.8) * (1 - sm(t, T.dieuTri + 0.7, 1.6));
/** HP rải khắp mặt niêm mạc (s15 "hơn nửa thế giới") */
export const worldHpAt = (t: number) => sm(t, T.theGioi - 0.6, 1.2) * (1 - sm(t, T.coThe + 0.8, 1.0));
/** Mức viêm của niêm mạc quanh chỗ HP bám (0..1), và bán kính vùng viêm */
export const inflamAt = (t: number) => {
  const k = sm(t, T.bam + 0.6, 2.4) * 0.35 + sm(t, T.viem - 0.2, 1.2) * 0.65;
  return k * (1 - 0.85 * sm(t, T.giam - 0.3, 2.2));
};
export const inflamRadiusAt = (t: number) => 2.5 + 9 * sm(t, T.viem - 0.4, 2.2) + 3 * sm(t, S(10), 6);
/** Vi khuẩn khác rơi vào axit rồi tan (s6) */
export const othersAt = (t: number) => ({show: t > E(5) - 0.2 && t < T.biKip + 0.6, melt: sm(t, S(6) + 0.6, 2.4)});
/** Thuốc rơi xuống (s12) */
export const pillsAt = (t: number) => ({show: t > T.dieuTri - 0.3 && t < T.kiemTra + 1.6, fall: sm(t, T.dieuTri - 0.3, 1.5), melt: sm(t, T.dieuTri + 1.3, 1.2)});
/** Bọt khí CO2 bốc lên từ HP (cơ chế test hơi thở) */
export const co2At = (t: number) => win(t, T.thoi - 0.3, T.dieuTri + 1.2, 0.4);
/** Đũa gắp: tiến độ chu kỳ chấm của đôi đũa i */
export const chopAt = (t: number, i: number) => {
  const on = sm(t, T.mam + 0.2, 0.6);
  const phase = (t - T.mam) * 1.25 + i * 0.37;
  const dip = Math.pow(Math.max(0, Math.sin(phase * Math.PI)), 3);
  return {on, dip: dip * on};
};
