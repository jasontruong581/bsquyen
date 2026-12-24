/* Mạch máu phân nhánh bám đúng bề mặt một cơ quan, và mặt cắt nhiều lớp.
   Gốc: một cây mạch đi trên bề mặt cơ quan theo toạ độ (u, a) của ống quét; mỗi nhánh đi theo độ dài thật trên mặt, rẽ đôi,
   nhỏ dần, nâng khỏi mặt một phần bán kính để nửa mạch nổi lên chứ không chìm hay bay lơ lửng.

   Phỏng theo trace() và fork() trong styles/bio-cellular-micro/demo/index.html của doorlessai/explainer-video
   Copyright (c) 2026 Crazy Mei (@CrazyKaomei / github.com/kaomei)
   MIT License: được dùng, sửa, phân phối miễn giữ dòng bản quyền này và thông báo giấy phép
   (toàn văn: https://opensource.org/license/mit). Phần phần mềm này được cung cấp "nguyên trạng", không kèm bảo đảm nào. */
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {taoOng, type Ong, type TuyChonOng} from './ong-quet';
import {taoNgauNhien} from './ngau-nhien';

export type GocMach = {
  /** Vị trí xuất phát trên mặt cơ quan: u dọc ống, a góc quanh ống (rad) */
  u: number;
  a: number;
  /** Hướng đi ban đầu (rad): 0 = theo chiều tăng u, +PI/2 = quanh ống theo chiều tăng a */
  huong: number;
  /** Bán kính ở gốc và độ dài thân gốc (đơn vị thế giới) */
  banKinh: number;
  dai: number;
  /** Nâng khỏi mặt riêng cho cây xuất phát từ gốc này (mặc định theo tuỳ chọn 
ang của cây) */
  nang?: number;
};

export type TuyChonCay = {
  /** Mặt cơ quan (ống quét) để bám */
  be: Ong;
  goc: GocMach[];
  hatGiong?: number | string;
  /** Số lần rẽ đôi tối đa (mặc định 3) */
  doSau?: number;
  /** Bán kính nhánh con so với đầu nhánh cha (mặc định 0.8) */
  tiLeBanKinh?: number;
  /** Nhánh con dài bằng ngần này nhánh cha (mặc định 0.74) */
  tiLeDai?: number;
  /** Góc rẽ của hai nhánh con so với nhánh cha (rad, mặc định 0.5) */
  gocRe?: number;
  /** Độ uốn ngẫu nhiên mỗi đoạn (rad, mặc định 0.3) */
  uon?: number;
  /** Nâng khỏi mặt: tỉ lệ bán kính (mặc định 0.55) */
  nang?: number;
  /** Số cạnh tiết diện nhánh (mặc định 8) và của thân gốc (mặc định 20) */
  canh?: number;
  canhGoc?: number;
  mau?: TuyChonOng['mau'];
  /** Dịch bề mặt nhánh (xem TuyChonOng.nanSong) */
  nanSong?: TuyChonOng['nanSong'];
  /** Bán kính nhỏ nhất, nhánh nhỏ hơn thì dừng rẽ (mặc định 0.05) */
  banKinhNhoNhat?: number;
};

export type Nhanh = {
  /** Các điểm điều khiển 3D đã nâng khỏi mặt */
  duong: THREE.Vector3[];
  r0: number;
  r1: number;
  /** 0 = thân gốc */
  doSau: number;
  cha: number;
  ong: Ong;
};

/** Đi trên mặt cơ quan theo độ dài thật: đổi bước 3D (cos θ, sin θ) sang bước (du, da) bằng đạo hàm của mặt */
const diBoTrenMat = (be: Ong, u0: number, a0: number, theta0: number, buoc: number, dai: number, uon: number, rng: () => number) => {
  const out: {u: number; a: number}[] = [{u: u0, a: a0}];
  let u = u0;
  let a = a0;
  let theta = theta0;
  const p = new THREE.Vector3();
  const pu = new THREE.Vector3();
  const pa = new THREE.Vector3();
  const h = 1e-3;
  const n = Math.max(2, Math.ceil(dai / buoc));
  for (let k = 0; k < n; k++) {
    be.viTri(u, a, p);
    const lu = be.viTri(Math.min(1, u + h), a, pu).distanceTo(p) / h;
    const la = be.viTri(u, a + h, pa).distanceTo(p) / h;
    if (lu < 1e-6 || la < 1e-6) break;
    u += (buoc * Math.cos(theta)) / lu;
    a += (buoc * Math.sin(theta)) / la;
    if (u < 0.02 || u > 0.97) break;
    theta += (rng() - 0.5) * 2 * uon;
    out.push({u, a});
  }
  return out;
};

