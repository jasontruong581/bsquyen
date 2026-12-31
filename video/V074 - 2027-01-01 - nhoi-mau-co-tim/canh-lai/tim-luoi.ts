/* Lát cắt quả tim bốn buồng dựng từ hàm khoảng cách (nửa trước cắt bỏ ở z=0): thành tim dày, buồng lõm có chiều sâu, thất trái
   dày hơn thất phải, tiểu nhĩ trái là túi ở góc trên bên phải màn hình. Toạ độ: x phải màn hình = bên trái người bệnh. Hình minh hoạ. */
import * as THREE from 'three';
import {nhieu3} from '../../src/common/giai-phau';

type V = [number, number, number];
/** elip xoay quanh Z */
const elip = (x: number, y: number, z: number, c: V, r: V, q = 0) => {
  const cs = Math.cos(q);
  const sn = Math.sin(q);
  const px = (x - c[0]) * cs + (y - c[1]) * sn;
  const py = -(x - c[0]) * sn + (y - c[1]) * cs;
  const pz = z - c[2];
  const k0 = Math.hypot(px / r[0], py / r[1], pz / r[2]);
  const k1 = Math.hypot(px / (r[0] * r[0]), py / (r[1] * r[1]), pz / (r[2] * r[2]));
  return k1 === 0 ? -Math.min(...r) : (k0 * (k0 - 1)) / k1;
};
const nang = (x: number, y: number, z: number, a: V, b: V, r: number) => {
  const bx = b[0] - a[0];
  const by = b[1] - a[1];
  const bz = b[2] - a[2];
  const h = Math.max(0, Math.min(1, ((x - a[0]) * bx + (y - a[1]) * by + (z - a[2]) * bz) / (bx * bx + by * by + bz * bz)));
  return Math.hypot(x - a[0] - bx * h, y - a[1] - by * h, z - a[2] - bz * h) - r;
};
const hop = (a: number, b: number, k: number) => {
  const h = Math.max(0, Math.min(1, 0.5 + (0.5 * (b - a)) / k));
  return b + (a - b) * h - k * h * (1 - h);
};

export const NHI_PHAI = {x: -1.5, y: 1.2};
export const NHI_TRAI = {x: 1.15, y: 1.3};
export const THAT_PHAI = {x: -1.05, y: -0.95};
export const THAT_TRAI = {x: 1.05, y: -1.0};
export const TUI = {x: 2.42, y: 1.62};

const ngoai = (x: number, y: number, z: number) => {
  let d = elip(x, y, z, [-1.55, 1.15, -0.15], [1.45, 1.3, 1.35]);
  d = hop(d, elip(x, y, z, [1.1, 1.3, -0.25], [1.35, 1.1, 1.25]), 0.35);
  d = hop(d, nang(x, y, z, [1.7, 1.45, -0.05], [2.55, 1.68, 0], 0.55), 0.25);
  d = hop(d, elip(x, y, z, [-0.95, -0.85, -0.1], [1.65, 1.95, 1.4], 0.5), 0.5);
  d = hop(d, elip(x, y, z, [1.0, -0.9, -0.15], [1.7, 2.25, 1.55], -0.42), 0.5);
  d = hop(d, nang(x, y, z, [0.2, -2.2, -0.2], [1.15, -3.15, -0.2], 0.5), 0.6);
  return d;
};
/** khoảng cách tới từng nhóm buồng: [bên phải người bệnh, bên trái người bệnh] */
const buong = (x: number, y: number, z: number): [number, number] => {
  let p = elip(x, y, z, [NHI_PHAI.x, NHI_PHAI.y, 0], [0.98, 0.86, 0.95]);
  p = Math.min(p, elip(x, y, z, [THAT_PHAI.x, THAT_PHAI.y, 0], [0.86, 1.2, 0.95], 0.45));
  p = Math.min(p, nang(x, y, z, [-1.4, 0.9, 0], [-1.15, -0.4, 0], 0.4));
  let t = elip(x, y, z, [NHI_TRAI.x, NHI_TRAI.y, 0], [0.9, 0.74, 0.9]);
  t = hop(t, nang(x, y, z, [1.75, 1.45, 0], [2.5, 1.66, 0], 0.27), 0.15);
  t = Math.min(t, elip(x, y, z, [THAT_TRAI.x, THAT_TRAI.y, 0], [0.7, 1.38, 0.82], -0.42));
  t = Math.min(t, nang(x, y, z, [1.12, 1.0, 0], [0.98, -0.3, 0], 0.4));
  return [p, t];
};
const sdf = (x: number, y: number, z: number) => {
  const [p, t] = buong(x, y, z);
  return Math.max(ngoai(x, y, z), z, -Math.min(p, t));
};

