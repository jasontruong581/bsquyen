/* Người cách điệu (khối trong mờ như kính, không mặt) và các cảnh có người:
   - NguoiMayBay (s9): ngồi yên trên ghế máy bay, đồng hồ quay nhanh "bay hơn bốn tiếng", cửa sổ có mây trôi;
   - ChanWorld (s9): lát cắt cẳng chân, tĩnh mạch sâu, máu chảy chậm lại, cục máu hình thành ở chỗ van;
   - DiBoWorld (s13): ngồi → đứng dậy đi lại → ngồi co duỗi chân → đi tiếp; bắp chân bóp, máu chảy lên theo tĩnh mạch nhanh khi cử động;
   - TroiWorld (s14): nền hồng cầu trôi chậm. Đơn vị dm (cao khoảng 17), người nhìn nghiêng quay mặt về +X. */
import {useMemo} from 'react';
import * as THREE from 'three';
import {Clot, Flow, GEO, makeDist, wet, type ClotSpec, type Mats} from './te-bao';
import {S, T, E, keyed, sm, win, clamp01} from './moc';

const Y = new THREE.Vector3(0, 1, 0);
const tmpV = new THREE.Vector3();

/** Đoạn thân/chi: hình trụ nối a→b có hai đầu tròn */
const Seg = ({a, b, r, mat, ro = 2}: {a: THREE.Vector3; b: THREE.Vector3; r: number; mat: THREE.Material; ro?: number}) => {
  const d = tmpV.subVectors(b, a);
  const len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(Y, d.clone().normalize());
  return (
    <group>
      <mesh geometry={GEO.cylinder} material={mat} position={a} quaternion={q} scale={[r, len, r]} renderOrder={ro} />
      <mesh geometry={GEO.sphere} material={mat} position={a} scale={r} renderOrder={ro} />
      <mesh geometry={GEO.sphere} material={mat} position={b} scale={r} renderOrder={ro} />
    </group>
  );
};

const useBodyMats = () =>
  useMemo(
    () => ({
      glass: wet('#7FD0C8', {roughness: 0.2, transparent: true, opacity: 0.34, depthWrite: false, emissive: new THREE.Color('#1F6E68'), emissiveIntensity: 0.4}),
      solid: wet('#5BB7AE', {roughness: 0.35, emissive: new THREE.Color('#145A55'), emissiveIntensity: 0.4}),
      muscle: wet('#D4505E', {roughness: 0.4, emissive: new THREE.Color('#7A1626'), emissiveIntensity: 0.6, transparent: true, opacity: 0.92}),
      vein: wet('#5B75E0', {roughness: 0.3, emissive: new THREE.Color('#1E3585'), emissiveIntensity: 0.55}),
      chair: wet('#3C4A66', {roughness: 0.6, clearcoat: 0.3}),
      floor: new THREE.MeshStandardMaterial({color: '#1E2A44', roughness: 0.8}),
      tick: new THREE.MeshBasicMaterial({color: '#6F82B0', transparent: true, opacity: 0.7}),
      skyWin: new THREE.MeshBasicMaterial({color: '#8CCBF5'}),
      frame: wet('#2C3650', {roughness: 0.5}),
      cloud: new THREE.MeshBasicMaterial({color: '#FFFFFF', transparent: true, opacity: 0.85, depthWrite: false}),
      clockFace: new THREE.MeshBasicMaterial({color: '#F4F6FA'}),
      hand: new THREE.MeshBasicMaterial({color: '#E6392F'}),
      blood: new THREE.MeshBasicMaterial({color: '#8E1F3A'}),
    }),
    [],
  );