export const taoCayMach = (opt: TuyChonCay): {nhanh: Nhanh[]; geometry: THREE.BufferGeometry} => {
  const rng = taoNgauNhien(opt.hatGiong ?? 11);
  const doSauMax = opt.doSau ?? 3;
  const tiLe = opt.tiLeBanKinh ?? 0.8;
  const tiLeDai = opt.tiLeDai ?? 0.74;
  const gocRe = opt.gocRe ?? 0.5;
  const uon = opt.uon ?? 0.3;
  const nang = opt.nang ?? 0.55;
  const rMin = opt.banKinhNhoNhat ?? 0.05;
  const nhanh: Nhanh[] = [];

  type Viec = {u: number; a: number; theta: number; r0: number; dai: number; doSau: number; cha: number; nang: number; dauTruoc?: THREE.Vector3; rDau?: number};
  const hang: Viec[] = opt.goc.map((g) => ({u: g.u, a: g.a, theta: g.huong, r0: g.banKinh, dai: g.dai, doSau: 0, cha: -1, nang: g.nang ?? nang}));
  const phap = new THREE.Vector3();
  const vt = new THREE.Vector3();
  for (let qi = 0; qi < hang.length; qi++) {
    const v = hang[qi];
    const laLa = v.doSau >= doSauMax || v.r0 * tiLe < rMin;
    const r1 = v.r0 * (laLa ? 0.5 : 0.92);
    const buoc = Math.max(v.r0 * 2.2, 0.35);
    const walk = diBoTrenMat(opt.be, v.u, v.a, v.theta, buoc, v.dai, uon, rng);
    if (walk.length < 2) continue;
    const n = walk.length - 1;
    // Bán kính dọc nhánh: nhánh con bắt đầu đúng bằng bán kính đầu nhánh cha rồi thu dần về r0 (không để bậc ở chỗ rẽ),
    // phần còn lại thon đều về r1.
    const rDau = v.rDau ?? v.r0;
    const BLEND = 0.3;
    const rAt = (x: number) => {
      if (x < BLEND) {
        const f = x / BLEND;
        return rDau + (v.r0 - rDau) * (f * f * (3 - 2 * f));
      }
      return v.r0 + (r1 - v.r0) * ((x - BLEND) / (1 - BLEND));
    };
    const bk = (k: number) => rAt(k / n);
    const duong = walk.map((w, k) => {
      opt.be.viTri(w.u, w.a, vt);
      opt.be.phap(w.u, w.a, phap);
      // thân gốc chìm xuống dưới mặt ở đầu (như mạch đi lên từ trong cơ quan), nổi dần lên
      const f = v.doSau === 0 ? Math.min(1, k / Math.max(1, 0.3 * n)) : 1;
      const lift = -1.4 + (v.nang + 1.4) * f * f * (3 - 2 * f);
      return vt.clone().addScaledVector(phap, lift * bk(k));
    });
    const dieuKhien = v.dauTruoc ? [v.dauTruoc, ...duong] : duong;
    const ong = taoOng({
      duong: dieuKhien,
      banKinh: rAt,
      canh: v.doSau === 0 ? opt.canhGoc ?? 20 : opt.canh ?? 8,
      khoangCach: Math.max(buoc * 0.5, 0.1),
      huongLen: phap.clone(),
      mau: opt.mau,
      nanSong: opt.nanSong,
      capDau: v.doSau === 0,
      capCuoi: true,
    });
    const idx = nhanh.length;
    nhanh.push({duong, r0: v.r0, r1, doSau: v.doSau, cha: v.cha, ong});
    if (!laLa && walk.length >= 3) {
      const last = walk[walk.length - 1];
      const prev = walk[walk.length - 2];
      // hướng thực của đầu nhánh trên mặt: suy từ hai điểm cuối (đổi về góc θ theo độ dài thật)
      const pL = opt.be.viTri(last.u, last.a);
      const lu = opt.be.viTri(Math.min(1, last.u + 1e-3), last.a).distanceTo(pL) / 1e-3;
      const la = opt.be.viTri(last.u, last.a + 1e-3).distanceTo(pL) / 1e-3;
      const thetaEnd = Math.atan2((last.a - prev.a) * la, (last.u - prev.u) * lu);
      const dauTruoc = duong[Math.max(0, duong.length - 2)];
      for (const s of [-1, 1]) {
        hang.push({u: last.u, a: last.a, theta: thetaEnd + s * gocRe * (0.7 + 0.6 * rng()), r0: r1 * tiLe, dai: v.dai * tiLeDai * (0.85 + 0.3 * rng()), doSau: v.doSau + 1, cha: idx, nang: v.nang, dauTruoc, rDau: r1});
      }
    }
  }
  return {nhanh, geometry: gopNhanh(nhanh)};
};

/** Gộp hình các nhánh thành một hình để vẽ một lượt (đổi nhánh nào ra khỏi tập thì gọi lại với tập mới) */
export const gopNhanh = (nhanh: Nhanh[]) => mergeGeometries(nhanh.map((n) => n.ong.geometry), false);

/** Mặt cắt nhiều lớp: các vòng lồng nhau (ngoài vào trong) cùng một vị trí cắt, mỗi dải giữa hai vòng một màu.
    `huong` là hướng nhìn thẳng vào mặt cắt (thường là tiếp tuyến của ống tại chỗ cắt) để mặt hướng đúng chiều sáng. */
export const taoMatCat = (vong: THREE.Vector3[][], mau: THREE.ColorRepresentation[], huong: THREE.Vector3) => {
  const pos: number[] = [];
  const col: number[] = [];
  const idx: number[] = [];
  const c = new THREE.Color();
  const canh = vong[0].length;
  for (let k = 0; k + 1 < vong.length; k++) {
    c.set(mau[k]);
    const base = pos.length / 3;
    for (const ring of [vong[k], vong[k + 1]]) {
      for (const p of ring) {
        pos.push(p.x, p.y, p.z);
        col.push(c.r, c.g, c.b);
      }
    }
    for (let j = 0; j < canh; j++) {
      const j1 = (j + 1) % canh;
      idx.push(base + j, base + canh + j, base + j1, base + j1, base + canh + j, base + canh + j1);
    }
  }
  // đảo chiều nếu mặt đầu quay lưng với `huong`
  const a = new THREE.Vector3().fromArray(pos, idx[0] * 3);
  const b = new THREE.Vector3().fromArray(pos, idx[1] * 3);
  const d = new THREE.Vector3().fromArray(pos, idx[2] * 3);
  if (b.sub(a).cross(d.sub(a)).dot(huong) < 0) for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};
