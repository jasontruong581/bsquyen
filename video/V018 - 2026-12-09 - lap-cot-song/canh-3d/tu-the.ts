/* Tư thế của chồng xương: 24 đốt + 23 đĩa đệm + xương cùng, mỗi mảnh là một phần tử có tâm (pivot) lấy từ du-lieu.ts.
   - kappa: 0 = nắn thẳng đứng, 1 = đường cong tự nhiên của mô hình (nội suy vị trí và góc nghiêng từng mảnh quanh tâm của nó);
   - close: 0..1 = ép sát các đốt (bỏ khoảng của đĩa đệm) để cảnh "xương cọ xương" và cảnh đĩa đệm chèn vào;
   - bend: cúi/gù về phía trước (rad, cộng dồn từ dưới lên, trên thân đứng yên ở xương cùng);
   - twist: xoay quanh trục dọc (rad, cộng dồn từ dưới lên). */
import * as THREE from 'three';
import {DISC, SACRUM_C, VERT, type Region} from './du-lieu';

export type Elem = {key: string; kind: 'v' | 'd' | 's'; id: string; region: Region | 'S'; node: string | null; cloneOf?: string; nat: THREE.Vector3; h: number; order: number};

/** Bề dày đĩa đệm (cm) từ trên xuống: mỏng ở cổ, dày dần xuống thắt lưng (đo từ hộp bao của đĩa trong mô hình, làm trơn) */
export const DISC_H = [0.9, 0.9, 1.0, 1.1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.4, 1.2, 1.3, 1.4, 1.5, 1.5, 1.5, 1.7, 1.7, 1.7, 1.7, 1.9, 2.4, 2.9];

const nat = (c: [number, number, number]) => new THREE.Vector3(c[0], c[1], c[2]);

/** Thứ tự từ trên xuống: C1, C2, đĩa C2-C3, C3, ..., L5, đĩa L5-S1, xương cùng */
export const ELEMS: Elem[] = (() => {
  const out: Elem[] = [];
  const push = (e: Omit<Elem, 'order'>) => out.push({...e, order: out.length});
  VERT.forEach((v, i) => {
    push({key: v.id, kind: 'v', id: v.id, region: v.region, node: v.node, nat: nat(v.c), h: 0});
    // đĩa C2-C3 nằm sau C2, ..., đĩa L5-S1 nằm sau L5
    if (i >= 1) {
      const d = DISC[i - 1];
      push({key: d.id, kind: 'd', id: d.id, region: v.region, node: d.node, cloneOf: d.node === null ? 'disc_intervertebral_disk_of_eleventh_thoracic_vertebra' : undefined, nat: nat(d.c), h: DISC_H[i - 1]});
    }
  });
  push({key: 'S', kind: 's', id: 'S', region: 'S', node: 'sacrum', nat: nat([0.06, SACRUM_C[1], SACRUM_C[2]]), h: 0});
  return out;
})();

export const ELEM_BY_KEY = new Map(ELEMS.map((e) => [e.key, e]));
/** Các đĩa đệm theo thứ tự từ trên xuống */
export const DISC_ELEMS = ELEMS.filter((e) => e.kind === 'd');
export const VERT_ELEMS = ELEMS.filter((e) => e.kind === 'v');

/* ---------- các đại lượng cố định theo chuỗi ---------- */
const Z_LINE = 0.4;
const ANCHOR = ELEMS.findIndex((e) => e.key === 'T12');
const N = ELEMS.length;

const arc: number[] = [];
ELEMS.forEach((e, i) => {
  if (i === 0) arc.push(0);
  else {
    const p = ELEMS[i - 1].nat;
    const extra = 0;
    arc.push(arc[i - 1] + Math.hypot(e.nat.y - p.y, e.nat.z - p.z) + extra);
  }
});

/** Vị trí khi nắn thẳng */
const strY = ELEMS.map((_, i) => ELEMS[ANCHOR].nat.y - (arc[i] - arc[ANCHOR]));

