/* Cận cảnh mô gan 3D vẽ bằng mã lệnh (hình minh hoạ, phóng to, không theo tỉ lệ thật), dùng cho Chương 3 "Cơ chế".
   Một tiểu thùy gan lục giác nằm trên mặt phẳng XZ (y lên) và sáu tiểu thùy kề: tĩnh mạch trung tâm ở giữa, các dãy tế bào gan (khối bo tròn,
   có nhân) toả ra như nan hoa, giữa các dãy là mao mạch nhỏ có hồng cầu chảy về trung tâm; ở sáu góc là bộ ba cửa (tĩnh mạch cửa, động mạch gan, ống mật).
   Bốn mức thể hiện bằng cùng tham số TrangThaiGan (gan-3d.tsx):
     mo   giọt mỡ vàng lớn dần trong tế bào (nhiều hơn quanh tĩnh mạch trung tâm), đẩy nhân sang bên
     viem tế bào viêm (khối cầu gồ, tím xanh, không mặt) theo mao mạch kéo đến, quầng ấm đỏ cam, vài tế bào phồng nhạt màu
     xo   sợi xơ (mô sẹo) màu ngà mọc từ các góc cửa, nối góc với góc và góc với trung tâm
   Mọi thứ là hàm thuần của t. Dùng trong <CanhBaChieu>. */
import {useMemo} from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {MayQuay, MoiTruongMem} from '../../src/dai/ba-chieu';
import type {TrangThaiGan} from './gan-3d';

/* ---------- bố cục ---------- */
export const R_TIEU_THUY = 15; // bán kính ngoại tiếp lục giác
const KE = R_TIEU_THUY * Math.sqrt(3); // khoảng cách tâm hai tiểu thùy kề
const SO_DAY = 20; // số dãy tế bào quanh mỗi tĩnh mạch trung tâm
const CAO_TB = 1.05;
const tam6 = Array.from({length: 6}, (_, k) => {
  const a = Math.PI / 6 + (k * Math.PI) / 3;
  return [KE * Math.cos(a), KE * Math.sin(a)] as [number, number];
});
export const TAM_TIEU_THUY: [number, number][] = [[0, 0], ...tam6];
/** Sáu góc của tiểu thùy giữa (bộ ba cửa) */
export const GOC: [number, number][] = Array.from({length: 6}, (_, k) => [R_TIEU_THUY * Math.cos((k * Math.PI) / 3), R_TIEU_THUY * Math.sin((k * Math.PI) / 3)]);

const ngau = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const sm = (u: number) => {
  const x = Math.max(0, Math.min(1, u));
  return x * x * (3 - 2 * x);
};
/** Khoảng cách từ tâm tới cạnh lục giác (góc nhọn ở 0°, 60°…) theo hướng a */
const rBien = (a: number) => {
  const m = (((a % (Math.PI / 3)) + Math.PI / 3) % (Math.PI / 3)) - Math.PI / 6;
  return (R_TIEU_THUY * Math.cos(Math.PI / 6)) / Math.cos(m);
};

type TeBao = {x: number; z: number; a: number; w: number; d: number; r: number; tt: number; lop: number; id: number};
const TE_BAO: TeBao[] = (() => {
  const ds: TeBao[] = [];
  let id = 0;
  TAM_TIEU_THUY.forEach(([cx, cz], lop) => {
    for (let k = 0; k < SO_DAY; k++) {
      const a = (k + 0.5) * ((Math.PI * 2) / SO_DAY) + (lop ? 0.11 * lop : 0);
      const rMax = rBien(a) - 1.1;
      for (let r = 2.5; r < rMax; r += 1.32) {
        const w = Math.min(1.5, r * ((Math.PI * 2) / SO_DAY) * 0.72);
        ds.push({x: cx + r * Math.cos(a), z: cz + r * Math.sin(a), a, w, d: 1.24, r, tt: r / rMax, lop, id: id++});
      }
    }
  });
  return ds;
})();

/** Điểm tụ của tế bào viêm (trong tiểu thùy giữa) */
export const TU_VIEM: [number, number][] =[[6.5, 3.2], [-5.2, 6.4], [-4.0, -7.0], [8.8, -4.6], [0.5, 10.5]];

