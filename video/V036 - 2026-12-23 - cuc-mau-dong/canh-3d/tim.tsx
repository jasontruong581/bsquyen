/* Trái tim vẽ bằng code (đơn vị cm, nhìn từ phía trước, +X là bên trái người bệnh, mỏm tim chúc xuống và sang +X):
   tâm thất trái/phải, tâm nhĩ phải, tâm nhĩ trái và tiểu nhĩ trái (trong mờ để thấy máu bên trong), động mạch chủ, thân động mạch phổi,
   tĩnh mạch chủ trên, hai nhánh động mạch vành. Nơi hay hình thành cục máu khi rung nhĩ là tiểu nhĩ trái (đúng giải phẫu).
   - TimWorld (s10): tim đập không đều, hai tâm nhĩ rung bần bật, máu xoáy rồi ứ lại trong tiểu nhĩ, cục máu hình thành;
   - Tim (dùng ở s11): trái tim nhỏ đập đều trong sơ đồ cơ thể. Tế bào và cục máu không có mắt hay mặt. */
import {useMemo} from 'react';
import * as THREE from 'three';
import {S, T, sm, clamp01} from './moc';
import {Clot, GEO, makeDist, wet, type ClotSpec, type Mats} from './te-bao';
import {mulberry} from './hinh';

const tube = (pts: number[][], r: number, seg = 40, radial = 12) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), seg, r, radial, false);

const HEART_GEO = {
  sphere: new THREE.SphereGeometry(1, 32, 24),
  aorta: tube([[-0.3, 2.6, 0.2], [-0.3, 6.0, 0.1], [0.9, 7.8, -0.4], [2.7, 7.4, -1.2], [3.3, 5.2, -1.6], [3.3, 1.8, -1.9]], 0.95),
  aortaA: tube([[0.6, 8.0, -0.4], [0.7, 9.4, -0.3]], 0.38, 8, 8),
  aortaB: tube([[1.5, 7.9, -0.6], [2.0, 9.1, -0.9]], 0.36, 8, 8),
  trunk: tube([[-1.0, 2.9, 1.7], [-0.7, 5.0, 1.6], [0.3, 6.4, 0.8], [1.6, 6.9, -0.2]], 0.8, 24),
  stubL: tube([[1.4, 6.9, -0.2], [3.6, 6.9, -1.4]], 0.6, 8, 8),
  stubR: tube([[0.3, 6.5, 0.5], [-1.6, 7.0, -1.2], [-3.4, 6.6, -1.8]], 0.55, 10, 8),
  svc: tube([[-3.9, 8.4, 0.1], [-3.8, 3.8, 0.2]], 0.78, 10, 12),
  lad: tube([[0.7, 3.3, 1.5], [0.4, 1.2, 2.4], [1.1, -1.6, 2.7], [2.6, -4.4, 1.5]], 0.15, 24, 6),
  rca: tube([[-0.8, 3.3, 1.5], [-3.0, 2.4, 1.9], [-4.3, -0.4, 1.8], [-3.7, -3.4, 1.5]], 0.15, 24, 6),
};

/** Tiểu nhĩ trái: tâm, trục dọc (hướng ra đầu mút), góc nghiêng quanh Z */
export const LAA_C = new THREE.Vector3(3.4, 3.2, 0.1);
const LAA_ROT = 0.5;
const LAA_AXIS = new THREE.Vector3(-Math.sin(LAA_ROT), Math.cos(LAA_ROT), 0);

const LAA_SPEC: ClotSpec = {
  anchor: [LAA_C.x + LAA_AXIS.x * 1.15, LAA_C.y + LAA_AXIS.y * 1.15, 0.05],
  tx: [Math.cos(LAA_ROT), Math.sin(LAA_ROT), 0],
  nrm: [-LAA_AXIS.x, -LAA_AXIS.y, 0],
  bt: [0, 0, 1],
  rx: 0.5, ry: 0.65, rz: 0.4,
  nPlt: 20, nRbc: 9, nFib: 46, nDecoy: 0,
  appear: T.u, spike: [T.tao - 0.3, T.tao + 0.2], stick: [T.tao + 0.1, T.tao + 1.0], fib: [T.tao + 0.45, T.tao + 1.2], rbc: [T.tao + 0.4, T.tao + 1.1],
  speed: 1.0, lead: 0.9, seed: 3, size: 0.62,
};

/** Nhịp đập không đều của s10: các thời điểm (giây từ đầu cảnh) và biên độ */
const BEATS: [number, number][] = [[0.1, 1], [0.62, 0.7], [1.2, 1], [1.5, 0.6], [2.3, 1], [2.75, 0.65], [3.4, 0.9]];
const beat = (t: number) => {
  let s = 0;
  for (const [b, a] of BEATS) s += a * Math.exp(-(((t - (S(10) + b)) / 0.1) ** 2));
  return Math.min(1.2, s);
};
const regularBeat = (t: number) => {
  const ph = (t * 1.25) % 1;
  return Math.exp(-(((ph - 0.12) / 0.09) ** 2)) + 0.5 * Math.exp(-(((ph - 0.35) / 0.1) ** 2));
};