/* ---------- dáng người (2D trong mặt phẳng XY, hai chân lệch nhau ở trục Z) ---------- */
const L1 = 4.3; // đùi
const L2 = 4.2; // cẳng chân
export type Dang = {sit: number; walk: number; phase: number; pump: number};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
type Chi = {hip: THREE.Vector3; knee: THREE.Vector3; ankle: THREE.Vector3; toe: THREE.Vector3};
const leg = (hipPos: THREE.Vector3, d: Dang, ph: number, z: number): Chi => {
  const walkH = 0.5 * Math.sin(ph) * d.walk;
  const walkK = (0.12 + 0.8 * Math.max(0, Math.cos(ph)) ** 2) * d.walk;
  // ngồi co duỗi chân: gối duỗi ra rồi gập lại
  const pumpK = 1.57 - 0.75 * (0.5 + 0.5 * Math.sin(d.pump * 9));
  const h = lerp(walkH, 1.5, d.sit);
  const k = lerp(walkK, d.pump > 0 ? pumpK : 1.5, d.sit);
  const hip = new THREE.Vector3(hipPos.x, hipPos.y, z);
  const knee = hip.clone().add(new THREE.Vector3(Math.sin(h) * L1, -Math.cos(h) * L1, 0));
  const a2 = h - k;
  const ankle = knee.clone().add(new THREE.Vector3(Math.sin(a2) * L2, -Math.cos(a2) * L2, 0));
  const toe = ankle.clone().add(new THREE.Vector3(1.4, -0.35, 0));
  return {hip, knee, ankle, toe};
};
const hipAt = (d: Dang) => new THREE.Vector3(lerp(0, -0.3, d.sit), lerp(9.25 - 0.18 * Math.abs(Math.sin(d.phase)) * d.walk, 4.95, d.sit), 0);

const Nguoi = ({d, mats, showInside = false, solid = false, t = 0}: {d: Dang; mats: ReturnType<typeof useBodyMats>; showInside?: boolean; solid?: boolean; t?: number}) => {
  const hip = hipAt(d);
  const mat = solid ? mats.solid : mats.glass;
  const lean = lerp(0.04, 0.12, d.sit);
  const sh = hip.clone().add(new THREE.Vector3(-Math.sin(lean) * 5.2, Math.cos(lean) * 5.2, 0));
  const head = sh.clone().add(new THREE.Vector3(-0.0, 2.6, 0));
  const near = leg(hip, d, d.phase, 0.7);
  const far = leg(hip, d, d.phase + Math.PI, -0.7);
  const arm = (ph: number, z: number) => {
    const ua = lerp(0.55 * Math.sin(ph + Math.PI) * d.walk, 0.2, d.sit);
    const ef = lerp(0.5, 1.3, d.sit);
    const elbow = sh.clone().add(new THREE.Vector3(Math.sin(ua) * 3.0, -Math.cos(ua) * 3.0, z));
    const fa = ua + ef;
    const hand = elbow.clone().add(new THREE.Vector3(Math.sin(fa) * 2.8, -Math.cos(fa) * 2.8, 0));
    return {elbow, hand, sh: sh.clone().setZ(z)};
  };
  const aN = arm(d.phase, 1.7);
  const aF = arm(d.phase + Math.PI, -1.7);
  // bắp chân: hình bầu dục sau cẳng chân, bóp lại khi chân chống xuống đất hoặc khi co duỗi
  const contract = d.sit > 0.5 ? (d.pump > 0 ? 0.5 + 0.5 * Math.sin(d.pump * 9 + 1.4) : 0) : d.walk * Math.max(0, -Math.cos(d.phase));
  const calfC = near.knee.clone().lerp(near.ankle, 0.38);
  const dir = tmpV.subVectors(near.ankle, near.knee).clone().normalize();
  const back = new THREE.Vector3(-dir.y, dir.x, 0).multiplyScalar(dir.y < 0 ? -1 : 1);
  const calfQ = new THREE.Quaternion().setFromUnitVectors(Y, dir);
  return (
    <group>
      {/* thân và đầu */}
      <Seg a={hip.clone().add(new THREE.Vector3(0, 0.2, 0))} b={sh} r={1.55} mat={mat} />
      <mesh geometry={GEO.sphere} material={mat} position={head} scale={1.2} renderOrder={2} />
      <Seg a={sh} b={head.clone().add(new THREE.Vector3(0, -0.8, 0))} r={0.5} mat={mat} />
      {/* chân gần và xa */}
      {[far, near].map((c, i) => (
        <group key={i}>
          <Seg a={c.hip} b={c.knee} r={0.95} mat={mat} />
          <Seg a={c.knee} b={c.ankle} r={0.74} mat={mat} />
          <Seg a={c.ankle} b={c.toe} r={0.42} mat={mat} />
        </group>
      ))}
      {/* tay */}
      {[aF, aN].map((a, i) => (
        <group key={i}>
          <Seg a={a.sh} b={a.elbow} r={0.55} mat={mat} />
          <Seg a={a.elbow} b={a.hand} r={0.46} mat={mat} />
        </group>
      ))}
      {showInside && (
        <>
          <mesh geometry={GEO.sphere} material={mats.muscle} position={calfC.clone().addScaledVector(back, 0.3).setZ(0.7)} quaternion={calfQ} scale={[0.62 * (1 - 0.15 * contract), 1.75 * (1 + 0.25 * contract), 0.62 * (1 + 0.1 * contract)]} renderOrder={3} />
          <VeinLine near={near} t={t} mats={mats} d={d} />
        </>
      )}
    </group>
  );
};

