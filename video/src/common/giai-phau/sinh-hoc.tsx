/* Thư viện tế bào và hạt cho cảnh máu: bạch cầu (biến dạng được, thò chân giả), tiểu cầu (đĩa có gai), vi khuẩn, hạt LDL, và một đám hạt
   chảy trong lòng ống (DongHatChay) dùng chung cho mọi loại hình. Hình dựng một lần từ hạt giống; mọi chuyển động là hàm thuần của t (giây).
   Tất cả là hình MINH HOẠ, kích thước phóng to và ước lệ. */
import {useLayoutEffect, useMemo, useRef} from 'react';
import {useFrame} from '@react-three/fiber';
import * as THREE from 'three';
import {mergeGeometries, mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {nhieu3, nhieuTang, taoNgauNhien} from './ngau-nhien';
import {taoOng, type Ong} from './ong-quet';
import {vatLieuTrongSuot} from './vat-lieu';

const TAU = Math.PI * 2;
const lamMuot = (g: THREE.BufferGeometry) => {
  g.deleteAttribute('uv');
  g.deleteAttribute('normal');
  const m = mergeVertices(g, 1e-4);
  m.computeVertexNormals();
  return m;
};

/** Cầu đơn vị, mỗi đỉnh nhân bán kính f(hướng); màu đỉnh theo mau(hướng, bán kính) */
const cauBienDang = (chiTiet: number, f: (d: THREE.Vector3) => number, mau: (d: THREE.Vector3, r: number) => THREE.Color) => {
  const g = mergeVertices((() => {
    const b = new THREE.IcosahedronGeometry(1, chiTiet);
    b.deleteAttribute('uv');
    b.deleteAttribute('normal');
    return b;
  })(), 1e-4);
  const pos = g.getAttribute('position') as THREE.BufferAttribute;
  const col = new Float32Array(pos.count * 3);
  const d = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    d.fromBufferAttribute(pos, i).normalize();
    const r = f(d);
    pos.setXYZ(i, d.x * r, d.y * r, d.z * r);
    const c = mau(d, r);
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
};

const _a = new THREE.Color();
const _b = new THREE.Color();
const pha = (a: string, b: string, k: number) => _a.set(a).lerp(_b.set(b), Math.max(0, Math.min(1, k)));

/* ---------- bạch cầu ---------- */
export type TuyChonBachCau = {hatGiong?: string | number; mau?: [string, string]};
export const taoHinhBachCau = ({hatGiong = 'bc', mau = ['#E6DAF0', '#C8BCE6']}: TuyChonBachCau = {}) =>
  cauBienDang(
    15,
    (d) => 1 + 0.1 * nhieuTang(d.x * 1.5, d.y * 1.5, d.z * 1.5, hatGiong, 2) + 0.028 * nhieu3(d.x * 6, d.y * 6, d.z * 6, `${hatGiong}r`),
    (d, r) => pha(mau[0], mau[1], 0.5 + 0.8 * nhieu3(d.x * 2.2, d.y * 2.2, d.z * 2.2, `${hatGiong}c`) + (r - 1) * 2).clone(),
  );

/** Nhân nhiều thuỳ (ba khúc xếp thành cung), bán kính tính theo bán kính tế bào = 1 */
export const taoNhanBachCau = (hatGiong: string | number = 'nhan', mau = '#7A4FB8') => {
  const parts = [
    [-0.4, 0.06, 0.02, 0.3],
    [0.0, -0.14, 0.04, 0.33],
    [0.38, 0.06, -0.02, 0.29],
    [0.16, 0.26, 0.1, 0.22],
  ].map(([x, y, z, r], i) => {
    const g = cauBienDang(8, (d) => 1 + 0.12 * nhieu3(d.x * 2, d.y * 2, d.z * 2, `${hatGiong}${i}`), (d) => pha(mau, '#9C78D6', 0.5 + 0.6 * nhieu3(d.x * 3, d.y * 3, d.z * 3, 'nh')).clone());
    g.scale(r, r, r);
    g.translate(x, y, z);
    return g;
  });
  return mergeGeometries(parts, false);
};

export type PhanCaGia = {huong: THREE.Vector3; ra: number};
/** Bạch cầu: màng trong suốt (Fresnel), nhân nhiều thuỳ, hạt trong bào tương. `chan` là các chân giả thò ra theo hướng huong (đơn vị thế giới, ra 0..1) */
export const BachCau = ({
  pos,
  ban = 1,
  quay = [0, 0, 0],
  t = 0,
  chan = [],
  hatGiong = 'bc',
  mau,
  mauNhan = '#7A4FB8',
  giot = 0,
  mauGiot = '#FFD36B',
  hat = 46,
  mauHat = '#F2A9A0',
  duc = 0.3,
  vien = 0.9,
}: {
  pos: THREE.Vector3 | [number, number, number];
  ban?: number;
  quay?: [number, number, number];
  t?: number;
  chan?: PhanCaGia[];
  hatGiong?: string | number;
  mau?: [string, string];
  mauNhan?: string;
  giot?: number;
  mauGiot?: string;
  hat?: number;
  mauHat?: string;
  duc?: number;
  vien?: number;
}) => {
  const goc = useMemo(() => taoHinhBachCau({hatGiong, mau}), [hatGiong, mau?.join()]); // eslint-disable-line react-hooks/exhaustive-deps
  const geo = useMemo(() => goc.clone(), [goc]);
  const base = useMemo(() => Float32Array.from((goc.getAttribute('position') as THREE.BufferAttribute).array), [goc]);
  const nhan = useMemo(() => taoNhanBachCau(hatGiong, mauNhan), [hatGiong, mauNhan]);
  const mang = useMemo(() => vatLieuTrongSuot({vertexColors: true, duc, vien, roughness: 0.45, envMapIntensity: 0.5}), []); // eslint-disable-line react-hooks/exhaustive-deps
  mang.userData.uni.uDuc.value = duc;
  mang.userData.uni.uVien.value = vien;
  const matNhan = useMemo(() => new THREE.MeshStandardMaterial({vertexColors: true, roughness: 0.55, metalness: 0}), []);
  const matHat = useMemo(() => new THREE.MeshStandardMaterial({color: mauHat, roughness: 0.5, emissive: new THREE.Color(mauHat), emissiveIntensity: 0.18}), [mauHat]);
  const matGiot = useMemo(() => new THREE.MeshPhysicalMaterial({color: mauGiot, roughness: 0.2, clearcoat: 0.8, emissive: new THREE.Color(mauGiot), emissiveIntensity: 0.12}), [mauGiot]);
  const dsHat = useMemo(() => {
    const r = taoNgauNhien(`${hatGiong}-hat`);
    return Array.from({length: hat}, () => {
      const d = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize();
      return {p: d.multiplyScalar(0.2 + 0.58 * Math.cbrt(r())), k: 0.035 + 0.03 * r()};
    });
  }, [hatGiong, hat]);
  const dsGiot = useMemo(() => {
    const r = taoNgauNhien(`${hatGiong}-giot`);
    return Array.from({length: giot}, () => {
      const d = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize();
      return {p: d.multiplyScalar(0.15 + 0.55 * Math.cbrt(r())), k: 0.09 + 0.12 * r()};
    });
  }, [hatGiong, giot]);

  // biến dạng: mỗi chân giả là ba thuỳ hơi toả quanh hướng chính
  const attr = geo.getAttribute('position') as THREE.BufferAttribute;
  const out = attr.array as Float32Array;
  const dirs: {d: THREE.Vector3; ra: number}[] = [];
  for (const c of chan) {
    const h = c.huong.clone().normalize();
    const up = Math.abs(h.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const s1 = new THREE.Vector3().crossVectors(h, up).normalize();
    const s2 = new THREE.Vector3().crossVectors(h, s1);
    dirs.push({d: h.clone(), ra: c.ra}, {d: h.clone().addScaledVector(s1, 0.55).normalize(), ra: c.ra * 0.8}, {d: h.clone().addScaledVector(s1, -0.5).addScaledVector(s2, 0.25).normalize(), ra: c.ra * 0.85});
  }
  const p = new THREE.Vector3();
  for (let i = 0; i < base.length; i += 3) {
    let x = base[i];
    let y = base[i + 1];
    let z = base[i + 2];
    if (dirs.length) {
      p.set(x, y, z).normalize();
      for (const l of dirs) {
        const w = Math.pow(Math.max(0, p.dot(l.d)), 9);
        const e = w * l.ra * 1.15;
        x += l.d.x * e;
        y += l.d.y * e;
        z += l.d.z * e;
      }
    }
    // thở nhẹ để tế bào không đứng yên
    const br = 1 + 0.012 * Math.sin(t * 2.1 + i * 0.01);
    out[i] = x * br;
    out[i + 1] = y * br;
    out[i + 2] = z * br;
  }
  attr.needsUpdate = true;
  geo.computeVertexNormals();
  const gHat = useMemo(() => new THREE.IcosahedronGeometry(1, 2), []);
  const refHat = useRef<THREE.InstancedMesh>(null);
  const refGiot = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const o = new THREE.Object3D();
    if (refHat.current) {
      dsHat.forEach((h, i) => {
        o.position.copy(h.p);
        o.scale.setScalar(h.k);
        o.updateMatrix();
        refHat.current!.setMatrixAt(i, o.matrix);
      });
      refHat.current.instanceMatrix.needsUpdate = true;
    }
    if (refGiot.current) {
      dsGiot.forEach((h, i) => {
        o.position.copy(h.p);
        o.scale.setScalar(h.k);
        o.updateMatrix();
        refGiot.current!.setMatrixAt(i, o.matrix);
      });
      refGiot.current.instanceMatrix.needsUpdate = true;
    }
  }, [dsHat, dsGiot]);
  const P = pos instanceof THREE.Vector3 ? pos.toArray() : pos;
  return (
    <group position={P} rotation={quay} scale={ban}>
      <mesh geometry={nhan} material={matNhan} scale={0.9} />
      {hat > 0 && <instancedMesh ref={refHat} args={[gHat, matHat, hat]} frustumCulled={false} />}
      {giot > 0 && <instancedMesh ref={refGiot} args={[gHat, matGiot, giot]} frustumCulled={false} />}
      <mesh geometry={geo} material={mang} renderOrder={3} />
    </group>
  );
};

