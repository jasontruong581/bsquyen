/* Thế giới chính của V042: lát cắt dọc một động mạch (nửa ống mở về phía máy quay, trục ống dọc theo y, máu chảy lên).
   Lớp lót (tế bào nội mô), lớp trong (nửa trong suốt), lớp cơ, lớp ngoài; hạt LDL, hồng cầu, bạch cầu, tiểu cầu trong lòng mạch;
   mảng xơ vữa phình dần từ thành trái (lõi mỡ, tế bào bọt, tinh thể, mảnh vụn, vỏ xơ), mảng nhỏ ở thành phải, cục máu đông khi vỏ nứt.
   Mọi thứ là hàm thuần của t (giây). Hình MINH HOẠ: kích thước phóng to và ước lệ. */
import {useLayoutEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';
import {
  BachCau,
  DamTheoT,
  NenMo,
  OngTrongSuot,
  khoaTuMat,
  taoHinhBachCau,
  taoHinhHongCau,
  taoHinhLDL,
  taoHinhTieuCau,
  taoNgauNhien,
  themHoaVan,
  vatLieuTrongSuot,
  type DoanMayQuay,
} from '../../src/common/giai-phau';
import {S, E, T, W, sm, clamp01, trangThai, T_RACH, type TrangThai} from './moc';

/* ---------- dụng cụ chung ---------- */
const Y = new THREE.Vector3(0, 1, 0);
const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const randQ = (r: () => number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6.28, r() * 6.28, r() * 6.28));
const memo = <T,>(f: () => T) => {
  let v: T | undefined;
  return () => (v ??= f());
};
const f2 = (a: number) => Math.sqrt(Math.max(0, a));
const ss = (a: number, b: number, x: number) => {
  const k = clamp01((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};
const ease = (k: number) => {
  const c = clamp01(k);
  return c * c * (3 - 2 * c);
};

/* ---------- hình học ---------- */
const R = 8; // bán kính lòng mạch
const HOP = 70; // chiều dài đoạn ống (y từ -35 đến 35)
const A0 = -0.14;
const A1 = 3.28; // cung nửa ống, hơi quá nửa vòng mỗi bên
const lopOng = (r0: number, r1: number) => {
  const sh = new THREE.Shape();
  sh.absarc(0, 0, r1, A0, A1, false);
  sh.absarc(0, 0, r0, A1, A0, true);
  sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, {depth: HOP, bevelEnabled: false, curveSegments: 80, steps: 1});
  g.rotateX(-Math.PI / 2); // trục đùn thành trục y, phần mở quay về +z
  g.translate(0, -HOP / 2, 0);
  return g;
};
const G_TRONG = memo(() => lopOng(R, R + 2));
const G_CO = memo(() => lopOng(R + 2, R + 4.6));
const G_NGOAI = memo(() => lopOng(R + 4.6, R + 6.2));
/** Một phần tư mặt cầu đơn vị (x ≤ 0, z ≤ 0): mảng nằm trên thành, bị cắt ở mặt phẳng z = 0 */
const QUY = memo(() => new THREE.SphereGeometry(1, 56, 32, (3 * Math.PI) / 2, Math.PI / 2, 0, Math.PI));
const QUY_TRAI = memo(() => {
  const g = QUY().clone();
  g.scale(-1, 1, 1);
  return g;
});

/** Mảng: vị trí đáy và bán kính ba trục ở độ lớn 1 */
const LB = {x0: -8.2, Px: 7.4, Py: 10.5, Pz: 6, yc: 0};
const RB = {x0: 8.2, Px: 4.2, Py: 7, Pz: 4.5, yc: 2.5};
const CC = V3(-0.88, 4.85, -1.08); // tâm cục máu đông
const CS = [4.4, 3.2, 3.0];
/** Điểm trên mặt mảng trái nơi vỏ nứt (ở độ lớn g) */
export const diemNut = (g = 1) => V3(LB.x0 + 0.8 * LB.Px * g, 0.5 * LB.Py * g, -0.33 * LB.Pz * g);
const extL = (y: number, z: number, g: number) => (g <= 0.001 ? 0 : LB.Px * g * f2(1 - ((y - LB.yc) / (LB.Py * g)) ** 2 - (z / (LB.Pz * g)) ** 2));
const extR = (y: number, z: number, g: number) => (g <= 0.001 ? 0 : RB.Px * g * f2(1 - ((y - RB.yc) / (RB.Py * g)) ** 2 - (z / (RB.Pz * g)) ** 2));
const bienTrai = (y: number, z: number, st: TrangThai) => {
  let x = Math.max(-7.2, LB.x0 + extL(y, z, st.gL));
  if (st.clot > 0.01) {
    const f = f2(1 - ((y - CC.y) / (CS[1] * st.clot)) ** 2 - ((z - CC.z) / (CS[2] * st.clot)) ** 2);
    if (f > 0) x = Math.max(x, CC.x + CS[0] * st.clot * f);
  }
  return x;
};
const bienPhai = (y: number, z: number, st: TrangThai) => Math.min(7.2, RB.x0 - extR(y, z, st.gR));

/* ---------- vật liệu ---------- */
const DONG_RBC = ['#A81B2E', '#BC2A3A', '#98182A', '#B02634'];
const matHongCau = () => themHoaVan(new THREE.MeshPhysicalMaterial({color: '#ffffff', roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.35, envMapIntensity: 0.45}), {tanSo: 3.5, bienDo: 0.4, tanSo2: 26, bienDo2: 0.24, gomGhe: 0.5});
const matBachCau = () => themHoaVan(new THREE.MeshStandardMaterial({vertexColors: true, roughness: 0.5, envMapIntensity: 0.5}), {tanSo: 2.5, bienDo: 0.34, tanSo2: 13, bienDo2: 0.18, gomGhe: 0.38});
const matTieuCau = () => themHoaVan(new THREE.MeshStandardMaterial({vertexColors: true, roughness: 0.5, emissive: new THREE.Color('#5A3C8A'), emissiveIntensity: 0.2, envMapIntensity: 0.5}), {tanSo: 2.5, bienDo: 0.34, tanSo2: 13, bienDo2: 0.18, gomGhe: 0.38});
const matLDL = () => themHoaVan(new THREE.MeshPhysicalMaterial({vertexColors: true, roughness: 0.3, clearcoat: 0.7, emissive: new THREE.Color('#FFB830'), emissiveIntensity: 0.2, envMapIntensity: 0.5}), {tanSo: 4, bienDo: 0.2, tanSo2: 18, bienDo2: 0.1, gomGhe: 0.2});
const HINH_HC = memo(() => taoHinhHongCau(1, 22, 32));
const HINH_BC = memo(() => taoHinhBachCau({hatGiong: 'bc42'}));
const HINH_TC = memo(() => taoHinhTieuCau(0.9, 'tc42'));
const HINH_LDL = memo(() => taoHinhLDL('ldl42'));

/* ---------- thành mạch ---------- */
const TeBaoLot = ({st}: {st: TrangThai}) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  const cells = useMemo(() => {
    const r = taoNgauNhien('noimo42');
    const out: {a: number; y: number; sx: number; sy: number; h: number; c: number}[] = [];
    const cols = 15;
    for (let row = 0; row < 36; row++) {
      for (let k = 0; k < cols; k++) {
        const a = A0 + ((A1 - A0) * (k + 0.5 + (row % 2 ? 0.5 : 0) + (r() - 0.5) * 0.3)) / cols;
        if (a > A1 - 0.02 || a < A0 + 0.02) continue;
        out.push({a, y: -30.6 + 1.7 * row + (r() - 0.5) * 0.3, sx: 0.98 + 0.12 * r(), sy: 0.82 + 0.1 * r(), h: r(), c: Math.floor(r() * 3)});
      }
    }
    return out;
  }, []);
  const geo = useMemo(() => new THREE.IcosahedronGeometry(1, 3), []);
  const mat = useMemo(() => themHoaVan(new THREE.MeshStandardMaterial({color: '#ffffff', roughness: 0.5, envMapIntensity: 0.45}), {tanSo: 1.6, bienDo: 0.2, tanSo2: 9, bienDo2: 0.1, gomGhe: 0.22}), []);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    const col = new THREE.Color();
    const base = ['#C9777F', '#C26E78', '#CF8387'].map((c) => new THREE.Color(c));
    const cam = new THREE.Color('#F08A3C');
    const bas = new THREE.Matrix4();
    const tang = new THREE.Vector3();
    const nor = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const qx = new THREE.Quaternion();
    cells.forEach((c, i) => {
      const p = V3(R * Math.cos(c.a), c.y, -R * Math.sin(c.a));
      tang.set(-Math.sin(c.a), 0, -Math.cos(c.a));
      nor.set(-Math.cos(c.a), 0, Math.sin(c.a));
      bas.makeBasis(tang, Y, nor);
      q.setFromRotationMatrix(bas);
      let k = 1;
      // dưới chân mảng: bỏ tế bào lót (đã bị mảng nâng lên, phần vỏ xơ thay thế)
      const eL = ((p.x - LB.x0) / (LB.Px * Math.max(st.gL, 0.02))) ** 2 + ((p.y - LB.yc) / (LB.Py * Math.max(st.gL, 0.02))) ** 2 + (p.z / (LB.Pz * Math.max(st.gL, 0.02))) ** 2;
      const eR = ((p.x - RB.x0) / (RB.Px * Math.max(st.gR, 0.02))) ** 2 + ((p.y - RB.yc) / (RB.Py * Math.max(st.gR, 0.02))) ** 2 + (p.z / (RB.Pz * Math.max(st.gR, 0.02))) ** 2;
      if ((st.gL > 0.03 && eL < 1.25) || (st.gR > 0.03 && eR < 1.25)) k = 0;
      col.copy(base[c.c]).multiplyScalar(0.9 + 0.2 * c.h);
      // vùng tổn thương: tế bào cam, nhăn, tách ra, có chỗ hở
      const tau = st.ton * Math.max(0, 1 - Math.abs(c.y) / 6.5) * (c.a > 2.4 ? 1 : c.a > 2.0 ? (c.a - 2.0) / 0.4 : 0);
      if (tau > 0) {
        col.lerp(cam, Math.min(1, tau * 1.1));
        k *= c.h < 0.22 * tau ? 0 : 1 - 0.4 * tau;
        qx.setFromAxisAngle(tang, (c.h - 0.5) * 1.6 * tau);
        q.multiply(qx);
        p.addScaledVector(nor, 0.18 * tau * (c.h > 0.5 ? 1 : -0.4));
      }
      o.position.copy(p);
      o.quaternion.copy(q);
      o.scale.set(c.sx * k, c.sy * k, 0.3 * k);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, col);
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });
  return <instancedMesh ref={ref} args={[geo, mat, cells.length]} frustumCulled={false} />;
};