/** Tĩnh mạch sâu của chân gần: đường gấp khúc cổ chân → gối → háng, hạt máu chảy lên */
const VEIN_N = 16;
const actAt = (t: number) => keyed(t, [[S(13), 0.05], [T.dung + 0.3, 0.05], [T.di, 1], [T.khiNgoi, 1], [T.khiNgoi + 0.5, 0.2], [T.co13, 0.7], [T.giu13 - 0.1, 0.7], [T.giu13 + 0.5, 1], [999, 1]]);
const veinDist = makeDist((t) => 0.12 + 1.1 * actAt(t), 100);
const VeinLine = ({near, t, mats, d}: {near: Chi; t: number; mats: ReturnType<typeof useBodyMats>; d: Dang}) => {
  const pts = [near.ankle.clone().add(new THREE.Vector3(-0.35, 0.3, -0.1)), near.knee.clone().add(new THREE.Vector3(-0.4, 0, -0.1)), near.hip.clone().add(new THREE.Vector3(-0.2, 0.4, -0.1))];
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(GEO.rbc, mats.blood, VEIN_N);
    m.frustumCulled = false;
    m.renderOrder = 4;
    return m;
  }, [mats]);
  const o = new THREE.Object3D();
  const total = pts[0].distanceTo(pts[1]) + pts[1].distanceTo(pts[2]);
  const l1 = pts[0].distanceTo(pts[1]);
  const D = veinDist(t);
  for (let i = 0; i < VEIN_N; i++) {
    const u = (((i / VEIN_N + D / 10) % 1) + 1) % 1;
    const s = u * total;
    if (s < l1) o.position.lerpVectors(pts[0], pts[1], s / l1);
    else o.position.lerpVectors(pts[1], pts[2], (s - l1) / (total - l1));
    o.rotation.set(i, t * 2, 0);
    o.scale.setScalar(0.3);
    o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
  void d;
  return (
    <>
      <Seg a={pts[0]} b={pts[1]} r={0.14} mat={mats.vein} ro={3} />
      <Seg a={pts[1]} b={pts[2]} r={0.14} mat={mats.vein} ro={3} />
      <primitive object={mesh} />
    </>
  );
};

/* ---------- s13: đứng dậy đi lại, ngồi co duỗi chân ---------- */
export const dangAt = (t: number): Dang => ({
  sit: keyed(t, [[0, 1], [T.dung - 0.15, 1], [T.dung + 0.6, 0], [T.khiNgoi - 0.05, 0], [T.khiNgoi + 0.6, 1], [T.giu13 - 0.3, 1], [T.giu13 + 0.5, 0]]),
  walk: keyed(t, [[0, 0], [T.dung + 0.4, 0], [T.di + 0.2, 1], [T.khiNgoi - 0.1, 1], [T.khiNgoi + 0.4, 0], [T.giu13 + 0.3, 0], [T.giu13 + 0.9, 1]]),
  phase: t * 7.2,
  pump: win(t, T.co13 - 0.15, T.giu13 - 0.1, 0.25) > 0.01 ? Math.max(0.0001, t - T.co13 + 0.4) : 0,
});
export const DiBoWorld = ({t, mats}: {t: number; mats: Mats}) => {
  const b = useBodyMats();
  const d = dangAt(t);
  const scroll = (t * 5.4 * d.walk * 0 + t * 3.0) % 4;
  const walking = d.walk;
  void mats;
  return (
    <group>
      <mesh position={[3, -0.25, 0]} scale={[46, 0.5, 8]} material={b.floor}>
        <boxGeometry args={[1, 1, 1]} />
      </mesh>
      {Array.from({length: 14}, (_, i) => {
        const x = ((i * 4 - scroll * walking * 4 * 1 + 200) % 56) - 24;
        return <mesh key={i} position={[x, 0.01, 3.6]} scale={[1.6, 0.05, 0.12]} material={b.tick}><boxGeometry args={[1, 1, 1]} /></mesh>;
      })}
      <group position={[-1.7, 0, -0.2]}>
        <mesh position={[0, 2.9, 0]} scale={[3.6, 0.55, 3.8]} material={b.chair}><boxGeometry args={[1, 1, 1]} /></mesh>
        <mesh position={[-1.55, 5.6, 0]} scale={[0.5, 5.5, 3.8]} material={b.chair}><boxGeometry args={[1, 1, 1]} /></mesh>
        <mesh position={[0.8, 1.35, 0]} scale={[0.35, 2.7, 0.35]} material={b.chair}><boxGeometry args={[1, 1, 1]} /></mesh>
        <mesh position={[-0.9, 1.35, 0]} scale={[0.35, 2.7, 0.35]} material={b.chair}><boxGeometry args={[1, 1, 1]} /></mesh>
      </group>
      <Nguoi d={d} mats={b} showInside t={t} />
    </group>
  );
};

