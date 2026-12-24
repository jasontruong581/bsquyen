/* s11: phòng xét nghiệm. Giá ống nghiệm máu đã ly tâm (lớp hồng cầu, lớp huyết tương vàng) có hạt mỡ lơ lửng, tế bào lơ lửng phía sau.
   Tờ phiếu xét nghiệm mỡ máu là lớp 2D. Hàm thuần của t. Hình MINH HOẠ. */
import {useMemo} from 'react';
import * as THREE from 'three';
import {DamTheoT, NenMo, OngTrongSuot, khoaTuMat, taoHinhHongCau, taoHinhLDL, taoNgauNhien, themHoaVan, vatLieuTrongSuot, type DoanMayQuay} from '../../src/common/giai-phau';
import {S, E, T} from './moc';

const Y = new THREE.Vector3(0, 1, 0);
const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const randQ = (r: () => number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6.28, r() * 6.28, r() * 6.28));
const memo = <T,>(f: () => T) => {
  let v: T | undefined;
  return () => (v ??= f());
};

const R_ON = 2.2;
const Y_DAY = -1;
const Y_DO = 4.4;
const Y_MAT = 12.6;
const hinhOng = memo(() => {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 16; i++) {
    const a = Math.PI + (Math.PI / 2) * (i / 16);
    pts.push(new THREE.Vector2(Math.max(0.001, R_ON * (1 + Math.cos(a))), Y_DAY + R_ON * Math.sin(a) + R_ON));
  }
  pts.push(new THREE.Vector2(R_ON, 14.2));
  pts.push(new THREE.Vector2(R_ON + 0.2, 14.25));
  return new THREE.LatheGeometry(pts, 56);
});
const HINH_HC = memo(() => taoHinhHongCau(1, 22, 32));
const HINH_LDL = memo(() => taoHinhLDL('ldl42x'));
const ongHemi = memo(() => {
  const g = new THREE.SphereGeometry(R_ON * 0.93, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  g.translate(0, Y_DAY + R_ON, 0);
  return g;
});
const xetData = memo(() => {
  const r = taoNgauNhien('xet42');
  const mk = (n: number, k: number, rr0: number, rr1: number) =>
    Array.from({length: n}, () => ({a: r() * 6.28, rr: rr0 + (rr1 - rr0) * r(), y: -2 + 18 * r(), w: 0.12 + 0.18 * r(), q: randQ(r), k: k * (0.8 + 0.4 * r()), ph: r() * 6.28}));
  return {hc: mk(44, 1.1, 8, 17), ldl: mk(44, 0.7, 8, 18), vang: mk(40, 0.4, 7, 16)};
});

const XET_X = [-4.8, 0, 4.8];
export const XetWorld = ({t}: {t: number}) => {
  const d = xetData();
  const matH = useMemo(() => themHoaVan(new THREE.MeshPhysicalMaterial({color: '#ffffff', roughness: 0.42, clearcoat: 0.4, clearcoatRoughness: 0.35, envMapIntensity: 0.45}), {tanSo: 3.5, bienDo: 0.4, tanSo2: 26, bienDo2: 0.24, gomGhe: 0.5}), []);
  const matL = useMemo(() => themHoaVan(new THREE.MeshPhysicalMaterial({vertexColors: true, roughness: 0.3, clearcoat: 0.8, emissive: new THREE.Color('#FFB830'), emissiveIntensity: 0.22}), {tanSo: 4, bienDo: 0.2, tanSo2: 18, bienDo2: 0.1, gomGhe: 0.2}), []);
  const matV = useMemo(() => new THREE.MeshStandardMaterial({color: '#FFC93C', emissive: new THREE.Color('#FFA020'), emissiveIntensity: 0.4, roughness: 0.35}), []);
  const geoV = useMemo(() => new THREE.IcosahedronGeometry(0.5, 1), []);
  const matRack = useMemo(() => new THREE.MeshStandardMaterial({color: '#2C3E58', roughness: 0.5, metalness: 0.1}), []);
  const red = useMemo(() => themHoaVan(vatLieuTrongSuot({mau: '#9E1E2C', duc: 0.72, vien: 0.92, roughness: 0.3, emissive: '#3A0508', emissiveIntensity: 0.4}), {tanSo: 3, bienDo: 0.3}), []);
  const plasma = useMemo(() => themHoaVan(vatLieuTrongSuot({mau: '#F2B44C', duc: 0.55, vien: 0.85, roughness: 0.25, emissive: '#B06A10', emissiveIntensity: 0.28}), {tanSo: 3, bienDo: 0.25}), []);
  const geoCyl = useMemo(() => new THREE.CylinderGeometry(1, 1, 1, 40, 1, false), []);
  const pm = new THREE.Vector3();
  const fl = (a: {a: number; rr: number; y: number; w: number; ph: number}, tt: number) => pm.set(a.rr * Math.cos(a.a + a.w * tt) * 0.9, a.y + 0.8 * Math.sin(tt * 0.6 + a.ph), -(Math.abs(a.rr * Math.sin(a.a + a.w * tt)) + 6));
  return (
    <>
      <NenMo t={t} tren="#3E5A8E" giua="#243658" duoi="#0E1424" xa={44} so={130} hat={140} hatGiong="xet42" mau={['#4A6AA8', '#6A86C0', '#2E4678', '#8CA4D8', '#364E88']} mauHat={['#DDE8FF', '#B8CCF2', '#EAF1FF']} />
      <mesh position={[0, -3.6, 0]} material={matRack}>
        <boxGeometry args={[18, 1.2, 9]} />
      </mesh>
      <mesh position={[0, -2.1, 0]} material={matRack}>
        <boxGeometry args={[18, 0.4, 9]} />
      </mesh>
      {XET_X.map((x, k) => (
        <group key={k} position={[x, 0, 0]} scale={0.98}>
          <OngTrongSuot geometry={hinhOng()} mau="#CFE6FF" duc={0.07} vien={0.55} roughness={0.08} order={8} />
          <mesh geometry={geoCyl} material={red} position={[0, (Y_DAY + R_ON + Y_DO) / 2, 0]} scale={[2.18, Y_DO - Y_DAY - R_ON, 2.18]} renderOrder={4} />
          <mesh geometry={geoCyl} material={plasma} position={[0, (Y_DO + Y_MAT) / 2, 0]} scale={[2.18, Y_MAT - Y_DO, 2.18]} renderOrder={4} />
          <mesh geometry={ongHemi()} material={red} renderOrder={4} />
        </group>
      ))}
      {/* hạt mỡ vàng nhỏ lơ lửng trong lớp huyết tương của mỗi ống */}
      <DamTheoT
        so={XET_X.length * 26}
        geometry={geoV}
        vatLieu={matV}
        t={t}
        tinh={(i, tt, m) => {
          const k = Math.floor(i / 26);
          const rr = taoNgauNhien(`xv${i}`);
          const ph = rr() * 6.28;
          const a = rr() * 6.28;
          const rad = 1.5 * Math.sqrt(rr());
          const y = Y_DO + 0.6 + (Y_MAT - Y_DO - 1.2) * ((rr() + 0.04 * tt * (0.5 + rr())) % 1);
          m.compose(V3(XET_X[k] * 0.98 + rad * Math.cos(a + 0.3 * tt), y, rad * Math.sin(a + 0.3 * tt)), new THREE.Quaternion(), V3(0.3 + 0.2 * Math.sin(ph), 0.3, 0.3).multiplyScalar(0.7));
        }}
      />
      <DamTheoT so={d.hc.length} geometry={HINH_HC()} vatLieu={matH} t={t} mau={['#A81B2E', '#BC2A3A', '#98182A', '#B02634']} tinh={(i, tt, m) => {
        const a = d.hc[i];
        fl(a, tt);
        m.compose(pm, new THREE.Quaternion().setFromAxisAngle(Y, tt * 0.6 + a.ph).multiply(a.q), V3(a.k, a.k, a.k));
      }} />
      <DamTheoT so={d.ldl.length} geometry={HINH_LDL()} vatLieu={matL} t={t} tinh={(i, tt, m) => {
        const a = d.ldl[i];
        fl(a, tt);
        m.compose(pm, a.q, V3(a.k * 1.0, a.k * 1.0, a.k * 1.0));
      }} />
      <DamTheoT so={d.vang.length} geometry={geoV} vatLieu={matV} t={t} tinh={(i, tt, m) => {
        const a = d.vang[i];
        fl(a, tt);
        m.compose(pm, a.q, V3(a.k * 0.9, a.k * 0.9, a.k * 0.9));
      }} />
    </>
  );
};

const K = (t: number, e: [number, number, number], n: [number, number, number]) => ({t, mat: V3(...e), nhin: V3(...n)});
const xetKeys = memo(() =>
  khoaTuMat([
    K(S(11) - 0.1, [9, 6, 46], [0, 5.5, 0]),
    K(T.xet + 0.6, [5, 7, 43], [0, 6, 0]),
    K(T.bacsi, [-4, 8, 44], [0, 5.5, 0]),
    K(T.thuoc + 0.3, [-7, 8, 44], [0, 5.5, 0]),
    K(S(12) - 0.05, [-8, 7, 44], [0, 5.5, 0]),
  ]),
);
export const doanXet = (): DoanMayQuay[] => [{from: S(11) - 0.1, keys: xetKeys()}];
void E;
