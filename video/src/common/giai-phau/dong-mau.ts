/* Hồng cầu lõm hai mặt trôi trong lòng mạch, dựng bằng một InstancedMesh (một lượt vẽ cho hàng trăm tế bào).
   Mọi thứ là hàm thuần của t (giây): vị trí, độ nghiêng, màu từng tế bào đều suy từ hạt giống, không Math.random.
   Dòng chảy kiểu parabol: tế bào gần trục chạy nhanh, sát thành chạy chậm; mỗi lớp (cách trục một khoảng) chạy cùng tốc độ
   nên các tế bào cùng lớp không chồng lên nhau.

   Phỏng theo cách dùng InstancedMesh trong styles/amerra-medical-3d/demo/index.html và styles/cellular-bio-3d/demo/index.html
   của doorlessai/explainer-video
   Copyright (c) 2026 Crazy Mei (@CrazyKaomei / github.com/kaomei)
   MIT License: được dùng, sửa, phân phối miễn giữ dòng bản quyền này và thông báo giấy phép
   (toàn văn: https://opensource.org/license/mit). Phần phần mềm này được cung cấp "nguyên trạng", không kèm bảo đảm nào. */
import * as THREE from 'three';
import type {Ong} from './ong-quet';
import {taoNgauNhien} from './ngau-nhien';

/** Hình hồng cầu lõm hai mặt (đĩa trục Y). Nửa dày z(x) = R·√(1−x²)·(c0 + c1·x² + c2·x⁴), x = ρ/R, hệ số Evans–Fung đã đổi về bán kính */
export const taoHinhHongCau = (banKinh = 1, phanDoan = 28, vong = 28) => {
  const half = (x: number) => banKinh * Math.sqrt(Math.max(0, 1 - x * x)) * (0.2072 + 0.50065 * x * x - 0.0702 * x ** 4);
  const xs = Array.from({length: phanDoan + 1}, (_, i) => Math.sin((i / phanDoan) * (Math.PI / 2))); // dày điểm ở mép
  const pts: THREE.Vector2[] = [];
  for (const x of xs) pts.push(new THREE.Vector2(Math.max(1e-4, x * banKinh), -half(x)));
  for (const x of [...xs].reverse()) pts.push(new THREE.Vector2(Math.max(1e-4, x * banKinh), half(x)));
  return new THREE.LatheGeometry(pts, vong);
};

export type TuyChonDong = {
  /** Lòng mạch mà tế bào chảy trong đó (đường tâm và tiết diện lấy từ ống này) */
  ong: Ong;
  /** Bán kính một hồng cầu theo đơn vị thế giới */
  banKinhTe: number;
  /** Tốc độ ở trục mạch (đơn vị thế giới / giây) */
  tocDo: number;
  /** Mật độ: 1 = vừa phải; lớn hơn thì đặc hơn */
  matDo?: number;
  hatGiong?: number | string;
};

type Te = {lop: number; s0: number; phi0: number; psi0: number; al0: number; bien: number; w: number; ph: number; co: number; sang: number};
export type DongMau = {te: Te[]; ong: Ong; banKinhTe: number; tocDo: number; rho: number[]; heSoToc: number[]};

const RHO = [0.4, 0.68, 0.88]; // vị trí lớp so với bán kính còn trống; trục mạch để trống cho máy quay đi dọc lòng
const HE_SO_TOC = RHO.map((r) => 1 - 0.7 * r * r);
const TE_MOI_LAT = [2, 4, 6]; // số tế bào mỗi mặt cắt theo từng lớp

export const taoDongMau = (opt: TuyChonDong): DongMau => {
  const rng = taoNgauNhien(opt.hatGiong ?? 5);
  const cach = (opt.banKinhTe * 2 * 1.5) / (opt.matDo ?? 1);
  const soLat = Math.max(2, Math.floor(opt.ong.chieuDai / cach));
  const te: Te[] = [];
  RHO.forEach((_, lop) => {
    const m = TE_MOI_LAT[lop];
    for (let k = 0; k < soLat; k++) {
      const lech = rng();
      for (let j = 0; j < m; j++) {
        te.push({
          lop,
          s0: (k + 0.2 + 0.6 * lech) / soLat,
          phi0: ((j + 0.7 * rng()) / m) * Math.PI * 2 + k * 0.9,
          psi0: rng() * Math.PI * 2,
          al0: 0.25 + rng() * 0.9,
          bien: 0.15 + rng() * 0.35,
          w: 1.5 + rng() * 2,
          ph: rng() * Math.PI * 2,
          co: 0.9 + rng() * 0.2,
          sang: 0.85 + rng() * 0.3,
        });
      }
    }
  });
  return {te, ong: opt.ong, banKinhTe: opt.banKinhTe, tocDo: opt.tocDo, rho: RHO, heSoToc: HE_SO_TOC};
};

const Y = new THREE.Vector3(0, 1, 0);
const _p = new THREE.Vector3();
const _axis = new THREE.Vector3();
const _perp = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();

/** Ma trận của tế bào i ở thời điểm t. Tế bào vào/ra hai đầu mạch thu nhỏ dần để khỏi hiện ra đột ngột */
export const tinhMaTran = (d: DongMau, i: number, t: number, out: THREE.Matrix4) => {
  const c = d.te[i];
  const L = d.ong.chieuDai;
  const s = (((c.s0 + (d.tocDo * d.heSoToc[c.lop] * t) / L) % 1) + 1) % 1;
  const f = d.ong.khung(s);
  const {rx, ry} = d.ong.matCat(s);
  const m = d.banKinhTe * 1.15;
  const phi = c.phi0 + 0.25 * t * (c.lop > 0 ? 1 : 0);
  const rho = d.rho[c.lop];
  _p.copy(d.ong.tam(s))
    .addScaledVector(f.n, Math.cos(phi) * rho * Math.max(0, rx - m))
    .addScaledVector(f.b, Math.sin(phi) * rho * Math.max(0, ry - m));
  const psi = c.psi0 + 0.9 * t * (c.w > 2.5 ? 1 : -1);
  const al = c.al0 + c.bien * Math.sin(c.w * t + c.ph);
  _perp.copy(f.n).multiplyScalar(Math.cos(psi)).addScaledVector(f.b, Math.sin(psi));
  _axis.copy(f.t).multiplyScalar(Math.cos(al)).addScaledVector(_perp, Math.sin(al)).normalize();
  _q.setFromUnitVectors(Y, _axis);
  const ramp = Math.min(1, s / 0.04, (1 - s) / 0.04);
  const k = c.co * Math.max(1e-4, ramp);
  out.compose(_p, _q, _s.set(k, k, k));
  return out;
};

export const vatLieuHongCau = () =>
  new THREE.MeshPhysicalMaterial({color: '#ffffff', roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.35, envMapIntensity: 0.9});

/** Đặt toàn bộ ma trận và màu cho InstancedMesh. Gọi mỗi khung (hàm thuần theo t) */
export const capNhatHongCau = (mesh: THREE.InstancedMesh, d: DongMau, t: number, mau = '#B3212C') => {
  const m = new THREE.Matrix4();
  const base = new THREE.Color(mau);
  const col = new THREE.Color();
  for (let i = 0; i < d.te.length; i++) {
    mesh.setMatrixAt(i, tinhMaTran(d, i, t, m));
    mesh.setColorAt(i, col.copy(base).multiplyScalar(d.te[i].sang));
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
};