/* ---------- s9: ghế máy bay ---------- */
export const MayBayWorld = ({t}: {t: number; mats?: Mats}) => {
  const b = useBodyMats();
  const d: Dang = {sit: 1, walk: 0, phase: 0, pump: 0};
  const clock = (t - S(9)) * 2.6;
  return (
    <group>
      {/* sàn, vách cabin, cửa sổ */}
      <mesh position={[0, -0.3, 0]} scale={[26, 0.5, 9]} material={b.floor}><boxGeometry args={[1, 1, 1]} /></mesh>
      <mesh position={[0, 8, -4.6]} scale={[30, 22, 0.4]} material={b.chair}><boxGeometry args={[1, 1, 1]} /></mesh>
      <mesh position={[3.4, 9.4, -4.3]} scale={[4.4, 5.6, 0.3]} material={b.frame}><boxGeometry args={[1, 1, 1]} /></mesh>
      <mesh position={[3.4, 9.4, -4.1]} scale={[3.5, 4.7, 0.1]} material={b.skyWin}><boxGeometry args={[1, 1, 1]} /></mesh>
      {[0, 1, 2].map((i) => {
        const x = 3.4 + 1.5 - ((((t * 0.5 + i * 0.7) % 2.1) + 2.1) % 2.1) * 1.6;
        return <mesh key={i} position={[x, 9.0 + i * 0.9, -4.0]} scale={[0.75, 0.32, 0.1]} material={b.cloud}><sphereGeometry args={[1, 14, 10]} /></mesh>;
      })}
      {/* ghế người ngồi và lưng ghế phía trước */}
      <mesh position={[-0.2, 3.7, 0]} scale={[3.8, 0.6, 3.6]} material={b.chair}><boxGeometry args={[1, 1, 1]} /></mesh>
      <mesh position={[-2.1, 6.4, 0]} scale={[0.6, 6.2, 3.6]} material={b.chair}><boxGeometry args={[1, 1, 1]} /></mesh>
      <mesh position={[7.4, 6.0, 0]} scale={[0.7, 9.0, 4.0]} material={b.chair}><boxGeometry args={[1, 1, 1]} /></mesh>
      <mesh position={[6.4, 6.9, 0]} scale={[1.4, 0.18, 3.2]} material={b.frame}><boxGeometry args={[1, 1, 1]} /></mesh>
      {/* đồng hồ quay nhanh: bay hơn bốn tiếng */}
      <group position={[-4.6, 11.2, -4.0]}>
        <mesh scale={1.5} rotation={[Math.PI / 2, 0, 0]} material={b.clockFace}><cylinderGeometry args={[1, 1, 0.12, 32]} /></mesh>
        <mesh position={[0, 0, 0.1]} rotation={[0, 0, -clock]} material={b.hand}>
          <boxGeometry args={[0.09, 1.2, 0.05]} />
        </mesh>
        <mesh position={[0, 0, 0.12]} rotation={[0, 0, -clock / 12]} material={b.hand}>
          <boxGeometry args={[0.12, 0.8, 0.05]} />
        </mesh>
      </group>
      <Nguoi d={d} mats={b} solid />
    </group>
  );
};

