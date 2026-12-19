/* Cảnh 3D của V033 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Thứ tự kể: mở đầu bàn tay nằm úp trên bàn (trò gập ngón giữa, nhấc ngón áp út), Bản 1 xương cổ tay, Bản 2 xương bàn tay, Bản 3 xương ngón, Bản 4 ngón cái đối diện,
   Bản 5 gân gấp, Bản 6 gân duỗi (cơ duỗi riêng, dải nối), Bản 7 ống cổ tay và dây thần kinh giữa; rồi cả bàn tay, 27 xương, cơ ở cẳng tay, lưu ý đi khám.
   Thật (BodyParts3D): xương cổ tay, xương bàn tay, xương ngón, xương quay và trụ, dây chằng giữ gân gấp, cơ (kèm gân) gấp và duỗi các ngón. Vẽ bằng code (hình minh hoạ): bàn, dải nối giữa các gân duỗi,
   dây thần kinh giữa, gân duỗi vẽ theo tư thế các ngón ở cảnh trò chơi, các xung sáng chạy dọc gân. */
import {useEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {useParts, useReleaseOnFirstFrame, type Parts} from './mo-hinh';
import {cameraAt, configureCamera} from './may-quay';
import {T, S, E, clamp01, smooth, sm, win} from './moc';
import {BANDS, CHAINS, NERVE_TRUNK, EDGE_ED, bandCurve, centerOf, curve, nerveBranch, palmNormal, solveHand, toHand, tipOf, type FingerId, type V3} from './hinh';
import {
  BONES, CARPALS, METAS, PHALANGES, PROXIMAL_ROW, TABLE_Y, bandsAt, boneAt, branchAt, extEdAt, extIndexAt, extLittleAt, extThumbAt, flexAt, forearmAt, forearmLen, groupTintAt, liftAt, nerveAt, poseAt,
  pulseY, retinaculumAt, rootAt, rowTintAt, tableAt, trunkAt,
} from './trang-thai';

const Env = () => {
  const {gl, scene} = useThree();
  const env = useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
    return tex;
  }, [gl]);
  useEffect(() => {
    gl.localClippingEnabled = true;
    scene.environment = env;
    scene.environmentIntensity = 0.55;
    return () => {
      scene.environment = null;
    };
  }, [gl, scene, env]);
  return null;
};

const camBasis = new THREE.PerspectiveCamera();
const Lights = ({t}: {t: number}) => {
  const c = cameraAt(t);
  configureCamera(camBasis, t);
  const m = camBasis.matrixWorld;
  const right = new THREE.Vector3().setFromMatrixColumn(m, 0);
  const up = new THREE.Vector3().setFromMatrixColumn(m, 1);
  const toCam = c.eye.clone().sub(c.target).normalize();
  const k = Math.max(0.02, c.d / 15);
  const at = (r: number, u: number, f: number) => c.target.clone().addScaledVector(right, r * k).addScaledVector(up, u * k).addScaledVector(toCam, f * k);
  return (
    <>
      <directionalLight position={at(-5, 7, 10)} intensity={1.7} color="#FFF3E2" />
      <directionalLight position={at(7, -1, 6)} intensity={0.8} color="#9CC8FF" />
      <directionalLight position={at(2, 4, -10)} intensity={1.5} color="#8FD0FF" />
    </>
  );
};

/* ---------- vật liệu ---------- */
const phys = (color: string, o: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({color, roughness: 0.42, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.32, envMapIntensity: 0.9, side: THREE.DoubleSide, ...o});

const IVORY = new THREE.Color('#F0E6D0');
const AMBER = new THREE.Color('#F5A83A');
const TEAL = new THREE.Color('#3FB8DA');
const GREEN = new THREE.Color('#79D66B');
const planeForearm = new THREE.Plane(new THREE.Vector3(0, 1, 0), 7);
const sliceA = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const sliceB = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);