const lopTrongSuot = (mau: string, duc: number, vien: number, kind: THREE.Side) =>
  themHoaVan(vatLieuTrongSuot({mau, duc, vien, roughness: 0.6, mat: kind, envMapIntensity: 0.4}), {tanSo: 0.9, bienDo: 0.28, tanSo2: 6, bienDo2: 0.14, gomGhe: 0.3});
const ThanhMach = ({st}: {st: TrangThai}) => {
  const trongSau = useMemo(() => lopTrongSuot('#F6B9A8', 0.3, 0.9, THREE.BackSide), []);
  const trongTruoc = useMemo(() => lopTrongSuot('#F6B9A8', 0.3, 0.9, THREE.FrontSide), []);
  const co = useMemo(() => themHoaVan(new THREE.MeshStandardMaterial({color: '#A23442', roughness: 0.6, side: THREE.DoubleSide, envMapIntensity: 0.4}), {tanSo: 0.8, bienDo: 0.4, tanSo2: 7, bienDo2: 0.22, gomGhe: 0.5}), []);
  const ngoai = useMemo(() => themHoaVan(new THREE.MeshStandardMaterial({color: '#E2C8A2', roughness: 0.7, side: THREE.DoubleSide, envMapIntensity: 0.4}), {tanSo: 0.7, bienDo: 0.3, tanSo2: 6, bienDo2: 0.18, gomGhe: 0.45}), []);
  return (
    <>
      <mesh geometry={G_NGOAI()} material={ngoai} />
      <mesh geometry={G_CO()} material={co} />
      <mesh geometry={G_TRONG()} material={trongSau} renderOrder={1} />
      <mesh geometry={G_TRONG()} material={trongTruoc} renderOrder={2} />
      <TeBaoLot st={st} />
    </>
  );
};