/** Đường sợi xơ: góc → góc kề (bắc cầu cửa-cửa) và góc → trung tâm (bắc cầu cửa-trung tâm) */
const DUONG_XO: [number, number][][] = (() => {
  const ds: [number, number][][] = [];
  for (let k = 0; k < 6; k++) {
    const [x1, z1] = GOC[k];
    const [x2, z2] = GOC[(k + 1) % 6];
    const mx = (x1 + x2) / 2;
    const mz = (z1 + z2) / 2;
    ds.push([[x1, z1], [mx * 0.93 + 0.6 * ngau(k), mz * 0.93 - 0.5 * ngau(k + 9)], [x2, z2]]);
    if (k % 2 === 0) ds.push([[x1, z1], [x1 * 0.62 + 1.2 * (ngau(k + 3) - 0.5), z1 * 0.62 + 1.4 * (ngau(k + 5) - 0.5)], [x1 * 0.3, z1 * 0.3], [0, 0]]);
  }
  return ds;
})();

/* ---------- vật liệu ---------- */
const phys = (color: string, o: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({color, roughness: 0.45, metalness: 0, clearcoat: 0.3, clearcoatRoughness: 0.4, envMapIntensity: 0.7, ...o});

type BoMo = {
  teBao: THREE.InstancedMesh; nhan: THREE.InstancedMesh; mo: THREE.InstancedMesh; viem: THREE.InstancedMesh; hongCau: THREE.InstancedMesh;
  quang: THREE.InstancedMesh; xo: {mesh: THREE.Mesh; tong: number}[]; nen: THREE.Mesh; tmTam: THREE.InstancedMesh; longTm: THREE.InstancedMesh; cua: THREE.InstancedMesh[];
};

const SO_VIEM = 34;
const SO_HC = 260;

const taoBoMo = (): BoMo => {
  const n = TE_BAO.length;
  const teBao = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 3, 0.22), phys('#d99a86', {roughness: 0.55, clearcoat: 0.15}), n);
  const nhan = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 12), phys('#7a4a8c', {roughness: 0.5}), n);
  const mo = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 24, 18), phys('#f2cf5b', {roughness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.1, transmission: 0, sheen: 0.3}), n);
  const viem = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), phys('#8d7cc9', {roughness: 0.6, flatShading: true}), SO_VIEM);
  const hongCau = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 8), phys('#c8463a', {roughness: 0.35, clearcoat: 0.5}), SO_HC);
  const quang = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({color: '#ff7a45', transparent: true, opacity: 0.4, depthWrite: false}), TU_VIEM.length);
  // sợi xơ: mỗi đường là một bó 5 sợi mảnh lượn sóng, đan vào nhau (không phải ống trơn)
  const vlXo = phys('#efe6d6', {roughness: 0.55, clearcoat: 0.2, sheen: 0.6, sheenColor: new THREE.Color('#ffffff')});
  const xo = DUONG_XO.flatMap((pts, i) => {
    const goc = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)));
    return [0, 1, 2, 3, 4].map((s) => {
      const N = 90;
      const v: THREE.Vector3[] = [];
      for (let j = 0; j <= N; j++) {
        const u = j / N;
        const p = goc.getPointAt(u);
        const tg = goc.getTangentAt(u);
        const lech = (s - 2) * 0.22 + 0.28 * Math.sin(u * 23 + s * 1.9 + i) + 0.12 * Math.sin(u * 57 + s * 3.1);
        v.push(new THREE.Vector3(p.x - tg.z * lech, CAO_TB + 0.12 + 0.16 * (0.5 + 0.5 * Math.sin(u * 31 + s * 2.3 + i)), p.z + tg.x * lech));
      }
      const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(v), 160, 0.075 + 0.02 * (s % 2), 6, false);
      const mesh = new THREE.Mesh(g, vlXo);
      mesh.frustumCulled = false;
      return {mesh, tong: g.index ? g.index.count : 0};
    });
  });
  // nền mô: tấm hồng nhạt dưới các tế bào (mao mạch lộ ra giữa các dãy)
  const nen = new THREE.Mesh(new THREE.CircleGeometry(60, 64).rotateX(-Math.PI / 2), phys('#c46f70', {roughness: 0.7, clearcoat: 0}));
  const tmTam = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.9, 1.9, 1.3, 40, 1, true), phys('#a8443f', {side: THREE.DoubleSide}), TAM_TIEU_THUY.length);
  const longTm = new THREE.InstancedMesh(new THREE.CircleGeometry(1.85, 40).rotateX(-Math.PI / 2), phys('#5a1d1f', {roughness: 0.8}), TAM_TIEU_THUY.length);
  // bộ ba cửa ở mỗi góc (của mọi tiểu thùy): tĩnh mạch cửa, động mạch gan, ống mật
  const gocTatCa: [number, number][] = [];
  TAM_TIEU_THUY.forEach(([cx, cz]) => GOC.forEach(([gx, gz]) => {
    const p: [number, number] = [cx + gx, cz + gz];
    if (!gocTatCa.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 1)) gocTatCa.push(p);
  }));
  const boBa: [string, number, [number, number]][] = [
    ['#6f6fc9', 1.05, [0, 0]],
    ['#d9483c', 0.5, [1.35, 0.6]],
    ['#5fa86a', 0.45, [0.6, -1.3]],
  ];
  const cua = boBa.map(([mau, r, [dx, dz]]) => {
    const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(r, r, 1.5, 24), phys(mau, {clearcoat: 0.6}), gocTatCa.length);
    const m4 = new THREE.Matrix4();
    gocTatCa.forEach(([x, z], i) => {
      m4.makeTranslation(x + (dx as number), 0.75, z + (dz as number));
      im.setMatrixAt(i, m4);
    });
    return im;
  });
  const m4 = new THREE.Matrix4();
  TAM_TIEU_THUY.forEach(([x, z], i) => {
    m4.makeTranslation(x, 0.65, z);
    tmTam.setMatrixAt(i, m4);
    m4.makeTranslation(x, 1.25, z);
    longTm.setMatrixAt(i, m4);
  });
  for (const x of [teBao, nhan, mo, viem, hongCau, quang, tmTam, longTm, ...cua]) x.frustumCulled = false;
  return {teBao, nhan, mo, viem, hongCau, quang, xo, nen, tmTam, longTm, cua};
};