const makeMats = () => {
  const bones: Record<string, THREE.MeshPhysicalMaterial> = {};
  for (const n of BONES) bones[n] = phys('#F0E6D0', {roughness: 0.5, clearcoat: 0.25, transparent: true});
  const mk = (c: string, o: Partial<THREE.MeshPhysicalMaterialParameters> = {}) => phys(c, {roughness: 0.38, clearcoat: 0.6, transparent: true, depthWrite: false, ...o});
  return {
    bones,
    forearm: phys('#E6DAC0', {roughness: 0.55, clearcoat: 0.2, transparent: true, clippingPlanes: [planeForearm]}),
    fds: mk('#E5604F'),
    fdp: mk('#C23C5E'),
    fpl: mk('#FF9A8A'),
    ed: mk('#F2A33A'),
    ei: mk('#6FE0A6', {emissive: new THREE.Color('#28A86A'), emissiveIntensity: 0.25}),
    edm: mk('#A98BFF', {emissive: new THREE.Color('#6A4FD8'), emissiveIntensity: 0.25}),
    other: mk('#D9A066'),
    ret: mk('#5FD0C5', {emissive: new THREE.Color('#1B8F86'), emissiveIntensity: 0.2}),
    nerve: new THREE.MeshPhysicalMaterial({color: '#FFE14D', emissive: new THREE.Color('#FFC400'), emissiveIntensity: 0.55, roughness: 0.3, clearcoat: 0.8, transparent: true}),
    tendon: new THREE.MeshPhysicalMaterial({color: '#F5D7A0', roughness: 0.35, clearcoat: 0.6, transparent: true}),
    tendonHi: new THREE.MeshPhysicalMaterial({color: '#FFB347', emissive: new THREE.Color('#FF8A1F'), emissiveIntensity: 0.55, roughness: 0.3, transparent: true}),
    band: new THREE.MeshPhysicalMaterial({color: '#C6F23C', emissive: new THREE.Color('#8BC300'), emissiveIntensity: 0.7, roughness: 0.3, transparent: true}),
    table: new THREE.MeshPhysicalMaterial({color: '#2D7791', roughness: 0.6, clearcoat: 0.2, transparent: true}),
    shadow: new THREE.MeshBasicMaterial({color: '#02121c', transparent: true, depthWrite: false}),
    pulse: new THREE.MeshBasicMaterial({color: '#FFF3B8', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, clippingPlanes: [sliceA, sliceB]}),
    glow: new THREE.MeshBasicMaterial({color: '#FFE14D', transparent: true, depthTest: false, depthWrite: false}),
    pad: new THREE.MeshBasicMaterial({color: '#FFF27A', transparent: true, depthTest: false, depthWrite: false}),
  };
};
type Mats = ReturnType<typeof makeMats>;

const setOpacity = (mat: THREE.Material, opacity: number, base = 1) => {
  const tr = true;
  if (mat.transparent !== tr) {
    mat.transparent = tr;
    mat.needsUpdate = true;
  }
  mat.opacity = opacity * base;
  mat.depthWrite = opacity * base > 0.97 && !(mat as THREE.MeshPhysicalMaterial).userData.noDepth;
};

/* ---------- xương: đặt từng xương theo tư thế các ngón, hiện dần có phóng nhẹ ---------- */
type Pl = {R: THREE.Quaternion; P: THREE.Vector3; pivot: THREE.Vector3; center: THREE.Vector3};
const placeAll = (t: number) => {
  const hand = solveHand(poseAt(t));
  const map = new Map<string, Pl>();
  for (const n of CARPALS) {
    const c = centerOf(n);
    map.set(n, {R: new THREE.Quaternion(), P: c, pivot: c, center: c});
  }
  for (const f of [1, 2, 3, 4, 5] as FingerId[]) for (const pl of hand[f]) map.set(pl.name, {R: pl.R, P: pl.P, pivot: pl.seg.pivot, center: pl.seg.center});
  return {map, hand};
};

const Bone = ({name, geo, mat, k, pl}: {name: string; geo: THREE.BufferGeometry; mat: THREE.Material; k: number; pl: Pl}) => {
  if (k < 0.01) return null;
  const s = 0.6 + 0.4 * smooth(clamp01(k));
  const cw = pl.P.clone().add(pl.center.clone().sub(pl.pivot).applyQuaternion(pl.R));
  const pos = cw.sub(pl.center.clone().multiplyScalar(s).applyQuaternion(pl.R));
  return <mesh name={name} geometry={geo} material={mat} position={pos} quaternion={pl.R} scale={[s, s, s]} renderOrder={1} frustumCulled={false} />;
};