const useHeartMats = () =>
  useMemo(
    () => ({
      muscle: wet('#C23B4B', {roughness: 0.45, emissive: new THREE.Color('#5A0A16'), emissiveIntensity: 0.4}),
      atrium: wet('#D8707C', {roughness: 0.4, emissive: new THREE.Color('#6A1626'), emissiveIntensity: 0.35, transparent: true, opacity: 0.92}),
      atriumGlass: wet('#E88C98', {roughness: 0.25, emissive: new THREE.Color('#7A1A2C'), emissiveIntensity: 0.3, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.DoubleSide}),
      artery: wet('#DC3A42', {roughness: 0.35, emissive: new THREE.Color('#7A0F18'), emissiveIntensity: 0.5}),
      vein: wet('#5877D6', {roughness: 0.35, emissive: new THREE.Color('#1B2E7A'), emissiveIntensity: 0.45}),
      coronary: wet('#FF4A4A', {roughness: 0.3, emissive: new THREE.Color('#B01822'), emissiveIntensity: 0.8}),
    }),
    [],
  );

type HeartProps = {quiver?: number; pulse: number; glass?: boolean};
const HeartBody = ({quiver = 0, pulse, glass = false}: HeartProps) => {
  const m = useHeartMats();
  const G = HEART_GEO;
  const v = 1 + 0.06 * pulse;
  return (
    <group>
      <mesh geometry={G.sphere} material={m.muscle} position={[1.3, -1.6, -0.5]} scale={[3.1 * v, 4.4 * v, 2.7 * v]} rotation={[0, 0, 0.4]} />
      <mesh geometry={G.sphere} material={m.muscle} position={[-1.4, -1.2, 1.2]} scale={[2.8 * v, 3.9 * v, 2.3 * v]} rotation={[0, 0, 0.3]} />
      <mesh geometry={G.sphere} material={m.atrium} position={[-3.7, 2.4, 0.3]} scale={[1.9 * (1 + quiver), 2.5 * (1 + quiver * 0.8), 1.8 * (1 + quiver)]} />
      <mesh geometry={G.sphere} material={glass ? m.atriumGlass : m.atrium} position={[1.1, 3.0, -1.9]} scale={[2.7 * (1 + quiver), 1.9 * (1 - quiver * 0.7), 2.0 * (1 + quiver)]} renderOrder={glass ? 8 : 0} />
      <mesh geometry={G.sphere} material={glass ? m.atriumGlass : m.atrium} position={LAA_C} scale={[1.15 * (1 + quiver * 1.2), 1.7 * (1 - quiver * 0.8), 0.9 * (1 + quiver)]} rotation={[0, 0, LAA_ROT]} renderOrder={glass ? 8 : 0} />
      <mesh geometry={G.aorta} material={m.artery} />
      <mesh geometry={G.aortaA} material={m.artery} />
      <mesh geometry={G.aortaB} material={m.artery} />
      <mesh geometry={G.trunk} material={m.vein} />
      <mesh geometry={G.stubL} material={m.vein} />
      <mesh geometry={G.stubR} material={m.vein} />
      <mesh geometry={G.svc} material={m.vein} />
      <mesh geometry={G.lad} material={m.coronary} />
      <mesh geometry={G.rca} material={m.coronary} />
    </group>
  );
};

/** Hạt máu quay xoáy trong tiểu nhĩ rồi chậm dần, ứ lại */
const SW_N = 30;
const SWIRL = (() => {
  const r = mulberry(19);
  return Array.from({length: SW_N}, () => ({a: r() * 6.28, w: 1.2 + r() * 2.2, rr: 0.35 + r() * 0.65, ph: r() * 6.28, s: 0.8 + r() * 0.4}));
})();
export const swirlSlow = (t: number) => 1 - 0.85 * sm(t, T.u, 1.4);
const SW_DIST = makeDist(swirlSlow, 70);
const Swirl = ({t, mats}: {t: number; mats: Mats}) => {
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(GEO.rbc, mats.rbc, SW_N);
    m.frustumCulled = false;
    m.renderOrder = 6;
    return m;
  }, [mats]);
  const o = new THREE.Object3D();
  const d = SW_DIST(t);
  const phase = (w: number) => w * d;
  const vis = sm(t, S(10) + 0.2, 0.5);
  SWIRL.forEach((c, i) => {
    const a = c.a + phase(c.w);
    const rr = c.rr * (0.55 + 0.45 * swirlSlow(t));
    // elip trong khoang tiểu nhĩ nghiêng LAA_ROT; ít chen vào chỗ cục máu
    const lx = Math.cos(a) * 0.78 * rr;
    const ly = Math.sin(a * 0.9 + c.ph) * 1.2 * rr;
    const lz = Math.sin(a) * 0.55 * rr;
    const cs = Math.cos(LAA_ROT);
    const sn = Math.sin(LAA_ROT);
    o.position.set(LAA_C.x + lx * cs - ly * sn, LAA_C.y + lx * sn + ly * cs, LAA_C.z + lz);
    o.rotation.set(a, c.ph, a * 0.5);
    o.scale.setScalar(0.2 * c.s * vis);
    o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  return <primitive object={mesh} />;
};

export const TimWorld = ({t, mats}: {t: number; mats: Mats}) => {
  const k = clamp01((t - S(10)) / 0.3);
  // tâm nhĩ rung bần bật (tần số cao, không đều), mạnh lên từ "đập không đều"
  const q = 0.04 * k * (Math.sin(t * 41) + 0.8 * Math.sin(t * 63 + 1.3) + 0.6 * Math.sin(t * 89 + 2.1)) * 0.55;
  return (
    <group>
      <HeartBody quiver={q} pulse={beat(t)} glass />
      <Swirl t={t} mats={mats} />
      <Clot t={t} spec={LAA_SPEC} mats={mats} />
    </group>
  );
};

/** Tim nhỏ đập đều trong sơ đồ cơ thể (s11) */
export const Tim = ({t}: {t: number}) => <HeartBody pulse={regularBeat(t)} />;

/** Điểm neo cho nhãn "Rung nhĩ": tiểu nhĩ trái */
export const timAnchor = () => LAA_C.clone();