/* ---------- dòng chảy trong lòng mạch ---------- */
/** Tích phân hệ số tốc độ theo thời gian (tất định theo t) */
const tichPhanDong = (t: number) => {
  let a = 0;
  const n = Math.ceil(t / 0.1);
  for (let i = 0; i < n; i++) a += trangThai(Math.min(t, (i + 0.5) * 0.1)).dong * Math.min(0.1, t - i * 0.1);
  return a;
};
const VONG = 60;
const wrapY = (y: number) => ((((y + VONG / 2) % VONG) + VONG) % VONG) - VONG / 2;
type Hat = {y0: number; v: number; u: number; zr: number; q: THREE.Quaternion; w: number; ph: number; k: number};
const sinhHat = (seed: string, n: number, k0: number, k1: number): Hat[] => {
  const r = taoNgauNhien(seed);
  return Array.from({length: n}, () => ({y0: (r() - 0.5) * VONG, v: 0.75 + 0.55 * r(), u: r(), zr: r() * 2 - 1, q: randQ(r), w: 0.4 + r(), ph: r() * 6.28, k: k0 + (k1 - k0) * r()}));
};
const DU_RBC = memo(() => sinhHat('rbc42', 170, 0.78, 0.96));
const DU_LDL = memo(() => sinhHat('ldlf42', 110, 0.36, 0.46));
const DU_BC = memo(() => sinhHat('wbcf42', 3, 1.4, 1.6));
const BAN_DONG = 3.4;
/** Vị trí một hạt trong dòng: giữa hai thành (mảng hẹp dần thì chen vào khe) */
const viTriHat = (a: Hat, ti: number, st: TrangThai, bien: number, out: THREE.Vector3) => {
  const y = wrapY(a.y0 + a.v * BAN_DONG * ti);
  const z = a.zr * 3.4;
  const xl = bienTrai(y, z, st);
  const xr = bienPhai(y, z, st);
  const rong = xr - xl - 2 * bien;
  const x = rong > 0.05 ? xl + bien + rong * a.u : (xl + xr) / 2;
  return out.set(x, y, z);
};

const LuongMau = ({t, st}: {t: number; st: TrangThai}) => {
  const ti = tichPhanDong(t);
  const pm = V3(0, 0, 0);
  const matH = useMemo(matHongCau, []);
  const matL = useMemo(matLDL, []);
  const matB = useMemo(matBachCau, []);
  const nLdl = ldlSoLuong(t);
  const ldl = DU_LDL();
  const rbc = DU_RBC();
  const bc = DU_BC();
  return (
    <>
      <DamTheoT
        so={rbc.length}
        geometry={HINH_HC()}
        vatLieu={matH}
        t={t}
        mau={DONG_RBC}
        tinh={(i, tt, m) => {
          const a = rbc[i];
          viTriHat(a, ti, st, 1.05, pm);
          const q = new THREE.Quaternion().setFromAxisAngle(Y, tt * a.w).multiply(a.q);
          m.compose(pm, q, V3(a.k, a.k, a.k));
        }}
      />
      <DamTheoT
        so={ldl.length}
        geometry={HINH_LDL()}
        vatLieu={matL}
        t={t}
        tinh={(i, tt, m) => {
          const a = ldl[i];
          viTriHat(a, ti * 1.1 + 5, st, 0.7, pm);
          const k = a.k * ss(0, 6, nLdl - i);
          if (k < 0.02) return false;
          m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt * a.w).multiply(a.q), V3(k, k, k));
        }}
      />
      <DamTheoT
        so={bc.length}
        geometry={HINH_BC()}
        vatLieu={matB}
        t={t}
        tinh={(i, tt, m) => {
          const a = bc[i];
          viTriHat({...a, y0: a.y0 + 20 * i}, ti * 0.8, st, 2.2, pm);
          m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt * 0.3).multiply(a.q), V3(a.k, a.k, a.k));
        }}
      />
    </>
  );
};
/** Số hạt LDL đang hiện trong dòng: ít ở s1-s2, tăng dần ở s3 rồi nhiều (xấu), thưa hẳn khi trạng thái "sạch" */
const ldlSoLuong = (t: number) => {
  if (t >= S(13) - 0.1) return 16;
  if (t >= S(12) - 0.1) return 100;
  if (t >= S(10) - 0.1) return 20;
  if (t < T.ldl - 0.5) return 0;
  return 34 + 66 * ss(T.nhieu - 0.2, T.xau + 0.6, t);
};