const tintBone = (mat: THREE.MeshPhysicalMaterial, name: string, t: number) => {
  const row = rowTintAt(t);
  const g = groupTintAt(t);
  mat.color.copy(IVORY);
  mat.emissive.set('#000000');
  mat.emissiveIntensity = 0;
  if (CARPALS.includes(name)) {
    if (row > 0.01) mat.color.lerp(PROXIMAL_ROW.includes(name) ? AMBER : TEAL, row);
    if (g.carpal > 0.01) mat.color.lerp(AMBER, g.carpal);
  } else if (METAS.includes(name)) {
    if (g.meta > 0.01) mat.color.lerp(TEAL, g.meta);
  } else if (PHALANGES.includes(name)) {
    if (g.finger > 0.01) mat.color.lerp(GREEN, g.finger);
  }
};

/* ---------- ống (gân, dải nối, thần kinh) ---------- */
const Tube = ({c, r, mat, order = 6, seg = 48}: {c: THREE.Curve<THREE.Vector3>; r: number; mat: THREE.Material; order?: number; seg?: number}) => (
  <mesh material={mat} renderOrder={order} frustumCulled={false}>
    <tubeGeometry args={[c, seg, r, 8, false]} />
  </mesh>
);
/** Đoạn đầu của một đường cong (0..g) dựng lại thành đường cong mới */
const partial = (c: THREE.CatmullRomCurve3, g: number) => {
  const pts: THREE.Vector3[] = [];
  const n = 36;
  for (let i = 0; i <= n; i++) pts.push(c.getPointAt((i / n) * g));
  return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
};

/** Gân duỗi vẽ bằng code theo tư thế các ngón (cảnh trò chơi): từ cẳng tay, qua mu bàn tay, dọc mu ngón */
const EdTendon = ({f, hand, mat, r}: {f: 2 | 3 | 4 | 5; hand: ReturnType<typeof solveHand>; mat: THREE.Material; r: number}) => {
  const chain = hand[f];
  const pts: V3[] = EDGE_ED[f].slice(0, -1);
  const ax = CHAINS[f].axisFlex;
  const dors = (i: number) => palmNormal(chain[i], ax).multiplyScalar(-1);
  const add = (p: THREE.Vector3, d: THREE.Vector3, off: number) => pts.push(p.clone().addScaledVector(d, off).toArray() as V3);
  add(chain[1].P, dors(1), 0.62);
  add(chain[2].P, dors(2), 0.5);
  add(chain[3].P, dors(3), 0.42);
  add(tipOf(chain, CHAINS[f]), dors(3), 0.3);
  return <Tube c={curve(pts)} r={r} mat={mat} seg={80} />;
};

/* ---------- xung sáng chạy dọc gân (hạt sáng) ---------- */
const Pulse = ({t, geos, a, b, from, to, mats}: {t: number; geos: THREE.BufferGeometry[]; a: number; b: number; from: number; to: number; mats: Mats}) => {
  const p = pulseY(t, a, b, from, to);
  if (p.on < 0.02) return null;
  sliceA.constant = -p.y;
  sliceB.constant = p.y + 3.2;
  mats.pulse.opacity = 0.5 * p.on;
  return (
    <>
      {geos.map((g, i) => (
        <mesh key={i} geometry={g} material={mats.pulse} renderOrder={9} frustumCulled={false} />
      ))}
    </>
  );
};