/* ---------- tiểu cầu ---------- */
/** Đĩa nhỏ có gai ở rìa; `gai` 0..1: 0 = trơn (đang nghỉ), 1 = nhiều gai dài (đã hoạt hoá, bám vào chỗ rách) */
export const taoHinhTieuCau = (gai = 0.35, hatGiong: string | number = 'tc') => {
  const g = cauBienDang(
    9,
    (d) => {
      const rim = 1 - Math.abs(d.y);
      const sp = Math.max(0, nhieu3(d.x * 2.6, d.y * 2.6, d.z * 2.6, hatGiong));
      return 1 + gai * 1.3 * Math.pow(sp, 1.4) * rim + 0.05 * nhieu3(d.x * 5, d.y * 5, d.z * 5, `${hatGiong}x`);
    },
    (d, r) => pha('#CDBBF3', '#F0D9F4', (r - 1) * 1.6 + 0.4 + 0.3 * nhieu3(d.x * 3, d.y * 3, d.z * 3, 'tcm')).clone(),
  );
  g.scale(1, 0.38, 1);
  g.computeVertexNormals();
  return g;
};

/* ---------- vi khuẩn ---------- */
/** Que dài ~1,8 đơn vị (trục X) có ba sợi roi quăn ở một đầu; mọi thứ phóng to để thấy rõ */
export const taoHinhViKhuan = (hatGiong: string | number = 'vk', mau = '#A9C84B') => {
  const cap = new THREE.CapsuleGeometry(0.3, 1.1, 8, 20);
  cap.deleteAttribute('uv');
  cap.rotateZ(Math.PI / 2);
  const m = lamMuot(cap);
  const pos = m.getAttribute('position') as THREE.BufferAttribute;
  const col = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const k = 1 + 0.05 * nhieu3(x * 4, y * 4, z * 4, hatGiong);
    pos.setXYZ(i, x, y * k, z * k);
    c.set(mau).lerp(new THREE.Color('#D8E88A'), 0.5 + 0.5 * nhieu3(x * 2, y * 2, z * 2, `${hatGiong}c`));
    col.set([c.r, c.g, c.b], i * 3);
  }
  m.setAttribute('color', new THREE.BufferAttribute(col, 3));
  m.computeVertexNormals();
  const parts: THREE.BufferGeometry[] = [m];
  const r = taoNgauNhien(hatGiong);
  for (let k = 0; k < 3; k++) {
    const y0 = (k - 1) * 0.14;
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 8; i++) {
      const s = i / 8;
      pts.push([-0.95 - s * 1.5, y0 + 0.28 * Math.sin(s * 9 + k * 2 + r() * 0.5) * s, 0.28 * Math.cos(s * 8 + k * 1.7) * s]);
    }
    const o = taoOng({duong: pts, banKinh: (u) => 0.035 * (1 - 0.5 * u), canh: 6, buoc: 28, mau: {a: '#C3D96A'}, capCuoi: true});
    parts.push(o.geometry);
  }
  return mergeGeometries(parts.map((g) => { const x = g.clone(); x.deleteAttribute('uv'); return x; }), false);
};