/* ---------- hạt LDL nổi bật (s3): vỏ trong suốt, bên trong có các viên cholesterol vàng ---------- */
const HERO_R = 1.35;
export const ldlHero = (t: number) => V3(1.4 + 0.5 * Math.sin(0.9 * t), -10 + 1.9 * (t - S(3)), 0.8 + 0.5 * Math.cos(0.7 * t));
const BI = memo(() => {
  const r = taoNgauNhien('bi42');
  return Array.from({length: 9}, () => ({p: V3(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(0.25 + 0.45 * Math.cbrt(r())), k: 0.2 + 0.1 * r()}));
});
const HatLdlNoiBat = ({t}: {t: number}) => {
  const vo = useMemo(() => themHoaVan(vatLieuTrongSuot({mau: '#FFE6A0', duc: 0.34, vien: 0.9, roughness: 0.2, emissive: '#FFB830', emissiveIntensity: 0.12, envMapIntensity: 0.6}), {tanSo: 3, bienDo: 0.18}), []);
  const bi = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#FFC93C', roughness: 0.22, clearcoat: 0.9, emissive: new THREE.Color('#FFA020'), emissiveIntensity: 0.2}), []);
  const nho = useMemo(() => new THREE.MeshStandardMaterial({color: '#E8A04A', roughness: 0.5}), []);
  const geoV = useMemo(() => new THREE.SphereGeometry(1, 40, 28), []);
  const geoBi = useMemo(() => new THREE.SphereGeometry(1, 24, 18), []);
  const hien = ss(S(3) - 0.2, S(3) + 0.2, t) * (1 - ss(S(4) - 0.4, S(4) + 0.3, t));
  if (hien < 0.01) return null;
  const p = ldlHero(t);
  bi.emissiveIntensity = 0.2 + 0.9 * Math.exp(-((t - T.chol - 0.3) ** 2) / 0.5) + 0.55 * Math.exp(-((t - T.xau - 0.2) ** 2) / 0.6);
  return (
    <group position={p.toArray()} rotation={[0.3, t * 0.45, 0.2]} scale={HERO_R * hien}>
      <mesh geometry={geoV} material={vo} renderOrder={6} />
      {BI().map((b, i) => (
        <mesh key={i} geometry={geoBi} material={bi} position={b.p.toArray()} scale={b.k} />
      ))}
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * 6.283;
        const yy = Math.cos(i * 2.4) * 0.85;
        const rr = Math.sqrt(1 - yy * yy);
        return <mesh key={i} geometry={geoBi} material={nho} position={[rr * Math.cos(a * 3.1), yy, rr * Math.sin(a * 3.1)]} scale={0.085} />;
      })}
    </group>
  );
};