/** surface nets trên lưới đều */
const luoi = (min: V, max: V, o: number, ham: (x: number, y: number, z: number) => number = sdf) => {
  const n = [0, 1, 2].map((i) => Math.ceil((max[i] - min[i]) / o) + 1);
  const [nx, ny, nz] = n;
  const f = new Float32Array(nx * ny * nz);
  for (let k = 0; k < nz; k++)
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) f[i + nx * (j + ny * k)] = ham(min[0] + i * o, min[1] + j * o, min[2] + k * o);
  const id = new Int32Array(nx * ny * nz).fill(-1);
  const pos: number[] = [];
  const buoc = [1, nx, nx * ny];
  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        const goc = i + nx * (j + ny * k);
        let sx = 0;
        let sy = 0;
        let sz = 0;
        let dem = 0;
        for (let c = 0; c < 8; c++)
          for (let a = 0; a < 3; a++) {
            if (c & (1 << a)) continue;
            const p = goc + (c & 1 ? buoc[0] : 0) + (c & 2 ? buoc[1] : 0) + (c & 4 ? buoc[2] : 0);
            const u = f[p];
            const v = f[p + buoc[a]];
            if (u < 0 === v < 0) continue;
            const s = u / (u - v);
            sx += (c & 1) + (a === 0 ? s : 0);
            sy += ((c >> 1) & 1) + (a === 1 ? s : 0);
            sz += ((c >> 2) & 1) + (a === 2 ? s : 0);
            dem++;
          }
        if (!dem) continue;
        id[goc] = pos.length / 3;
        pos.push(min[0] + (i + sx / dem) * o, min[1] + (j + sy / dem) * o, min[2] + (k + sz / dem) * o);
      }
  const tam: number[] = [];
  for (let k = 1; k < nz - 1; k++)
    for (let j = 1; j < ny - 1; j++)
      for (let i = 1; i < nx - 1; i++) {
        const goc = i + nx * (j + ny * k);
        for (let a = 0; a < 3; a++) {
          const trong = f[goc] < 0;
          if (trong === f[goc + buoc[a]] < 0) continue;
          const u = buoc[(a + 1) % 3];
          const v = buoc[(a + 2) % 3];
          const q = [id[goc - u - v], id[goc - v], id[goc], id[goc - u]];
          if (q.includes(-1)) continue;
          if (!trong) q.reverse();
          tam.push(q[0], q[1], q[2], q[0], q[2], q[3]);
        }
      }
  return {pos: new Float32Array(pos), tam};
};

const smooth = (a: number, b: number, v: number) => {
  const k = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

export type LuoiTim = {geo: THREE.BufferGeometry; goc: Float32Array; nhiP: Float32Array; nhiT: Float32Array; thatP: Float32Array; thatT: Float32Array};

export const taoLuoiTim = (): LuoiTim => {
  const {pos, tam} = luoi([-3.4, -4.0, -1.95], [3.4, 2.9, 0.14], 0.055);
  const n = pos.length / 3;
  const col = new Float32Array(n * 3);
  const c = new THREE.Color();
  const mau = (s: string) => new THREE.Color(s);
  const catCo = mau('#c4515a');
  const catCo2 = mau('#a53a48');
  const vien = mau('#eaa79f');
  const mo = mau('#e2b06a');
  const trongPhai = mau('#7c2f55');
  const trongTrai = mau('#9a2430');
  const day = mau('#4c0d18');
  const vo = mau('#a8333f');
  const nhiP = new Float32Array(n);
  const nhiT = new Float32Array(n);
  const thatP = new Float32Array(n);
  const thatT = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = pos[i * 3];
    const y = pos[i * 3 + 1];
    const z = pos[i * 3 + 2];
    const [p, t] = buong(x, y, z);
    const b = Math.min(p, t);
    // vân thớ cơ chạy xiên
    const van = nhieu3(x * 2.2 + y * 1.1, y * 6.5 - x * 3, z * 3);
    if (b < 0.045 && z < -0.02) {
      c.copy(p < t ? trongPhai : trongTrai).lerp(day, smooth(0.15, 0.85, -z));
      c.multiplyScalar(1 + 0.22 * nhieu3(x * 5, y * 5, z * 5));
    } else if (z > -0.05) {
      c.copy(catCo).lerp(catCo2, smooth(-0.3, 0.5, van));
      c.lerp(vien, 1 - smooth(0.04, 0.14, b));
      c.lerp(mo, (1 - smooth(0.03, 0.11, -ngoai(x, y, z))) * 0.55);
    } else {
      c.copy(vo).multiplyScalar(1 + 0.25 * van);
    }
    c.toArray(col, i * 3);
    const gan = (q: {x: number; y: number}, r: number) => 1 - smooth(r * 0.65, r * 1.35, Math.hypot(x - q.x, y - q.y));
    nhiP[i] = gan(NHI_PHAI, 1.25) * smooth(-0.1, 0.45, y);
    nhiT[i] = Math.max(gan(NHI_TRAI, 1.15), gan(TUI, 0.6)) * smooth(-0.1, 0.45, y);
    thatP[i] = gan(THAT_PHAI, 1.5) * (1 - smooth(-0.1, 0.45, y));
    thatT[i] = gan(THAT_TRAI, 1.6) * (1 - smooth(-0.1, 0.45, y));
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos.slice(), 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setIndex(tam);
  geo.computeVertexNormals();
  return {geo, goc: pos, nhiP, nhiT, thatP, thatT};
};

/** Vỏ tim nguyên (không bổ) để gắn động mạch vành */
export const taoVoTim = () => {
  const {pos, tam} = luoi([-3.4, -4.0, -1.9], [3.4, 2.9, 1.7], 0.065, ngoai);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex(tam);
  geo.computeVertexNormals();
  return geo;
};
/** điểm trên mặt trước của vỏ tim tại (x, y), nhô ra `them` */
export const matTruoc = (x: number, y: number, them = 0.04) => {
  let z = 2;
  while (z > -0.5 && ngoai(x, y, z) > 0) z -= 0.02;
  return new THREE.Vector3(x, y, z + them);
};