/* ---------- hạt LDL ---------- */
/** Hạt tròn bóng vàng nhạt có nốt nhỏ trên mặt (phần protein), bán kính 1 */
export const taoHinhLDL = (hatGiong: string | number = 'ldl') =>
  cauBienDang(
    10,
    (d) => 1 + 0.05 * Math.pow(Math.max(0, nhieu3(d.x * 3.4, d.y * 3.4, d.z * 3.4, hatGiong)), 1.5) * 3,
    (d, r) => pha('#FFD36B', '#FFF0B0', (r - 1) * 5 + 0.3 * nhieu3(d.x * 2, d.y * 2, d.z * 2, 'l')).clone(),
  );

/* ---------- đám hạt chảy trong lòng ống ---------- */
export type TuyChonDongHat = {
  /** Lòng ống: lấy đường tâm và tiết diện */
  ong: Ong;
  /** Bán kính một hạt (dùng chừa chỗ sát thành) */
  banKinh: number;
  /** Tốc độ ở trục ống (đơn vị thế giới / giây) */
  tocDo: number;
  /** Khoảng cách tối thiểu giữa hai hạt cùng làn, dọc ống (đơn vị thế giới) */
  cach: number;
  /** Số làn trong tiết diện (mỗi làn một tốc độ, nên hạt cùng làn không chồng nhau) */
  lan: number;
  rhoMin?: number;
  rhoMax?: number;
  hatGiong?: string | number;
  /** Xoay (rad/s) và độ nghiêng của hạt, tế bào dẹt thì nên lớn */
  xoay?: number;
  /** Lệch pha chung (giây) */
  s0?: number;
  /** Bao nhiêu phần dòng chảy chậm lại sát thành (0 = chảy đều, 0,7 = như parabol) */
  parabol?: number;
};