/* ---------- LDL lọt vào thành mạch, bị biến đổi, bị bạch cầu nuốt (s4-s6) ---------- */
const Y_TON = 0;
const SLAB = (r: () => number) => V3(-8.9 - 0.8 * r(), Y_TON + (r() - 0.5) * 6.4, -0.5 - 1.4 * r());
const LDL_VAO = memo(() => {
  const r = taoNgauNhien('vao42');
  const n = 26;
  return Array.from({length: n}, (_, i) => {
    const nhomA = i < 8;
    const t0 = nhomA ? W(4, 'bám') - 0.35 + 0.15 * i : W(5, 'lọt') + 0.15 * (i - 8) - 0.4;
    const tuLum = V3(-4.6 - 1.4 * r(), Y_TON + (r() - 0.5) * 7, (r() - 0.5) * 3);
    const tuThanh = V3(-7.5 - 0.1 * r(), Y_TON + (r() - 0.5) * 6, -0.6 - 1.5 * r());
    const tuSlab = SLAB(r);
    const tVao = nhomA ? T.lot + 0.18 * i : t0 + 1.0;
    return {t0, t1: t0 + 0.8, tVao, t2: tVao + 0.9, tuLum, tuThanh, tuSlab, ts: T.nuot + 0.1 + 0.095 * i, q: randQ(r), k: 0.5 + 0.08 * r(), w: 0.4 + r()};
  });
});
export const wbcHero = (t: number) => {
  const a = V3(-4.3, 3.2, 0.2);
  const b = V3(-8.5, 0.4, -2.0);
  const t0 = T.keo - 0.8;
  const tA = T.bach + 0.15;
  const tB = tA + 1.2;
  if (t < tA) return V3(-2.2 + 1.5 * (1 - ease((t - t0) / (tA - t0))), -10 + 13.2 * ease((t - t0) / (tA - t0)), 0.6).lerp(a, ease((t - t0) / (tA - t0)) ** 2);
  return a.clone().lerp(b, ease((t - tA) / (tB - tA)));
};
const wbcBan = (t: number) => (t < T.nuot ? 1.7 : 1.7 + 0.85 * sm(t, T.phinh - 0.3, 2.2)) * (1 - ss(T.mang7 - 3.5, T.mang7 - 2.8, t));
const wbcHien = (t: number) => ss(T.keo - 0.9, T.keo - 0.5, t) * (1 - ss(T.mang7 - 3.3, T.mang7 - 2.6, t));
export const mauBot = (t: number) => Math.round((40 * sm(t, T.nuot + 0.6, 3.2)) / 5) * 5;
const LdlVao = ({t}: {t: number}) => {
  const d = LDL_VAO();
  const matL = useMemo(matLDL, []);
  const pm = V3(0, 0, 0);
  const wp = wbcHero(t);
  const toi = new THREE.Color('#4A2A18');
  return (
    <DamTheoT
      so={d.length}
      geometry={HINH_LDL()}
      vatLieu={matL}
      t={t}
      tinh={(i, tt, m, mau) => {
        const a = d[i];
        if (tt < a.t0 - 0.05) return false;
        const kVao = ss(a.t0 - 0.05, a.t0 + 0.3, tt);
        const kWall = ease((tt - a.t0) / (a.t1 - a.t0));
        pm.copy(a.tuLum).lerp(a.tuThanh, kWall);
        const kSlab = ease((tt - a.tVao) / (a.t2 - a.tVao));
        pm.lerp(a.tuSlab, kSlab);
        let k = a.k * kVao;
        // bị nuốt: bay về phía bạch cầu rồi nhỏ dần
        const kn = ease((tt - a.ts) / 0.8);
        if (kn > 0) {
          pm.lerp(wp, kn);
          k *= 1 - ss(0.55, 1, kn);
        }
        if (k < 0.02) return false;
        mau.lerp(toi, 0.8 * ss(T.bien + 0.1 * (i % 9), T.bien + 0.1 * (i % 9) + 1.1, tt));
        m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt * a.w).multiply(a.q), V3(k, k, k));
      }}
    />
  );
};
const BachCauHero = ({t}: {t: number}) => {
  const hien = wbcHien(t);
  if (hien < 0.02) return null;
  const p = wbcHero(t);
  const ra = sm(t, T.nuot - 0.8, 1.2) * (1 - 0.7 * ss(T.phinh, T.phinh + 1.5, t));
  return <BachCau pos={p} ban={wbcBan(t) * hien} quay={[0.3 + 0.2 * Math.sin(t * 0.5), t * 0.3, 0.1]} t={t} chan={[{huong: V3(-0.4, 0.15, 0.4).normalize(), ra: ra * 1.6}]} hatGiong="w42" giot={mauBot(t)} mauGiot="#F8D26A" hat={40} />;
};

/* ---------- mảng xơ vữa ---------- */
type Muc = {u: number; l: THREE.Vector3; q: THREE.Quaternion; k: number; w: number};
const sinhMuc = (seed: string, n: number, k0: number, k1: number): Muc[] => {
  const r = taoNgauNhien(seed);
  const out: Muc[] = [];
  while (out.length < n) {
    const l = V3(0.02 + 0.98 * r(), (r() - 0.5) * 2, -0.02 - 0.98 * r());
    const nr = l.length();
    if (nr > 0.86) continue;
    out.push({u: 0.9 * (0.55 * nr / 0.86 + 0.45 * r()), l, q: randQ(r), k: k0 + (k1 - k0) * r(), w: 0.3 + r()});
  }
  return out;
};
const MUC_BOT = memo(() => sinhMuc('bot42', 230, 0.8, 1.15));
const MUC_MO = memo(() => sinhMuc('mo42', 260, 0.28, 0.46));
const MUC_TINH = memo(() => sinhMuc('tinh42', 120, 0.5, 0.95));
const MUC_VUN = memo(() => sinhMuc('vun42', 110, 0.34, 0.6));
const toaDo = (a: Muc, g: number, out: THREE.Vector3) => {
  const e = Math.max(g, 0.05);
  return out.set(LB.x0 + a.l.x * LB.Px * e, LB.yc + a.l.y * LB.Py * e, a.l.z * LB.Pz * e);
};
const MangXo = ({t, st}: {t: number; st: TrangThai}) => {
  const matLoi = useMemo(() => themHoaVan(new THREE.MeshStandardMaterial({color: '#DDAE4A', roughness: 0.55, side: THREE.DoubleSide}), {tanSo: 1.3, bienDo: 0.4, tanSo2: 8, bienDo2: 0.25, gomGhe: 0.6}), []);
  const matBot = useMemo(() => themHoaVan(new THREE.MeshPhysicalMaterial({color: '#F5DEA4', roughness: 0.4, clearcoat: 0.5}), {tanSo: 5, bienDo: 0.22, tanSo2: 20, bienDo2: 0.16, gomGhe: 0.8}), []);
  const matMo = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#FFC93C', roughness: 0.2, clearcoat: 0.9, emissive: new THREE.Color('#FFA020'), emissiveIntensity: 0.25}), []);
  const matTinh = useMemo(() => new THREE.MeshStandardMaterial({color: '#F4F1EA', roughness: 0.3, emissive: new THREE.Color('#BCD8FF'), emissiveIntensity: 0.18}), []);
  const matVun = useMemo(() => themHoaVan(new THREE.MeshStandardMaterial({color: '#8A5A3C', roughness: 0.75}), {tanSo: 3, bienDo: 0.3}), []);
  const matPhai = useMemo(() => themHoaVan(new THREE.MeshStandardMaterial({color: '#D9A840', roughness: 0.55, side: THREE.DoubleSide}), {tanSo: 1.3, bienDo: 0.4, tanSo2: 8, bienDo2: 0.25, gomGhe: 0.6}), []);
  const geoBot = useMemo(() => new THREE.SphereGeometry(1, 28, 20), []);
  const geoMo = useMemo(() => new THREE.SphereGeometry(1, 16, 12), []);
  const geoTinh = useMemo(() => new THREE.OctahedronGeometry(1, 0), []);
  const geoVun = useMemo(() => new THREE.DodecahedronGeometry(1, 0), []);
  const pm = V3(0, 0, 0);
  const g = st.gL;
  const popK = (a: Muc) => ss(0, 0.07, g - a.u);
  const spec = (arr: Muc[], geo: THREE.BufferGeometry, mat: THREE.Material, sc: (a: Muc) => THREE.Vector3) => (
    <DamTheoT
      so={arr.length}
      geometry={geo}
      vatLieu={mat}
      t={t}
      tinh={(i, _tt, m) => {
        const a = arr[i];
        const k = popK(a);
        if (k < 0.02) return false;
        toaDo(a, g, pm);
        m.compose(pm, a.q, sc(a).multiplyScalar(k));
      }}
    />
  );
  const ve = st.vo;
  return (
    <>
      {g > 0.02 && (
        <>
          <mesh geometry={QUY_TRAI()} material={matLoi} position={[LB.x0, LB.yc, 0]} scale={[LB.Px * g * 0.96, LB.Py * g * 0.96, LB.Pz * g * 0.96]} />
          {spec(MUC_BOT(), geoBot, matBot, (a) => V3(a.k, a.k * 0.95, a.k))}
          {spec(MUC_MO(), geoMo, matMo, (a) => V3(a.k, a.k, a.k))}
          {spec(MUC_TINH(), geoTinh, matTinh, (a) => V3(a.k * 0.3, a.k * 1.1, a.k * 0.3))}
          {spec(MUC_VUN(), geoVun, matVun, (a) => V3(a.k, a.k, a.k))}
          {ve > 0.02 && (
            <group position={[LB.x0, LB.yc, 0]} scale={[LB.Px * g * 1.03, LB.Py * g * 1.03, LB.Pz * g * 1.03]}>
              <OngTrongSuot geometry={QUY_TRAI()} mau="#F4E3B4" duc={0.34 * ve} vien={0.9 * ve} roughness={0.3} order={6} lo={st.lo > 0.02 ? [diemNut(g).x, diemNut(g).y, diemNut(g).z, st.lo] : undefined} />
            </group>
          )}
        </>
      )}
      {st.gR > 0.02 && <mesh geometry={QUY()} material={matPhai} position={[RB.x0, RB.yc, 0]} scale={[RB.Px * st.gR, RB.Py * st.gR, RB.Pz * st.gR]} />}
    </>
  );
};