/* ---------- cập nhật theo t ---------- */
const M = new THREE.Matrix4();
const Q = new THREE.Quaternion();
const P = new THREE.Vector3();
const S = new THREE.Vector3();
const C = new THREE.Color();
const Y = new THREE.Vector3(0, 1, 0);
const MAU_TB = new THREE.Color('#d99a86');
const MAU_TB_PHONG = new THREE.Color('#f0cdb8');
const MAU_TB_VIEM = new THREE.Color('#e27b5f');

/** Độ mỡ của một tế bào (0..1) theo mức mỡ chung: nhiều hơn quanh tĩnh mạch trung tâm, lệch nhau theo tế bào */
const moTeBao = (tb: TeBao, mo: number) => {
  const nguong = 0.12 + 0.75 * ngau(tb.id * 1.7) * (0.35 + 0.8 * tb.tt);
  return sm((mo - nguong) / 0.35);
};
const gan = (tb: TeBao, x: number, z: number) => Math.hypot(tb.x - x, tb.z - z);

const capNhat = (b: BoMo, t: number, tt: TrangThaiGan) => {
  // tế bào gan, nhân, giọt mỡ
  TE_BAO.forEach((tb, i) => {
    const m = moTeBao(tb, tt.mo);
    // viêm: tế bào gần điểm tụ ấm màu, vài tế bào phồng nhạt
    let v = 0;
    if (tb.lop === 0) for (const [x, z] of TU_VIEM) v = Math.max(v, 1 - sm((gan(tb, x, z) - 1.2) / 3.2));
    v *= tt.viem;
    const phong = v * (ngau(tb.id * 3.3) > 0.55 ? 1 : 0.25);
    const s = 1 + 0.16 * m + 0.2 * phong;
    Q.setFromAxisAngle(Y, -tb.a);
    P.set(tb.x, (CAO_TB * s) / 2, tb.z);
    S.set(tb.d * s, CAO_TB * s, tb.w * s);
    M.compose(P, Q, S);
    b.teBao.setMatrixAt(i, M);
    C.copy(MAU_TB).lerp(MAU_TB_PHONG, Math.max(0.35 * m, phong * 0.8)).lerp(MAU_TB_VIEM, v * 0.45);
    b.teBao.setColorAt(i, C);
    // nhân: lệch sang bên khi giọt mỡ lớn
    const lech = 0.36 * m;
    const ca = Math.cos(tb.a + Math.PI / 2);
    const sa = Math.sin(tb.a + Math.PI / 2);
    P.set(tb.x + ca * lech * tb.w, CAO_TB * s - 0.02, tb.z + sa * lech * tb.w);
    const rn = 0.24 * (1 - 0.35 * m);
    S.set(rn, rn * 0.75, rn);
    M.compose(P, Q.identity(), S);
    b.nhan.setMatrixAt(i, M);
    // giọt mỡ: to (đa số) hoặc li ti, nổi lên mặt tế bào
    const to = ngau(tb.id * 5.1) > 0.3;
    const rm = (to ? 0.44 : 0.24) * Math.min(tb.w, tb.d) * m * s;
    P.set(tb.x - ca * 0.12 * tb.w * m, CAO_TB * s - rm * 0.45, tb.z - sa * 0.12 * tb.w * m);
    S.set(rm, rm, rm);
    M.compose(P, Q.identity(), S);
    b.mo.setMatrixAt(i, M);
  });
  b.teBao.instanceMatrix.needsUpdate = true;
  if (b.teBao.instanceColor) b.teBao.instanceColor.needsUpdate = true;
  b.nhan.instanceMatrix.needsUpdate = true;
  b.mo.instanceMatrix.needsUpdate = true;

  // tế bào viêm: theo mao mạch từ góc cửa kéo về điểm tụ, lắc nhẹ
  for (let i = 0; i < SO_VIEM; i++) {
    const [gx, gz] = GOC[i % 6];
    const [tx, tz] = TU_VIEM[i % TU_VIEM.length];
    const tre = 0.5 * ngau(i * 2.7);
    const u = sm((tt.viem * 1.5 - tre) / 1);
    const goc = ngau(i * 9.1) * Math.PI * 2;
    const ban = 0.6 + 1.5 * ngau(i * 4.4);
    const x = gx + (tx + ban * Math.cos(goc) - gx) * u + 0.15 * Math.sin(t * 1.7 + i);
    const z = gz + (tz + ban * Math.sin(goc) - gz) * u + 0.15 * Math.cos(t * 1.3 + i * 2);
    const r = 0.42 * sm(tt.viem * 3 - tre * 2);
    P.set(x, CAO_TB + 0.35 + 0.1 * Math.sin(t * 2 + i), z);
    Q.setFromAxisAngle(Y, t * 0.6 + i);
    S.set(r, r * 0.92, r);
    M.compose(P, Q, S);
    b.viem.setMatrixAt(i, M);
  }
  b.viem.instanceMatrix.needsUpdate = true;
  TU_VIEM.forEach(([x, z], i) => {
    const r = 3.8 * tt.viem * (0.92 + 0.08 * Math.sin(t * 2.4 + i));
    P.set(x, CAO_TB + 0.05, z);
    Q.setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
    S.set(r, r, r);
    M.compose(P, Q, S);
    b.quang.setMatrixAt(i, M);
  });
  b.quang.instanceMatrix.needsUpdate = true;
  (b.quang.material as THREE.MeshBasicMaterial).opacity = 0.32 * tt.viem * (0.85 + 0.15 * Math.sin(t * 2.4));
  b.quang.visible = tt.viem > 0.01;
  b.viem.visible = tt.viem > 0.01;

  // hồng cầu: chảy trong khe giữa các dãy, từ rìa về tĩnh mạch trung tâm (chậm lại khi xơ)
  const toc = 1.6 * (1 - 0.6 * tt.xo);
  for (let i = 0; i < SO_HC; i++) {
    const lop = i % TAM_TIEU_THUY.length;
    const [cx, cz] = TAM_TIEU_THUY[lop];
    const k = Math.floor(ngau(i * 1.3) * SO_DAY);
    const a = k * ((Math.PI * 2) / SO_DAY) + (lop ? 0.11 * lop : 0);
    const rMax = rBien(a) - 0.6;
    const pha = ngau(i * 7.7);
    const r = rMax - (((t * toc) / rMax + pha) % 1) * (rMax - 2.2);
    P.set(cx + r * Math.cos(a), 0.32, cz + r * Math.sin(a));
    Q.setFromAxisAngle(Y, -a);
    S.set(0.34, 0.12, 0.34);
    M.compose(P, Q, S);
    b.hongCau.setMatrixAt(i, M);
  }
  b.hongCau.instanceMatrix.needsUpdate = true;

  // sợi xơ: mọc dần theo đường, mỗi đường trễ khác nhau; dày thêm khi xơ gan
  b.xo.forEach((x, i) => {
    const tre = 0.45 * ngau(i * 3.9);
    const p = sm((tt.xo * 1.45 - tre) / 1);
    x.mesh.geometry.setDrawRange(0, Math.floor((x.tong * p) / 6) * 6);
    x.mesh.visible = p > 0.01;
    const s = 1 + 0.6 * tt.xoGan;
    x.mesh.scale.set(1, s, 1);
  });
};

