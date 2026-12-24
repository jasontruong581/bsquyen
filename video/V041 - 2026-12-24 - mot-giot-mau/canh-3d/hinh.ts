/* Hình dựng một lần của V041 (tất định theo hạt giống): mạch máu dài trong suốt, mô quanh mạch, và các hạt dùng chung.
   Đơn vị thế giới: bán kính một hồng cầu = 1. Mọi thứ là hình MINH HOẠ, kích thước phóng to và ước lệ. */
import * as THREE from 'three';
import {mergeGeometries, mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {nhieu3, nhieuTang, taoNgauNhien, taoOng, taoDongHat, taoHinhHongCau, taoHinhTieuCau, vatLieuTrongSuot} from '../../src/common/giai-phau';

export const once = <T,>(f: () => T) => {
  let v: T | undefined;
  return () => (v ??= f());
};

/* ---------- mạch máu dài ---------- */
const DUONG: [number, number, number][] = [
  [-80, 0, 0],
  [-50, 5, -8],
  [-20, -3, 6],
  [10, 5, -4],
  [40, -4, 7],
  [70, 3, -3],
  [100, 0, 4],
  [130, 4, 0],
  [160, 0, 0],
];
export const BAN_KINH_MACH = 6.6;
export const ONG = once(() =>
  taoOng({
    duong: DUONG,
    banKinh: () => [BAN_KINH_MACH, BAN_KINH_MACH * 0.95],
    canh: 64,
    khoangCach: 1.3,
    huongLen: [0, 1, 0],
    mau: {a: '#B2505C', b: '#D98A86', bienDo: 0.16, tanSo: 0.16, hatGiong: 'vm'},
    nanSong: (_u, _a, p) => 0.1 * nhieu3(p.x * 0.5, p.y * 0.5, p.z * 0.5, 'w1') + 0.05 * nhieu3(p.x * 1.7, p.y * 1.7, p.z * 1.7, 'w2'),
  }),
);
export const L_MACH = () => ONG().chieuDai;

/** Vị trí và khung (n, b, t) trên đường tâm mạch tại độ dài cung `arc` (cuộn vòng) */
export const fr = (arc: number) => {
  const o = ONG();
  const s = (((arc / o.chieuDai) % 1) + 1) % 1;
  const f = o.khung(s);
  return {p: o.tam(s), n: f.n, b: f.b, t: f.t, s};
};

/* ---------- dòng hồng cầu ---------- */
export const DONG_HONG_CAU = once(() => taoDongHat({ong: ONG(), banKinh: 1, tocDo: 8.5, cach: 2.9, lan: 26, rhoMin: 0.06, rhoMax: 0.94, hatGiong: 'hc41', xoay: 0.9, parabol: 0.55}));
export const HINH_HONG_CAU = once(() => taoHinhHongCau(1, 22, 32));
export const HINH_TIEU_CAU = once(() => taoHinhTieuCau(0.35, 'tc41'));
export const HINH_TIEU_CAU_GAI = once(() => taoHinhTieuCau(1, 'tc41g'));

/* ---------- mô quanh mạch: tế bào nền (cầu có nhân) rải hai bên thành mạch ---------- */
export type TeBaoNen = {p: THREE.Vector3; r: number; nhan: THREE.Vector3; rn: number; mau: number};
export const TE_BAO_NEN = once(() => {
  const o = ONG();
  const r = taoNgauNhien('nen41');
  const out: TeBaoNen[] = [];
  for (let i = 0; i < 420; i++) {
    const s = 0.02 + 0.96 * r();
    const f = o.khung(s);
    const a = r() * Math.PI * 2;
    const rr = BAN_KINH_MACH + 4.5 + r() * 26;
    const rad = f.n.clone().multiplyScalar(Math.cos(a)).addScaledVector(f.b, Math.sin(a));
    const p = o.tam(s).addScaledVector(rad, rr);
    const rc = 2.6 + 3.2 * r();
    const nhan = p.clone().addScaledVector(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), rc * 0.25);
    out.push({p, r: rc, nhan, rn: rc * 0.42, mau: Math.floor(r() * 4)});
  }
  return out;
});

/** Cầu nhám có vân (dùng cho tế bào nền, phế nang, tế bào mô) */
export const caoCau = (chiTiet = 4, bienDo = 0.12, tanSo = 1.5, seed: string | number = 'cc') => {
  const g0 = new THREE.IcosahedronGeometry(1, chiTiet);
  g0.deleteAttribute('uv');
  g0.deleteAttribute('normal');
  const g = mergeVertices(g0, 1e-4);
  const pos = g.getAttribute('position') as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    const k = 1 + bienDo * nhieuTang(v.x * tanSo, v.y * tanSo, v.z * tanSo, seed, 2);
    pos.setXYZ(i, v.x * k, v.y * k, v.z * k);
  }
  g.computeVertexNormals();
  return g;
};

/** Hình hạt oxy: hai quả cầu nhỏ dính nhau */
export const HINH_OXY = once(() => {
  const a = new THREE.SphereGeometry(0.09, 12, 10);
  a.translate(-0.075, 0, 0);
  const b = new THREE.SphereGeometry(0.09, 12, 10);
  b.translate(0.075, 0, 0);
  return mergeGeometries([a, b], false);
});

export const MAT_MANG_DO = once(() => vatLieuTrongSuot({mau: '#E2333D', duc: 0.5, vien: 0.97, roughness: 0.4, envMapIntensity: 0.7, emissive: '#3A0508'}));
export const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