/* ---------- cục máu đông (s9, s12) ---------- */
const CLOT_RBC = memo(() => {
  const r = taoNgauNhien('clotr42');
  const out: {u: number; l: THREE.Vector3; q: THREE.Quaternion; k: number}[] = [];
  while (out.length < 120) {
    const l = V3(r() * 1.3 - 0.3, (r() - 0.5) * 2, (r() - 0.5) * 2);
    if (l.length() > 0.95) continue;
    out.push({u: 0.92 * (0.4 * l.length() + 0.6 * r()), l, q: randQ(r), k: 0.55 + 0.25 * r()});
  }
  return out;
});
const CLOT_LUMP = memo(() => {
  const r = taoNgauNhien('clotl42');
  const out: {u: number; l: THREE.Vector3; k: number}[] = [];
  while (out.length < 70) {
    const l = V3(r() * 1.2 - 0.2, (r() - 0.5) * 2, (r() - 0.5) * 2);
    if (l.length() > 0.9) continue;
    out.push({u: 0.85 * (0.5 * l.length() + 0.5 * r()), l, k: 0.7 + 0.45 * r()});
  }
  return out;
});
const FIBRIN = memo(() => {
  const r = taoNgauNhien('fib42');
  return Array.from({length: 54}, () => {
    const l = V3(r() * 1.3 - 0.3, (r() - 0.5) * 2, (r() - 0.5) * 2).normalize().multiplyScalar(0.5 + 0.45 * r());
    return {u: 0.15 + 0.7 * r(), l, q: randQ(r), len: 2.2 + 1.6 * r()};
  });
});
const TC_BAY = memo(() => {
  const r = taoNgauNhien('tcbay42');
  return Array.from({length: 44}, (_, i) => {
    const dir = V3(r() * 1.4 - 0.2, (r() - 0.5) * 2, (r() - 0.5) * 2).normalize();
    const t0 = T.tieucau - 0.2 + (i / 44) * 3.9 + 0.12 * r();
    return {t0, dur: 1.0 + 0.5 * r(), dir, d: 1.0 + 0.04 * r(), q: randQ(r), w: 0.5 + r(), xa: V3(r() * 3 - 0.5, -9 - 5 * r(), 0.8 * (r() - 0.5) * 2), cong: V3((r() - 0.5) * 3, 0, (r() - 0.5) * 3)};
  });
});
const CucMau = ({t, st}: {t: number; st: TrangThai}) => {
  const c = st.clot;
  const matBaoH = useMemo(() => themHoaVan(new THREE.MeshPhysicalMaterial({color: '#7A1220', roughness: 0.4, clearcoat: 0.5}), {tanSo: 3.5, bienDo: 0.4, tanSo2: 26, bienDo2: 0.24, gomGhe: 0.5}), []);
  const matCuc = useMemo(() => themHoaVan(new THREE.MeshStandardMaterial({color: '#5C0C18', roughness: 0.5}), {tanSo: 2.5, bienDo: 0.35, tanSo2: 16, bienDo2: 0.2, gomGhe: 0.5}), []);
  const matTC = useMemo(matTieuCau, []);
  const matFib = useMemo(() => new THREE.MeshStandardMaterial({color: '#F3D8D2', roughness: 0.4, emissive: new THREE.Color('#FFB0A8'), emissiveIntensity: 0.15}), []);
  const geoLump = useMemo(() => new THREE.SphereGeometry(1, 18, 14), []);
  const geoFib = useMemo(() => new THREE.CylinderGeometry(0.05, 0.05, 1, 6), []);
  const pm = V3(0, 0, 0);
  const tcs = TC_BAY();
  const bay = (t >= T.tieucau - 0.3 && t < S(10) - 0.1) || t >= S(12) - 0.1;
  const toi = (l: THREE.Vector3, k: number, out: THREE.Vector3) => out.set(CC.x + l.x * CS[0] * k * 0.9, CC.y + l.y * CS[1] * k * 0.9, CC.z + l.z * CS[2] * k * 0.9);
  return (
    <>
      {bay && (
        <DamTheoT
          so={tcs.length}
          geometry={HINH_TC()}
          vatLieu={matTC}
          t={t}
          tinh={(i, tt, m) => {
            const a = tcs[i];
            const dich = V3(CC.x + a.dir.x * CS[0] * a.d * 1.0, CC.y + a.dir.y * CS[1] * a.d * 1.0, CC.z + a.dir.z * CS[2] * a.d * 1.0);
            const k = ease((tt - a.t0) / a.dur);
            if (tt < a.t0 - 0.05 && tt < S(12)) return false;
            if (tt >= S(12) - 0.1) pm.copy(dich);
            else {
              const batDau = a.xa.clone().add(V3(0, dich.y * 0.5, 0));
              pm.copy(batDau).lerp(dich, k);
              pm.addScaledVector(a.cong, Math.sin(Math.PI * k) * 1.6);
            }
            const sc = 0.62 * (tt < a.t0 + 0.05 && tt < S(12) ? ss(a.t0 - 0.05, a.t0 + 0.05, tt) : 1);
            m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt * a.w).multiply(a.q), V3(sc, sc * 0.9, sc));
          }}
        />
      )}
      {c > 0.02 && (
        <>
          <DamTheoT
            so={CLOT_LUMP().length}
            geometry={geoLump}
            vatLieu={matCuc}
            t={t}
            tinh={(i, _tt, m) => {
              const a = CLOT_LUMP()[i];
              const k = ss(0, 0.08, c - a.u);
              if (k < 0.02) return false;
              toi(a.l, c, pm);
              m.compose(pm, new THREE.Quaternion(), V3(a.k * k, a.k * k, a.k * k));
            }}
          />
          <DamTheoT
            so={CLOT_RBC().length}
            geometry={HINH_HC()}
            vatLieu={matBaoH}
            t={t}
            tinh={(i, _tt, m) => {
              const a = CLOT_RBC()[i];
              const k = ss(0, 0.08, c - a.u);
              if (k < 0.02) return false;
              toi(a.l, c, pm);
              m.compose(pm, a.q, V3(a.k * k, a.k * k, a.k * k));
            }}
          />
          <DamTheoT
            so={FIBRIN().length}
            geometry={geoFib}
            vatLieu={matFib}
            t={t}
            tinh={(i, _tt, m) => {
              const a = FIBRIN()[i];
              const k = ss(0, 0.1, c - a.u);
              if (k < 0.02) return false;
              toi(a.l, c, pm);
              m.compose(pm, a.q, V3(k, a.len * k, k));
            }}
          />
        </>
      )}
    </>
  );
};