/** Góc quay quanh trục x để đưa hướng chuỗi tại mảnh i (từ trên xuống) về thẳng đứng */
const alpha = ELEMS.map((e0, i) => {
  if (e0.kind === 's') return -0.4; // xương cùng: trục chính nghiêng khoảng 23 độ so với phương dọc
  const a = ELEMS[Math.max(0, i - 1)].nat;
  const b = ELEMS[Math.min(N - 1, i + 1)].nat;
  const dy = b.y - a.y;
  const dz = b.z - a.z;
  const phi = Math.atan2(dz, dy);
  let th = Math.PI - phi;
  while (th > Math.PI) th -= 2 * Math.PI;
  while (th <= -Math.PI) th += 2 * Math.PI;
  return th;
});

/** Tổng bề dày các đĩa nằm phía trên mảnh i */
const discAbove = ELEMS.map((e0, i) => ELEMS.slice(0, i).reduce((s, e) => s + (e.kind === 'd' ? e.h : 0), 0) + (e0.kind === 'd' ? e0.h / 2 : 0));

const DISC_TOTAL = DISC_H.reduce((s, v) => s + v, 0);

/** Trọng số uốn/xoay của từng mảnh (thắt lưng và ngực linh hoạt hơn cổ) */
const wBend: number[] = ELEMS.map((e) => (e.region === 'L' ? 1.4 : e.region === 'T' ? 1 : e.region === 'C' ? 0.5 : 0));
const wSum = wBend.reduce((s, v) => s + v, 0);

export type PoseState = {kappa: number; close?: number; bend?: number; twist?: number};
export type Pose = {pos: THREE.Vector3; rx: number; ry: number};

export const poseAll = ({kappa, close = 0, bend = 0, twist = 0}: PoseState): Pose[] => {
  const base = ELEMS.map((e, i) => {
    const k = 1 - kappa;
    return new THREE.Vector3(e.nat.x, e.nat.y + (strY[i] - e.nat.y) * k + close * (discAbove[i] - DISC_TOTAL / 2), e.nat.z + (Z_LINE - e.nat.z) * k);
  });
  // góc cộng dồn từ dưới lên
  const phi = new Array<number>(N).fill(0);
  const psi = new Array<number>(N).fill(0);
  let accB = 0;
  let accT = 0;
  for (let i = N - 1; i >= 0; i--) {
    accB += (bend * wBend[i]) / wSum;
    accT += (twist * wBend[i]) / wSum;
    phi[i] = accB;
    psi[i] = accT;
  }
  const pos = base.map((p) => p.clone());
  if (Math.abs(bend) > 1e-5) {
    for (let i = N - 2; i >= 0; i--) {
      const d = base[i].clone().sub(base[i + 1]);
      const a = (phi[i] + phi[i + 1]) / 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      pos[i] = pos[i + 1].clone().add(new THREE.Vector3(d.x, d.y * c - d.z * s, d.y * s + d.z * c));
    }
  }
  return ELEMS.map((_, i) => ({pos: pos[i], rx: (1 - kappa) * alpha[i] + phi[i], ry: psi[i]}));
};

const mT = new THREE.Matrix4();
const mR = new THREE.Matrix4();
const mN = new THREE.Matrix4();
const mY = new THREE.Matrix4();
/** Ma trận biến đổi cuối cùng của mảnh e: T(pos) · Ry · Rx · T(-nat) (nhân với ma trận gốc của mô hình ở nơi gọi) */
export const poseMatrix = (e: Elem, p: Pose, out = new THREE.Matrix4()) => {
  mN.makeTranslation(-e.nat.x, -e.nat.y, -e.nat.z);
  mR.makeRotationX(p.rx);
  mY.makeRotationY(p.ry);
  mT.makeTranslation(p.pos.x, p.pos.y, p.pos.z);
  return out.copy(mT).multiply(mY).multiply(mR).multiply(mN);
};

/** Điểm trên chồng xương (toạ độ mô hình) đi theo tư thế: dùng cho nhãn, dây chằng, ống sống... lúc kappa = 1 */
export const spineY = (key: string) => ELEM_BY_KEY.get(key)!.nat.y;