/** Máy quay của cận cảnh mô: khoảng cách d, góc ngang a (rad), độ cao theo góc nghiêng b (rad), nhìn vào (nx, nz) trên mặt mô */
export type MayMo = {d: number; a: number; b: number; nx?: number; nz?: number; fov?: number};
export const viTriMayMo = (c: MayMo): {mat: [number, number, number]; nhin: [number, number, number]} => {
  const nhin: [number, number, number] = [c.nx ?? 0, 0.6, c.nz ?? 0];
  return {
    mat: [nhin[0] + c.d * Math.cos(c.b) * Math.sin(c.a), nhin[1] + c.d * Math.sin(c.b), nhin[2] + c.d * Math.cos(c.b) * Math.cos(c.a)],
    nhin,
  };
};

const camChieu = new THREE.PerspectiveCamera(30, 1920 / 1080, 0.1, 2000);
/** Chiếu một điểm (x, y, z) của mô ra toạ độ màn hình 1920x1080 (để đặt nhãn 2D) */
export const chieuMo = (c: MayMo, p: [number, number, number]): [number, number] => {
  const {mat, nhin} = viTriMayMo(c);
  camChieu.fov = c.fov ?? 30;
  camChieu.position.set(...mat);
  camChieu.lookAt(...nhin);
  camChieu.updateProjectionMatrix();
  camChieu.updateMatrixWorld();
  const v = new THREE.Vector3(...p).project(camChieu);
  return [(v.x * 0.5 + 0.5) * 1920, (-v.y * 0.5 + 0.5) * 1080];
};