/* ---------- thế giới ---------- */
export const MachWorld = ({t}: {t: number}) => {
  const st = trangThai(t);
  return (
    <>
      <NenMo t={t} tren="#7A2E48" giua="#4A1A30" duoi="#220C1A" xa={46} so={110} hat={120} hatGiong="m42" />
      <ThanhMach st={st} />
      <LuongMau t={t} st={st} />
      <HatLdlNoiBat t={t} />
      <LdlVao t={t} />
      <BachCauHero t={t} />
      <MangXo t={t} st={st} />
      <CucMau t={t} st={st} />
    </>
  );
};

/* ---------- điểm neo cho nhãn 2D ---------- */
export const neo = {
  ton: () => V3(-8.0, 1.5, -1.4),
  lopLot: () => V3(-7.7, -3.2, -1.2),
  mangXo: (t: number) => {
    const g = Math.max(0.2, trangThai(t).gL);
    return V3(LB.x0 + 0.4 * LB.Px * g, -0.3 * LB.Py * g, -1.6);
  },
  vo: (t: number) => {
    const g = Math.max(0.2, trangThai(t).gL);
    return diemNut(g).add(V3(0, -0.5, 0.2));
  },
  long: () => V3(1.6, -0.5, 0),
  tc: () => V3(-0.8, 3.5, -0.8),
};