/* ---------- s9: lát cắt cẳng chân với tĩnh mạch sâu ---------- */
export const CHAN_SPEED = makeDist((t) => 1.5 - 1.36 * sm(t, T.cham, 1.2), 100);
export const CHAN: ClotSpec = {
  anchor: [-0.5, -1.7, -0.25], tx: [0, 1, 0], nrm: [1, 0, 0], bt: [0, 0, 1], rx: 0.85, ry: 0.4, rz: 0.36,
  nPlt: 18, nRbc: 9, nFib: 40, nDecoy: 0,
  appear: T.cham, spike: [T.cham, T.cham + 0.5], stick: [T.cham + 0.75, E(9) - 0.15], fib: [E(9) - 0.7, E(9) + 0.2], rbc: [T.cham + 0.9, E(9) - 0.1],
  speed: 1.0, lead: 0.9, seed: 5, size: 0.8, vein: true,
};
export const CHAN_ANCHOR = new THREE.Vector3(0.0, 4.0, -0.25);
export const ChanWorld = ({t, mats}: {t: number; mats: Mats}) => {
  const b = useBodyMats();
  const zoom = sm(t, T.cham - 0.4, 1.0);
  b.glass.opacity = 0.28 - 0.2 * zoom;
  const flowSpec = useMemo(
    () => ({n: 22, seed: 9, L: 9, dist: (tt: number) => CHAN_SPEED(tt), radius: () => 0.62, R: 0.62, lane: 0.55, size: 0.28, vein: true}),
    [],
  );
  const veinMat = useMemo(() => wet('#6F86E8', {roughness: 0.2, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide, emissive: new THREE.Color('#1C2E8A'), emissiveIntensity: 0.35}), []);
  const flap = useMemo(() => wet('#F4E3D2', {roughness: 0.4, transparent: true, opacity: 0.8, side: THREE.DoubleSide, emissive: new THREE.Color('#8A7A6A'), emissiveIntensity: 0.3}), []);
  return (
    <group>
      <mesh position={[0, 0, 0]} renderOrder={1}>
        <cylinderGeometry args={[3.0, 2.5, 16, 32, 1, true]} />
        <primitive object={b.glass} attach="material" />
      </mesh>
      <mesh geometry={GEO.sphere} material={b.muscle} position={[0.2, 2.8, -1.3]} scale={[2.3, 5.2, 1.5]} renderOrder={2} />
      <mesh geometry={GEO.sphere} material={b.muscle} position={[-0.4, 2.0, -1.2]} scale={[1.7, 4.2, 1.3]} renderOrder={2} />
      <mesh position={[-2.0, 0, 0.2]} renderOrder={2}>
        <cylinderGeometry args={[0.6, 0.7, 15, 14]} />
        <meshStandardMaterial color="#EFE5CF" roughness={0.5} emissive="#8A8070" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, 0, -0.25]} renderOrder={4}>
        <cylinderGeometry args={[0.62, 0.62, 16, 24, 1, true]} />
        <primitive object={veinMat} attach="material" />
      </mesh>
      <mesh position={[1.35, 0, -0.1]} renderOrder={2}>
        <cylinderGeometry args={[0.34, 0.34, 16, 14]} />
        <primitive object={mats.glow} attach="material" />
      </mesh>
      {/* hai lá van trong tĩnh mạch */}
      <mesh position={[0.0, -1.15, -0.25]} rotation={[0.55, 0, 0.35]} material={flap} renderOrder={5}><circleGeometry args={[0.5, 14]} /></mesh>
      <mesh position={[0.0, -1.15, -0.25]} rotation={[-0.55, 0, -0.35]} material={flap} renderOrder={5}><circleGeometry args={[0.5, 14]} /></mesh>
      <group position={[0, 0, -0.25]} rotation={[0, 0, Math.PI / 2]}>
        <Flow t={t} spec={{...flowSpec, vis: () => 1}} mats={mats} />
      </group>
      <group position={[0, 0, 0]}>
        <Clot t={t} spec={CHAN} mats={mats} />
      </group>
    </group>
  );
};

/* ---------- s14: nền hồng cầu trôi chậm ---------- */
export const TroiWorld = ({t, mats}: {t: number; mats: Mats}) => {
  const spec = useMemo(() => ({n: 46, seed: 3, L: 22, dist: makeDist(() => 0.8, 100), radius: () => 7, R: 7, lane: 1, size: 1.3}), []);
  return <Flow t={t} spec={spec} mats={mats} />;
};
void clamp01;
void S;