type Hat = {lan: number; s0: number; phi: number; rho: number; hs: number; psi0: number; al0: number; bien: number; w: number; ph: number; co: number; sang: number};
export type DongHat = {hat: Hat[]; opt: TuyChonDongHat};

export const taoDongHat = (opt: TuyChonDongHat): DongHat => {
  const r = taoNgauNhien(opt.hatGiong ?? 3);
  const L = opt.ong.chieuDai;
  const soMoiLan = Math.max(2, Math.floor(L / opt.cach));
  const rmin = opt.rhoMin ?? 0.1;
  const rmax = opt.rhoMax ?? 0.9;
  const pb = opt.parabol ?? 0.6;
  const hat: Hat[] = [];
  for (let l = 0; l < opt.lan; l++) {
    const rho = rmin + (rmax - rmin) * Math.sqrt((l + 0.5) / opt.lan);
    const phi = l * 2.39996 + r() * 0.6;
    const hs = 1 - pb * rho * rho;
    for (let k = 0; k < soMoiLan; k++) {
      hat.push({
        lan: l,
        s0: (k + 0.15 + 0.7 * r()) / soMoiLan,
        phi,
        rho,
        hs,
        psi0: r() * TAU,
        al0: 0.25 + r() * 0.9,
        bien: 0.15 + r() * 0.35,
        w: 1.5 + r() * 2,
        ph: r() * TAU,
        co: 0.88 + r() * 0.24,
        sang: 0.85 + r() * 0.3,
      });
    }
  }
  return {hat, opt};
};

const Y = new THREE.Vector3(0, 1, 0);
const _p = new THREE.Vector3();
const _axis = new THREE.Vector3();
const _perp = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();