/** Cận cảnh mô gan 3D (đặt trong <CanhBaChieu>) */
export const MoGan3D = ({t, tt, cam}: {t: number; tt: TrangThaiGan; cam: MayMo}) => {
  const b = useMemo(() => taoBoMo(), []);
  capNhat(b, t, tt);
  const {mat, nhin} = viTriMayMo(cam);
  return (
    <>
      <MoiTruongMem doSang={0.5} />
      <MayQuay mat={mat} nhin={nhin} fov={cam.fov ?? 30} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[-20, 40, 25]} intensity={1.7} color="#fff3e2" />
      <directionalLight position={[30, 15, -10]} intensity={0.6} color="#a9c8ff" />
      <fog attach="fog" args={['#f7e3d3', 40, 95]} />
      <primitive object={b.nen} />
      <primitive object={b.teBao} />
      <primitive object={b.nhan} />
      <primitive object={b.mo} />
      <primitive object={b.hongCau} />
      <primitive object={b.tmTam} />
      <primitive object={b.longTm} />
      {b.cua.map((x, i) => (
        <primitive key={i} object={x} />
      ))}
      <primitive object={b.quang} />
      <primitive object={b.viem} />
      {b.xo.map((x, i) => (
        <primitive key={`x${i}`} object={x.mesh} />
      ))}
    </>
  );
};