/* ---------- toàn bộ bàn tay ---------- */
const Hand = ({t, parts, mats}: {t: number; parts: Parts; mats: Mats}) => {
  const root = rootAt(t);
  const {map, hand} = placeAll(t);
  const tb = tableAt(t);
  // mặt phẳng cắt xương cẳng tay theo hệ trục bàn tay -> thế giới
  const rootM = new THREE.Matrix4().compose(root.pos, root.q, new THREE.Vector3(1, 1, 1));
  planeForearm.set(new THREE.Vector3(0, 1, 0), forearmLen(t));
  planeForearm.applyMatrix4(rootM);

  for (const n of BONES) tintBone(mats.bones[n], n, t);
  const fa = forearmAt(t);
  setOpacity(mats.forearm, fa);
  const flex = flexAt(t);
  const ed = extEdAt(t);
  const ei = extIndexAt(t);
  const edm = extLittleAt(t);
  const th = extThumbAt(t);
  const ret = retinaculumAt(t);
  const nerve = nerveAt(t);
  for (const m of [mats.fds, mats.fdp, mats.fpl]) setOpacity(m, flex, 0.62);
  setOpacity(mats.ed, ed, 0.72);
  setOpacity(mats.ei, ei, 0.85);
  setOpacity(mats.edm, edm, 0.85);
  setOpacity(mats.other, th, 0.6);
  setOpacity(mats.ret, ret, 0.5);
  setOpacity(mats.nerve, nerve, 1);
  const trunk = trunkAt(t);
  const tendonK = win(t, T.back + 0.2, S(13) - 0.1, 0.6) * clamp01(tb * 1.4);
  setOpacity(mats.tendon, tendonK, 0.95);
  setOpacity(mats.tendonHi, tendonK, 1);
  const bandK = bandsAt(t);
  setOpacity(mats.band, bandK, 1);
  mats.band.emissiveIntensity = 0.5 + 0.35 * Math.sin(t * 6);

  const nerveBranches: React.ReactNode[] = [];
  if (nerve > 0.02) {
    const trunkC = partial(curve(NERVE_TRUNK), Math.max(0.03, trunk));
    nerveBranches.push(<Tube key="tr" c={trunkC} r={0.24} mat={mats.nerve} order={7} seg={60} />);
    const branches: [FingerId, number, number][] = [[1, 0, 0], [2, 0, 1], [3, 0, 2], [4, 0.35, 3]];
    branches.forEach(([f, off, bi]) => {
      const g = branchAt(t, bi);
      if (g < 0.03) return;
      const c = partial(curve(nerveBranch(f, off)), g);
      nerveBranches.push(<Tube key={`b${f}`} c={c} r={0.15} mat={mats.nerve} order={7} seg={50} />);
      if (g > 0.97) {
        const end = c.getPointAt(1);
        const pulse = 0.5 + 0.5 * Math.sin(t * 5 + f);
        nerveBranches.push(
          <mesh key={`p${f}`} position={end} material={mats.pad} renderOrder={12}>
            <sphereGeometry args={[0.34 + 0.07 * pulse, 16, 12]} />
          </mesh>,
        );
      }
    });
  }
  mats.pad.opacity = 0.6 * nerve;

  const ringLiftGlow = liftAt(t);

  return (
    <group position={root.pos} quaternion={root.q}>
      {BONES.map((n) => {
        const pl = map.get(n)!;
        const g = parts[n];
        const k = boneAt(n, t);
        return <Bone key={n} name={n} geo={g} mat={mats.bones[n]} k={k} pl={pl} />;
      })}
      {fa > 0.01 && (
        <>
          <mesh geometry={parts['xuong-quay']} material={mats.forearm} renderOrder={1} frustumCulled={false} />
          <mesh geometry={parts['xuong-tru']} material={mats.forearm} renderOrder={1} frustumCulled={false} />
        </>
      )}
      {flex > 0.01 && (
        <>
          <mesh geometry={parts['co-gap-nong']} material={mats.fds} renderOrder={3} frustumCulled={false} />
          <mesh geometry={parts['co-gap-sau']} material={mats.fdp} renderOrder={3} frustumCulled={false} />
          <mesh geometry={parts['co-gap-cai']} material={mats.fpl} renderOrder={4} frustumCulled={false} />
        </>
      )}
      {ed > 0.01 && <mesh geometry={parts['co-duoi-chung']} material={mats.ed} renderOrder={3} frustumCulled={false} />}
      {ei > 0.01 && <mesh geometry={parts['co-duoi-tro']} material={mats.ei} renderOrder={4} frustumCulled={false} />}
      {edm > 0.01 && <mesh geometry={parts['co-duoi-ut']} material={mats.edm} renderOrder={4} frustumCulled={false} />}
      {th > 0.01 && (
        <>
          <mesh geometry={parts['co-duoi-cai-dai']} material={mats.other} renderOrder={3} frustumCulled={false} />
          <mesh geometry={parts['co-duoi-cai-ngan']} material={mats.other} renderOrder={3} frustumCulled={false} />
          <mesh geometry={parts['co-doi-cai']} material={mats.other} renderOrder={3} frustumCulled={false} />
        </>
      )}
      {ret > 0.01 && <mesh geometry={parts['day-chang']} material={mats.ret} renderOrder={5} frustumCulled={false} />}
      {nerveBranches}
      {tendonK > 0.01 &&
        ([2, 3, 4, 5] as const).map((f) => <EdTendon key={f} f={f} hand={hand} mat={f === 4 ? mats.tendonHi : mats.tendon} r={f === 4 ? 0.15 : 0.12} />)}
      {bandK > 0.01 && BANDS.map((b, i) => <Tube key={i} c={bandCurve(b)} r={b.r} mat={mats.band} order={8} seg={20} />)}
      <Pulse t={t} geos={[parts['co-gap-nong'], parts['co-gap-sau'], parts['co-gap-cai']]} a={T.b5 + 0.6} b={T.b6 - 0.1} from={-24} to={11} mats={mats} />
      <Pulse t={t} geos={[parts['co-duoi-chung'], parts['co-duoi-tro'], parts['co-duoi-ut']]} a={T.straight - 0.2} b={T.index8 - 0.4} from={-12} to={10} mats={mats} />
      {ringLiftGlow < -1 && null}
    </group>
  );
};