export const tinhMaTranHat = (d: DongHat, i: number, t: number, out: THREE.Matrix4, tuDat?: (s: number, p: THREE.Vector3) => number) => {
  const c = d.hat[i];
  const o = d.opt;
  const L = o.ong.chieuDai;
  const s = (((c.s0 + (o.tocDo * c.hs * (t + (o.s0 ?? 0))) / L) % 1) + 1) % 1;
  const f = o.ong.khung(s);
  const {rx, ry} = o.ong.matCat(s);
  const m = o.banKinh * 1.15;
  const phi = c.phi + 0.2 * t * (c.lan % 2 ? 1 : -1);
  _p.copy(o.ong.tam(s))
    .addScaledVector(f.n, Math.cos(phi) * c.rho * Math.max(0, rx - m))
    .addScaledVector(f.b, Math.sin(phi) * c.rho * Math.max(0, ry - m));
  const xoay = o.xoay ?? 0.9;
  const psi = c.psi0 + xoay * t * (c.w > 2.5 ? 1 : -1);
  const al = c.al0 + c.bien * Math.sin(c.w * t + c.ph);
  _perp.copy(f.n).multiplyScalar(Math.cos(psi)).addScaledVector(f.b, Math.sin(psi));
  _axis.copy(f.t).multiplyScalar(Math.cos(al)).addScaledVector(_perp, Math.sin(al)).normalize();
  _q.setFromUnitVectors(Y, _axis);
  const ramp = Math.min(1, s / 0.04, (1 - s) / 0.04);
  const an = tuDat ? tuDat(s, _p) : 1;
  const k = c.co * Math.max(1e-4, ramp) * an;
  out.compose(_p, _q, _s.set(k, k, k));
  return out;
};

/** Một InstancedMesh các hạt chảy; `mau` là một màu hoặc bảng màu (chọn theo hạt, nhân độ sáng riêng) */
export const DongHatChay = ({dong, t, geometry, vatLieu, mau = '#ffffff', tuDat}: {dong: DongHat; t: number; geometry: THREE.BufferGeometry; vatLieu: THREE.Material; mau?: string | string[]; tuDat?: (s: number, p: THREE.Vector3) => number}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const tRef = useRef(t);
  tRef.current = t;
  const bang = useMemo(() => (Array.isArray(mau) ? mau : [mau]).map((c) => new THREE.Color(c)), [Array.isArray(mau) ? mau.join() : mau]); // eslint-disable-line react-hooks/exhaustive-deps
  const apply = () => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const col = new THREE.Color();
    for (let i = 0; i < dong.hat.length; i++) {
      mesh.setMatrixAt(i, tinhMaTranHat(dong, i, tRef.current, m, tuDat));
      mesh.setColorAt(i, col.copy(bang[i % bang.length]).multiplyScalar(dong.hat[i].sang));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  };
  useLayoutEffect(apply);
  useFrame(apply);
  return <instancedMesh ref={ref} args={[geometry, vatLieu, dong.hat.length]} frustumCulled={false} />;
};

/** Một InstancedMesh bất kỳ do hàm `tinh(i, t, matran, mau)` đặt vị trí từng cá thể (hàm thuần của t). Dùng cho đám xoáy, lắng, ghép hình.
    `tinh` trả false thì cá thể bị ẩn (thu về 0). `mau` là một màu hoặc bảng màu chọn theo chỉ số */
export const DamTheoT = ({so, geometry, vatLieu, t, tinh, mau = '#ffffff'}: {so: number; geometry: THREE.BufferGeometry; vatLieu: THREE.Material; t: number; tinh: (i: number, t: number, m: THREE.Matrix4, mau: THREE.Color) => boolean | void; mau?: string | string[]}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const tRef = useRef(t);
  tRef.current = t;
  const tinhRef = useRef(tinh);
  tinhRef.current = tinh;
  const bang = useMemo(() => (Array.isArray(mau) ? mau : [mau]).map((c) => new THREE.Color(c)), [Array.isArray(mau) ? mau.join() : mau]); // eslint-disable-line react-hooks/exhaustive-deps
  const apply = () => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const col = new THREE.Color();
    const zero = new THREE.Matrix4().makeScale(1e-5, 1e-5, 1e-5);
    for (let i = 0; i < so; i++) {
      col.copy(bang[i % bang.length]);
      const ok = tinhRef.current(i, tRef.current, m, col);
      mesh.setMatrixAt(i, ok === false ? zero : m);
      mesh.setColorAt(i, col);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  };
  useLayoutEffect(apply);
  useFrame(apply);
  return <instancedMesh ref={ref} args={[geometry, vatLieu, so]} frustumCulled={false} />;
};