/* ---------- máy quay ---------- */
const K = (t: number, e: [number, number, number], n: [number, number, number]) => ({t, mat: V3(...e), nhin: V3(...n)});
/* Mốc máy quay đặt tay theo giờ của bản đọc cũ: dời theo độ lệch đầu cảnh để bám lời đọc hiện tại. */
const CU_BAT_DAU = [0, 6.28, 8.37, 16.08, 22.21, 28.99, 34, 41.4, 49.83, 58.35, 68.37, 76.87, 81.79];
const doiMoc = (t: number) => {
  for (let i = CU_BAT_DAU.length - 1; i >= 0; i--) if (t >= CU_BAT_DAU[i]) return t + S(i + 1) - CU_BAT_DAU[i];
  return t;
};
const Km = (t: number, e: [number, number, number], n: [number, number, number]) => K(doiMoc(t), e, n);
const quanhHero = (t: number, d: [number, number, number], nhin: [number, number, number] = [0, 0, 0]) => {
  const h = ldlHero(t);
  return {t, mat: h.clone().add(V3(...d)), nhin: h.clone().add(V3(...nhin))};
};
const keysMach = memo(() =>
  khoaTuMat([
    // s1: toàn cảnh lát cắt rồi tiến sát thành mạch
    Km(0, [16, 6, 66], [-1, 2, 0]),
    Km(2.6, [11, 4, 52], [-3, 1, 0]),
    Km(5.9, [6, 2, 42], [-6, 0.5, -1]),
    // s2: lao vào lòng mạch
    Km(6.3, [5, 1, 34], [0, 0, 0]),
    Km(7.4, [2.5, -3, 22], [0, 0.5, 0]),
    Km(8.2, [1.5, -8, 14], [1, -5, 0.5]),
    // s3: theo hạt LDL
    quanhHero(8.35, [2.4, -1.5, 9]),
    quanhHero(9.3, [4, 0.8, 7]),
    quanhHero(10.7, [3.6, 0.6, 6.2]),
    quanhHero(11.1, [2.6, 0.2, 5.4]),
    quanhHero(12.4, [5.5, 1.5, 10]),
    quanhHero(13.4, [9, 3, 20], [0, 1, 0]),
    Km(14.6, [8, 4, 36], [0, 2, 0]),
    Km(15.95, [8, 2, 36], [-1, 2, 0]),
    // s4: đến chỗ thành mạch tổn thương
    Km(16.5, [7, 2, 34], [-2, 1, 0]),
    Km(17.7, [0, 1, 26], [-6, 0.5, -1]),
    Km(19.6, [-2, 1, 22], [-7.5, 0.3, -1]),
    Km(21.0, [-3, 0.5, 19], [-8.2, 0.2, -1.2]),
    // s5-s6: cắt ngang lớp lót, LDL lọt vào, bạch cầu đến và nuốt
    Km(22.5, [-3.5, 0.6, 19], [-8.4, 0.3, -1.2]),
    Km(25.3, [-4, 0.8, 18], [-8.5, 0.2, -1.1]),
    Km(27.0, [-3.5, 1, 18.5], [-8.4, 0.3, -1.2]),
    Km(28.9, [-3, 1.5, 19], [-8.6, 0.3, -1.4]),
    Km(30.2, [-3, 1.2, 19], [-8.8, 0.4, -1.4]),
    Km(31.8, [-3.3, 1.2, 20], [-8.8, 0.4, -1.5]),
    Km(33.7, [-2, 1, 21], [-8.2, 0.4, -1.4]),
    // s7: mảng phình lên, vỏ xơ bao ngoài
    Km(34.5, [-1, 1, 24], [-7.5, 0.5, -1.2]),
    Km(36.6, [2, 1, 30], [-5.5, 0.5, -1.2]),
    Km(38.6, [3, 1.5, 36], [-4, 1, -1]),
    Km(40.4, [4, 2.5, 38], [-3, 3, -1]),
    // s8: mảng to dần, lòng mạch hẹp, máu qua khe
    Km(41.7, [3, 1, 44], [-1, 1, 0]),
    Km(43.3, [2, -1, 42], [0, 0, 0]),
    Km(45.0, [1.5, -3, 36], [0.5, -1, 0]),
    Km(46.9, [1.5, 2, 40], [0.3, 2.5, 0]),
    Km(49.2, [3, 3, 42], [-0.5, 3.5, 0]),
    // s9: vỏ nứt, tiểu cầu vá, cục máu đông (máy quay chậm, không giật)
    Km(50.0, [5, 3, 38], [-2, 3.5, -0.5]),
    Km(51.1, [2, 4.5, 22], [-2.7, 4.7, -1.5]),
    Km(52.4, [3, 5, 22], [-2, 4.5, -1]),
    Km(54.2, [3, 3.5, 26], [-0.5, 4, -1]),
    Km(56.2, [5, 3, 34], [0, 3.5, 0]),
    Km(58.1, [6, 3, 42], [0, 3, 0]),
  ]),
);
const keysSach = memo(() => khoaTuMat([K(S(10) - 0.1, [4, 0, 46], [0, 0, 0]), Km(63, [2, -2, 40], [0, 1, 0]), K(S(11) - 0.15, [-2, 0, 42], [-1, 1, 0])]));
const keysCapCuu = memo(() => khoaTuMat([K(S(12) - 0.1, [8, 3, 44], [-1, 3.5, 0]), Km(80, [4, 3.5, 34], [-1, 3.8, -1]), K(S(13) - 0.15, [5, 3.5, 40], [-1, 3.5, 0])]));
const keysKet = memo(() => khoaTuMat([K(S(13) - 0.1, [8, 2, 42], [0, 2, 0]), Km(86, [5, 0, 36], [0, 0, 0]), K(E(13) + 3, [4, -1, 34], [0, 0, 0])]));
export const doanMach = (): DoanMayQuay[] => [
  {from: 0, keys: keysMach()},
  {from: S(10) - 0.1, keys: keysSach()},
  {from: S(12) - 0.1, keys: keysCapCuu()},
  {from: S(13) - 0.1, keys: keysKet()},
];
void T_RACH;
void E;