/* ---------- bàn và bóng ---------- */
const Table = ({t, mats}: {t: number; mats: Mats}) => {
  const k = tableAt(t);
  if (k < 0.01) return null;
  setOpacity(mats.table, k, 0.96);
  mats.shadow.opacity = 0.16 * k;
  return (
    <group>
      <mesh material={mats.table} position={[0, TABLE_Y - 0.4, 4]} renderOrder={0}>
        <boxGeometry args={[34, 0.8, 52]} />
      </mesh>
      <mesh material={mats.shadow} position={[1.5, TABLE_Y + 0.02, -3]} rotation={[-Math.PI / 2, 0, 0]} scale={[4.2, 11, 1]} renderOrder={0}>
        <circleGeometry args={[1, 40]} />
      </mesh>
    </group>
  );
};

/* ---------- khớp gốc ngón cái nhấp nháy (Bản 4) ---------- */
const CmcGlow = ({t, mats}: {t: number; mats: Mats}) => {
  const k = win(t, T.cmc - 0.2, T.swivel + 0.3, 0.3);
  if (k < 0.02) return null;
  const root = rootAt(t);
  const c = CHAINS[1].segs[0].pivot;
  const p = c.clone().applyQuaternion(root.q).add(root.pos);
  mats.glow.opacity = 0.55 * k * (0.7 + 0.3 * Math.sin(t * 8));
  return (
    <mesh position={p} material={mats.glow} renderOrder={20}>
      <sphereGeometry args={[0.8, 20, 14]} />
    </mesh>
  );
};

export const Scene = ({t}: {t: number}) => {
  const parts = useParts();
  const mats = useMemo(() => makeMats(), []);
  if (!parts) return null;
  return <SceneBody t={t} parts={parts} mats={mats} />;
};

const SceneBody = ({t, parts, mats}: {t: number; parts: Parts; mats: Mats}) => {
  const {camera} = useThree();
  useReleaseOnFirstFrame();
  configureCamera(camera as THREE.PerspectiveCamera, t);
  return (
    <>
      <Env />
      <Lights t={t} />
      <Table t={t} mats={mats} />
      <Hand t={t} parts={parts} mats={mats} />
      <CmcGlow t={t} mats={mats} />
    </>
  );
};

export const _unused = [S, E, toHand];

