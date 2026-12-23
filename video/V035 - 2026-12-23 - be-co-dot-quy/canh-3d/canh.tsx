/* Cảnh 3D của V035 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Xương, sọ, não, động mạch là mô hình thật BodyParts3D (mo-hinh.tsx); ống động mạch vẽ lại mịn từ đường tâm của chính mô hình đó
   (bán kính phóng to một chút để thấy rõ: hình minh hoạ), các lớp thành mạch, khớp, bọt khí, cục máu đông, tiểu não và cầu não vẽ bằng code.
   Vật liệu bóng ướt (MeshPhysicalMaterial, clearcoat) và ánh sáng môi trường RoomEnvironment; không dùng hậu kỳ để render ổn định. */
import {useEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {configureCamera, distAt, cameraAt, JOINT} from './may-quay';
import {useModels, useReleaseOnFirstFrame, type Geos} from './mo-hinh';
import {S, E, T, clamp01, sm, smooth, win} from './moc';
import {
  BO_CAT, CHI_SO_TEAR, CUC, DS_PHAI, DS_TRAI, NEN, NHANH_MAC, NHANH_PHAI, NHANH_TRAI, S_MAC, S_TEAR, atLen, cangAt, diuAt, dongAt,
  keyed, manhAt, mauTuAt, poseAt, rachAt, rigid, sangDoAt, thieuMauAt, warp, warpAll, wAt, type Pose,
} from './giai-phau';
import {Luoi, LopCat, OngDay, VanhQuat, buildBlob, makeFrames, mulberry, ringPoint, type Frames} from './hinh';

/* ---------- vật liệu ---------- */
const wet = (color: string, extra: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({color, roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.2, ...extra});
const useMats = () =>
  useMemo(
    () => ({
      skin: wet('#F4B9AA', {roughness: 0.55, clearcoat: 0.35, transparent: true, opacity: 0.3, depthWrite: false, sheen: 0.8, sheenColor: new THREE.Color('#FFD9CF')}),
      bone: wet('#EFE5CF', {roughness: 0.5, clearcoat: 0.4, transparent: true}),
      disc: wet('#8FC6E0', {roughness: 0.3, transparent: true}),
      skull: wet('#E9E1CE', {roughness: 0.5, clearcoat: 0.4, transparent: true, depthWrite: false}),
      brain: wet('#F2B2BF', {roughness: 0.45, transparent: true, depthWrite: false, emissive: new THREE.Color('#5A1626'), emissiveIntensity: 0.25}),
      stem: wet('#E59DAE', {roughness: 0.45, transparent: true, depthWrite: false}),
      art: wet('#E3333F', {roughness: 0.32, transparent: true, emissive: new THREE.Color('#8E0F1A'), emissiveIntensity: 0.55}),
      artThin: wet('#D8505C', {roughness: 0.4, transparent: true, depthWrite: false, emissive: new THREE.Color('#6B0C16'), emissiveIntensity: 0.35}),
      adv: wet('#E7C3AA', {roughness: 0.55, side: THREE.DoubleSide, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2}),
      med: wet('#B2202E', {roughness: 0.5, side: THREE.DoubleSide, transparent: true, emissive: new THREE.Color('#4A0710'), emissiveIntensity: 0.4}),
      intima: wet('#FFC2CE', {roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, side: THREE.DoubleSide, vertexColors: true, transparent: true, emissive: new THREE.Color('#A8505F'), emissiveIntensity: 0.28}),
      tear: new THREE.MeshBasicMaterial({color: '#FFD28A', transparent: true, side: THREE.DoubleSide, depthWrite: false}),
      cell: wet('#E02634', {roughness: 0.35, emissive: new THREE.Color('#9A0D1A'), emissiveIntensity: 0.6}),
      fibrin: new THREE.MeshStandardMaterial({color: '#FFF1E6', roughness: 0.5, emissive: new THREE.Color('#BFA89A'), emissiveIntensity: 0.4, transparent: true}),
      glow: new THREE.MeshBasicMaterial({color: '#FF3B30', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending}),
      infarct: new THREE.MeshBasicMaterial({color: '#0B1D3F', transparent: true, depthWrite: false}),
      capsule: wet('#DCEAF2', {roughness: 0.2, transparent: true, depthWrite: false, side: THREE.DoubleSide}),
      fluid: wet('#7FC4EA', {roughness: 0.08, transparent: true, depthWrite: false, emissive: new THREE.Color('#1B5A86'), emissiveIntensity: 0.5}),
      gas: new THREE.MeshPhysicalMaterial({color: '#FFFFFF', roughness: 0.02, clearcoat: 1, transparent: true, opacity: 0.7, emissive: new THREE.Color('#BFE6FF'), emissiveIntensity: 0.35, depthWrite: false}),
    }),
    [],
  );
type Mats = ReturnType<typeof useMats>;

/* ---------- môi trường, sương, ánh sáng ---------- */
const Env = () => {
  const {gl, scene} = useThree();
  const env = useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();
    return tex;
  }, [gl]);
  useEffect(() => {
    scene.environment = env;
    scene.environmentIntensity = 0.45;
    scene.fog = new THREE.FogExp2('#150b1c', 0.0035);
    return () => {
      scene.environment = null;
      scene.fog = null;
    };
  }, [scene, env]);
  return null;
};

const camBasis = new THREE.PerspectiveCamera();
const Lights = ({t}: {t: number}) => {
  const c = cameraAt(t);
  configureCamera(camBasis, t);
  const m = camBasis.matrixWorld;
  const right = new THREE.Vector3().setFromMatrixColumn(m, 0);
  const up = new THREE.Vector3().setFromMatrixColumn(m, 1);
  const fwd = new THREE.Vector3().setFromMatrixColumn(m, 2).negate();
  const d = Math.max(3, distAt(t));
  const at = (r: number, u: number, f: number) => c.eye.clone().addScaledVector(right, r * d).addScaledVector(up, u * d).addScaledVector(fwd, f * d);
  // ba mốc sáng: dịu khi đã yên (s10), lạnh hơn ở khung mở đầu
  const calm = win(t, S(10) + 0.3, S(11) - 0.2, 0.8);
  const k = Math.min(1.6, 0.5 + d / 12);
  return (
    <>
      <hemisphereLight args={[calm > 0.5 ? '#FFE9D6' : '#FFC9D2', '#241030', 0.85]} />
      <directionalLight position={at(-1.2, 1.6, 0.4)} intensity={2.0} color="#FFF1E4" />
      <directionalLight position={at(1.4, -0.4, 2.5)} intensity={0.9} color="#7FB8FF" />
      <pointLight position={at(0.2, 0.3, -0.1)} intensity={Math.min(95, 1.0 * k * d * d)} distance={0} decay={2} color="#FFE4D8" />
    </>
  );
};

/* ---------- các hình có thể gộp dùng chung ---------- */
const GEO = {
  sphere: new THREE.SphereGeometry(1, 20, 14),
  small: new THREE.SphereGeometry(1, 10, 8),
  cylinder: new THREE.CylinderGeometry(1, 1, 1, 6, 1).translate(0, 0.5, 0),
  cerebellum: buildBlob(4.6, 2.0, 3.3, 0.05, 14, 7, 56),
  pons: buildBlob(1.6, 1.5, 1.4, 0.03, 6, 5, 28),
};
const dummy = new THREE.Object3D();
const Y_AXIS = new THREE.Vector3(0, 1, 0);

/* ---------- mọi bộ phận cứng (xương) quay và dời theo dáng cổ ---------- */
const bboxCenterY = (g: THREE.BufferGeometry) => {
  g.computeBoundingBox();
  return (g.boundingBox!.min.y + g.boundingBox!.max.y) / 2;
};
const VERTEBRAE = ['C1_atlas', 'C2_axis', 'C3', 'C4', 'C5', 'C6', 'C7', 'T1', 'T2', 'T3'];
const DISCS = [
  'disc_intervertebral_disk_of_axis',
  'disc_intervertebral_disk_of_third_cervical_vertebra',
  'disc_intervertebral_disk_of_fourth_cervical_vertebra',
  'disc_intervertebral_disk_of_fifth_cervical_vertebra',
  'disc_intervertebral_disk_of_sixth_cervical_vertebra',
  'disc_intervertebral_disk_of_seventh_cervical_vertebra',
  'disc_intervertebral_disk_of_first_thoracic_vertebra',
];
const HEAD_BONES = ['so-cham', 'so-tran', 'so-dinh', 'so-thai-duong', 'so-buom'];
const HEAD_CY = 46;

const Rigid = ({geo, mat, cy, pose, order = 0}: {geo: THREE.BufferGeometry; mat: THREE.Material; cy: number; pose: Pose; order?: number}) => {
  const r = rigid(cy, pose);
  return <mesh geometry={geo} material={mat} quaternion={r.q} position={r.pos} renderOrder={order} frustumCulled={false} />;
};

/* ---------- da: uốn mượt theo trọng số độ cao ---------- */
const useSkin = (spine: Geos) =>
  useMemo(() => {
    const src = spine.skin;
    const pos0 = Float32Array.from(src.getAttribute('position').array as ArrayLike<number>);
    const nor0 = Float32Array.from(src.getAttribute('normal').array as ArrayLike<number>);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos0), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nor0), 3));
    g.setIndex(src.getIndex()!.clone());
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 400);
    const w = new Float32Array(pos0.length / 3);
    for (let i = 0; i < w.length; i++) w[i] = wAt(pos0[i * 3 + 1]);
    return {g, pos0, nor0, w};
  }, [spine]);
const qv = new THREE.Quaternion();
const pv = new THREE.Vector3();
const PIV = new THREE.Vector3(0, 24, 0);
const Skin = ({skin, pose, mats, opacity}: {skin: ReturnType<typeof useSkin>; pose: Pose; mats: Mats; opacity: number}) => {
  const {g, pos0, nor0, w} = skin;
  const pa = g.getAttribute('position') as THREE.BufferAttribute;
  const na = g.getAttribute('normal') as THREE.BufferAttribute;
  const flat = Math.abs(pose.tilt) + Math.abs(pose.twist) < 1e-6;
  const n = w.length;
  const ZZ = new THREE.Vector3(0, 0, 1);
  const q2 = new THREE.Quaternion();
  for (let i = 0; i < n; i++) {
    const k = i * 3;
    if (flat || w[i] === 0) {
      pa.array[k] = pos0[k];
      pa.array[k + 1] = pos0[k + 1];
      pa.array[k + 2] = pos0[k + 2];
      na.array[k] = nor0[k];
      na.array[k + 1] = nor0[k + 1];
      na.array[k + 2] = nor0[k + 2];
      continue;
    }
    qv.setFromAxisAngle(Y_AXIS, pose.twist * w[i]).multiply(q2.setFromAxisAngle(ZZ, pose.tilt * w[i]));
    pv.set(pos0[k] - PIV.x, pos0[k + 1] - PIV.y, pos0[k + 2] - PIV.z).applyQuaternion(qv);
    pa.array[k] = pv.x + PIV.x;
    pa.array[k + 1] = pv.y + PIV.y;
    pa.array[k + 2] = pv.z + PIV.z;
    pv.set(nor0[k], nor0[k + 1], nor0[k + 2]).applyQuaternion(qv);
    na.array[k] = pv.x;
    na.array[k + 1] = pv.y;
    na.array[k + 2] = pv.z;
  }
  pa.needsUpdate = true;
  na.needsUpdate = true;
  if (opacity < 0.01) return null;
  mats.skin.opacity = opacity;
  return <mesh geometry={g} material={mats.skin} renderOrder={12} frustumCulled={false} />;
};

/* ---------- xương, sọ, não ---------- */
const Anatomy = ({t, models, mats, pose}: {t: number; models: NonNullable<ReturnType<typeof useModels>>; mats: Mats; pose: Pose}) => {
  const {spine, anat} = models;
  const cys = useMemo(() => {
    const m: Record<string, number> = {};
    for (const n of [...VERTEBRAE, ...DISCS]) m[n] = bboxCenterY(spine[n]);
    return m;
  }, [spine]);
  // độ mờ từng nhóm theo cảnh
  const boneOp = keyed(t, [[0, 1], [S(4) - 0.4, 1], [S(4) + 0.5, 0.5], [S(6) - 0.2, 0.5], [S(6) + 0.8, 0.1], [S(10) - 0.3, 0.1], [S(10) + 0.6, 0.45], [S(11) - 0.2, 0.45], [S(11) + 0.4, 0.1], [S(12) - 0.4, 0.1], [S(12) + 0.6, 0.35], [S(13) - 0.5, 0.35], [S(13) + 0.5, 1]]);
  const mandOp = keyed(t, [[0, 1], [S(2) + 0.5, 1], [E(2), 0], [S(13) - 0.2, 0], [S(13) + 0.8, 1]]);
  const skullOp = keyed(t, [[0, 0.5], [S(2) + 0.3, 0.5], [E(2) + 0.2, 0], [S(4) + 0.3, 0.1], [S(6) - 0.2, 0.1], [S(6) + 0.8, 0.05], [S(10) - 0.3, 0.05], [S(10) + 0.6, 0.1], [S(13) - 0.5, 0.1], [S(13) + 0.5, 0.5]]);
  const brainOp = keyed(t, [[0, 0], [S(4) - 0.2, 0], [S(4) + 0.6, 0.38], [S(6) - 0.2, 0.38], [S(6) + 0.8, 0.0], [S(9) + 0.2, 0], [T.cuc + 0.4, 0.1], [T.chan + 1.0, 0.1], [S(10) + 0.3, 0.38], [S(11) - 0.2, 0.38], [S(11) + 0.5, 0.0], [S(12) - 0.2, 0.0], [S(12) + 0.5, 0.3], [S(13) - 0.5, 0.3], [S(13) - 0.1, 0]]);
  const glow = sangDoAt(t);
  const soft = diuAt(t);
  mats.bone.opacity = boneOp;
  mats.bone.depthWrite = boneOp > 0.85;
  mats.bone.emissive.setRGB(glow * 1.0 + soft * 0.1, glow * 0.12 + soft * 0.42, glow * 0.08 + soft * 0.3);
  mats.bone.emissiveIntensity = 0.55;
  mats.disc.opacity = Math.min(0.9, boneOp * 1.2);
  mats.disc.depthWrite = boneOp > 0.85;
  mats.skull.opacity = skullOp;
  mats.brain.opacity = brainOp;
  mats.stem.opacity = Math.min(0.55, brainOp * 1.4);
  const head = rigid(HEAD_CY, pose);
  const mand = mandOp;
  const matMand = mats.bone;
  void matMand;
  return (
    <>
      {VERTEBRAE.map((n) => (
        <Rigid key={n} geo={spine[n]} mat={mats.bone} cy={cys[n]} pose={pose} order={6} />
      ))}
      {DISCS.map((n) => (
        <Rigid key={n} geo={spine[n]} mat={mats.disc} cy={cys[n]} pose={pose} order={6} />
      ))}
      <group quaternion={head.q} position={head.pos}>
        {mand > 0.01 && <mesh geometry={spine.bone_mandible} material={mats.bone} renderOrder={6} frustumCulled={false} />}
        {skullOp > 0.01 && HEAD_BONES.map((n) => <mesh key={n} geometry={anat[n]} material={mats.skull} renderOrder={8} frustumCulled={false} />)}
        {brainOp > 0.01 && (
          <>
            <mesh geometry={anat['nao-phai']} material={mats.brain} renderOrder={7} frustumCulled={false} />
            <mesh geometry={anat['nao-trai']} material={mats.brain} renderOrder={7} frustumCulled={false} />
            <mesh geometry={anat['than-nao']} material={mats.stem} renderOrder={7} frustumCulled={false} />
            <mesh geometry={GEO.cerebellum} material={mats.stem} position={[0, 37.0, -4.3]} renderOrder={7} />
            <mesh geometry={GEO.pons} material={mats.stem} position={[0, 38.1, 1.1]} renderOrder={7} />
          </>
        )}
      </group>
    </>
  );
};

/* ---------- động mạch: ống mịn dựng lại từ đường tâm, cập nhật theo phép uốn của cổ ---------- */
const RADIUS = 0.27;
type Seg = {src: THREE.Vector3[]; cur: THREE.Vector3[]; frames: Frames; tube: OngDay; rad: (i: number) => number};
const makeSeg = (src: THREE.Vector3[], rad: (i: number) => number): Seg => ({
  src,
  cur: src.map((p) => p.clone()),
  frames: makeFrames(src),
  tube: new OngDay(src.length, 28),
  rad,
});
const taper = (n: number, r0: number, r1: number) => (i: number) => r0 + (r1 - r0) * (i / Math.max(1, n - 1));
const updateSeg = (s: Seg, pose: Pose) => {
  warpAll(s.src, pose, s.cur);
  makeFrames(s.cur, s.frames);
  s.tube.update(s.cur, s.frames, s.rad);
};

/* Động mạch đốt sống phải là MỘT ống liền; cửa sổ cắt hé dùng cùng điểm và cùng khung của ống đó ở các hàng [A0, A1], và khi cửa sổ mở thì chỉ chừa các hàng này khỏi ống (lưới con dùng chung đỉnh) */
const A0 = CHI_SO_TEAR - BO_CAT;
const A1 = CHI_SO_TEAR + BO_CAT;
const WIN_ROWS = A1 - A0 + 1;
/** Khi cửa sổ mới mở/sắp khép, ống đỏ liền nằm dưới các lớp thành mạch (thu nhỏ nhẹ để không trùng mặt) và các lớp mờ dần, nên không có khung nào đổi hình đột ngột */
const OPEN_FADE = 0.15;
const dsShrink = {v: 0};
const winBump = (i: number) => smooth(clamp01(Math.min(i - A0, A1 - i) / 6));
const stretchR = (n: number, base: number, centerFrac: number) => (c: number) => (i: number) => base * (1 - 0.32 * c * Math.exp(-(((i / (n - 1)) - centerFrac) ** 2) / 0.03));

const useArteries = () =>
  useMemo(() => {
    const ds = makeSeg(DS_PHAI, (i) => RADIUS * (1 - dsShrink.v * winBump(i)));
    const mid = {
      cur: ds.cur.slice(A0, A1 + 1),
      frames: {T: ds.frames.T.slice(A0, A1 + 1), N: ds.frames.N.slice(A0, A1 + 1), B: ds.frames.B.slice(A0, A1 + 1)},
    };
    const low = ds.tube.slice(0, A0);
    const high = ds.tube.slice(A1, DS_PHAI.length - 1);
    const trai = makeSeg(DS_TRAI, () => RADIUS);
    const nen = makeSeg(NEN, () => RADIUS * 1.02);
    const nhP = makeSeg(NHANH_PHAI, taper(NHANH_PHAI.length, RADIUS * 0.82, RADIUS * 0.5));
    const nhT = makeSeg(NHANH_TRAI, taper(NHANH_TRAI.length, RADIUS * 0.82, RADIUS * 0.5));
    return {ds, mid, low, high, trai, nen, nhP, nhT, all: [ds, trai, nen, nhP, nhT]};
  }, []);
type Arteries = ReturnType<typeof useArteries>;

/* ---------- cửa sổ cắt hé ở chỗ bóc tách ---------- */
const OPEN_DIR = new THREE.Vector3(Math.sin((40 * Math.PI) / 180), 0, Math.cos((40 * Math.PI) / 180));
const R_ADV: [number, number] = [0.235, 0.27];
const R_MED: [number, number] = [0.19, 0.235];
const R_INT: [number, number] = [0.165, 0.19];
const angDiff = (a: number, b: number) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

const useWindow = () =>
  useMemo(() => {
    const rows = WIN_ROWS;
    return {
      rows,
      adv: new LopCat(rows, 47),
      med: new LopCat(rows, 47),
      intima: new LopCat(rows, 47, true),
      sect: Array.from({length: 6}, () => new VanhQuat(18)),
      tear: new Luoi(4, 14),
    };
  }, []);
type Win = ReturnType<typeof useWindow>;

/** Một lớp thành mạch có độ dày: viền ngoài đi, viền trong về, nên cả mặt cắt ở mép hở cũng kín. Cột j: 0..m-1 ngoài, m..2m-1 trong, 2m = đóng */
const shell = (lop: LopCat, pts: THREE.Vector3[], f: Frames, theta0: (i: number) => number, half: number, rIn: (i: number, th: number) => number, rOut: (i: number, th: number) => number) => {
  const m = (lop.mesh.cols - 1) / 2;
  const p = new THREE.Vector3();
  for (let a = 0; a < lop.rows; a++) {
    const c = theta0(a);
    for (let j = 0; j <= 2 * m; j++) {
      const outer = j < m;
      const jj = outer ? j : j === 2 * m ? 0 : 2 * m - 1 - j;
      const th = c + half + (jj / (m - 1)) * (Math.PI * 2 - 2 * half);
      lop.mesh.set(a, j, ringPoint(pts, f, a, th, outer || j === 2 * m ? rOut(a, th) : rIn(a, th), p));
      if (lop.mesh.col) lop.mesh.setColor(a, j, 1, 1, 1);
    }
  }
};

const ART_COLOR = new THREE.Color('#E3333F');
const ART_EMISSIVE = new THREE.Color('#8E0F1A');
const ADV_COLOR = new THREE.Color('#E7C3AA');
const UW = 0.3;
/** Mức phồng vào trong của lớp trong tại (hàng a, góc th) */
const bumpAt = (a: number, rows: number, th: number, thB: number, k: number) => {
  const u = a / (rows - 1) - 0.5;
  return k * 0.112 * Math.exp(-(u * u) / (UW * UW * 0.5)) * Math.exp(-(angDiff(th, thB) ** 2) / 0.9);
};

const WindowCut = ({t, win_, arts, mats, pose, open}: {t: number; win_: Win; arts: Arteries; mats: Mats; pose: Pose; open: number}) => {
  const mid = arts.mid;
  const f = mid.frames;
  const pts = mid.cur;
  const rows = win_.rows;
  // góc mở hướng về OPEN_DIR theo từng hàng
  const th0 = (a: number) => Math.atan2(OPEN_DIR.dot(f.B[a]), OPEN_DIR.dot(f.N[a]));
  const hA = Math.PI * 0.62 * open;
  const hM = Math.PI * 0.5 * open;
  const hI = Math.PI * 0.34 * open;
  const k = mauTuAt(t);
  const rach = rachAt(t);
  const stretch = cangAt(t);
  const thB = (a: number) => th0(a) + Math.PI;
  // phình vào trong của lớp trong; kéo căng thì cả ống thon lại một chút
  const squeeze = (a: number) => 1 - 0.28 * stretch * Math.exp(-((a / (rows - 1) - 0.5) ** 2) / 0.05);
  shell(win_.adv, pts, f, th0, hA, (a) => R_ADV[0] * squeeze(a), (a) => R_ADV[1] * squeeze(a));
  shell(win_.med, pts, f, th0, hM, (a) => R_MED[0] * squeeze(a), (a) => R_MED[1] * squeeze(a));
  shell(
    win_.intima, pts, f, th0, hI,
    (a, th) => (R_INT[0] - bumpAt(a, rows, th, thB(a), k)) * squeeze(a),
    (a, th) => (R_INT[1] - bumpAt(a, rows, th, thB(a), k) * 0.55) * squeeze(a),
  );
  // màu lớp trong: hồng bóng; chỗ phồng chuyển đỏ sẫm (máu tụ sau lớp trong)
  const m = (win_.intima.mesh.cols - 1) / 2;
  for (let a = 0; a < rows; a++)
    for (let j = 0; j <= 2 * m; j++) {
      const jj = j < m ? j : j === 2 * m ? 0 : 2 * m - 1 - j;
      const th = th0(a) + hI + (jj / (m - 1)) * (Math.PI * 2 - 2 * hI);
      const b = Math.min(1, (bumpAt(a, rows, th, thB(a), k) / 0.112) * 1.25);
      win_.intima.mesh.setColor(a, j, 1 - 0.55 * b, 1 - 0.85 * b, 1 - 0.86 * b);
    }
  for (const l of [win_.adv, win_.med, win_.intima]) l.mesh.finish();
  // mặt cắt ngang ở hai đầu cửa sổ
  const ends: [number, number][] = [[0, 0], [rows - 1, 1]];
  let s = 0;
  for (const [a] of ends) {
    win_.sect[s++].update(pts, f, a, th0(a), hA, R_ADV[0], R_ADV[1]);
    win_.sect[s++].update(pts, f, a, th0(a), hM, R_MED[0], R_MED[1]);
    win_.sect[s++].update(pts, f, a, th0(a), hI, R_INT[0], R_INT[1]);
  }
  // vết rách: dải hẹp nằm sát mặt trong của lớp trong, ở giữa cửa sổ
  const ac = Math.floor(rows / 2);
  const tcen = thB(ac);
  const p = new THREE.Vector3();
  const ts = win_.tear;
  for (let r = 0; r < 4; r++)
    for (let j = 0; j < 14; j++) {
      const th = tcen - 0.55 + (j / 13) * 1.1 + 0.18 * Math.sin(j * 1.7);
      const aa = ac + (r - 1.5) * 0.3 * (1 + 0.5 * Math.sin(j * 2.3));
      const a0 = Math.floor(aa);
      const fr = aa - a0;
      const pa = ringPoint(pts, f, a0, th, (R_INT[0] - bumpAt(a0, rows, th, thB(a0), k)) * squeeze(a0) - 0.003, new THREE.Vector3());
      const pb = ringPoint(pts, f, Math.min(rows - 1, a0 + 1), th, (R_INT[0] - bumpAt(a0 + 1, rows, th, thB(a0 + 1), k)) * squeeze(a0) - 0.003, new THREE.Vector3());
      ts.set(r, j, p.copy(pa).lerp(pb, fr));
    }
  ts.finish();
  const fade = clamp01(open / OPEN_FADE);
  mats.tear.opacity = rach * (0.95 - 0.35 * k) * fade;
  mats.tear.color.set(k > 0.5 ? '#7A0A14' : '#FFD28A');
  const show = open > 0.002;
  // lớp ngoài mới hiện ra đổi dần từ màu ống động mạch sang màu be khi cửa sổ mở (không đổi màu một khung)
  const e = smooth(clamp01(open / 0.6));
  mats.adv.color.copy(ART_COLOR).lerp(ADV_COLOR, e);
  mats.adv.emissive.copy(ART_EMISSIVE).multiplyScalar(1 - e);
  mats.adv.emissiveIntensity = 0.55;
  mats.adv.roughness = 0.32 + 0.23 * e;
  mats.adv.opacity = 0.96 * fade;
  mats.med.opacity = 0.97 * fade;
  mats.intima.opacity = 0.93 * fade;
  void pose;
  return show ? (
    <>
      <mesh geometry={win_.adv.mesh.geo} material={mats.adv} renderOrder={4} frustumCulled={false} />
      <mesh geometry={win_.med.mesh.geo} material={mats.med} renderOrder={4} frustumCulled={false} />
      <mesh geometry={win_.intima.mesh.geo} material={mats.intima} renderOrder={5} frustumCulled={false} />
      {win_.sect.map((q, i) => (
        <mesh key={i} geometry={q.mesh.geo} material={i % 3 === 0 ? mats.adv : i % 3 === 1 ? mats.med : mats.intima} renderOrder={5} frustumCulled={false} />
      ))}
      {rach > 0.02 && <mesh geometry={ts.geo} material={mats.tear} renderOrder={6} frustumCulled={false} />}
    </>
  ) : null;
};

/* ---------- hạt máu chảy trong mạch ---------- */
const FLOW_N = 70;
const FLOW = (() => {
  const rnd = mulberry(11);
  return Array.from({length: FLOW_N}, () => ({ph: rnd(), r: Math.sqrt(rnd()) * 0.6, a: rnd() * 6.28, sp: 0.8 + rnd() * 0.5, line: Math.floor(rnd() * 3)}));
})();
const Flow = ({t, arts, mats, vis}: {t: number; arts: Arteries; mats: Mats; vis: number}) => {
  const mesh = useMemo(() => {
    const m = new THREE.InstancedMesh(GEO.sphere, mats.cell, FLOW_N);
    m.frustumCulled = false;
    m.renderOrder = 5;
    return m;
  }, [mats]);
  // ba đường: động mạch đốt sống phải (cur ghép), trái, rồi nhánh phải; hạt chạy từ dưới lên
  const lines: THREE.Vector3[][] = [[...arts.ds.cur, ...arts.nen.cur, ...arts.nhP.cur], [...arts.trai.cur, ...arts.nen.cur, ...arts.nhT.cur], [...arts.trai.cur, ...arts.nen.cur]];
  const p = new THREE.Vector3();
  FLOW.forEach((c, i) => {
    const L = lines[c.line];
    const f = (((t * 0.07 * c.sp + c.ph) % 1) + 1) % 1;
    const x = f * (L.length - 1);
    const i0 = Math.floor(x);
    p.copy(L[i0]).lerp(L[Math.min(L.length - 1, i0 + 1)], x - i0);
    dummy.position.copy(p);
    dummy.position.x += Math.cos(c.a) * c.r * 0.12;
    dummy.position.z += Math.sin(c.a) * c.r * 0.12;
    dummy.scale.setScalar(0.07 * vis);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  return vis > 0.02 ? <primitive object={mesh} /> : null;
};

/* ---------- cục máu đông: hồng cầu mắc trong lưới tơ huyết, ở chỗ rách; mảnh bứt ra trôi lên ---------- */
const CLOT_N = 46;
const CLOT = (() => {
  const rnd = mulberry(23);
  const cells = Array.from({length: CLOT_N}, () => {
    const a = rnd() * 6.28;
    const u = Math.cbrt(rnd());
    return {p: new THREE.Vector3(Math.cos(a) * u * 0.1, (rnd() - 0.5) * 0.36 * u, Math.sin(a) * u * 0.1), s: 0.036 + rnd() * 0.022, ph: rnd() * 6.28, piece: rnd() < 0.38};
  });
  const strands = Array.from({length: 26}, () => {
    const a = cells[Math.floor(rnd() * CLOT_N)];
    const b = cells[Math.floor(rnd() * CLOT_N)];
    return {a: a.p, b: b.p, piece: a.piece && b.piece};
  });
  return {cells, strands};
})();
const _z = new THREE.Vector3(0, 1, 0);
const ClotGroup = ({cells, strands, mats, scale, t}: {cells: typeof CLOT.cells; strands: typeof CLOT.strands; mats: Mats; scale: number; t: number}) => {
  const q = new THREE.Quaternion();
  const d = new THREE.Vector3();
  return (
    <>
      {cells.map((c, i) => (
        <mesh key={i} geometry={GEO.sphere} material={mats.cell} position={[c.p.x * scale, c.p.y * scale, c.p.z * scale]} scale={[c.s * scale, c.s * 0.6 * scale, c.s * scale]} rotation={[c.ph, t * 0.3 + c.ph, 0]} renderOrder={6} />
      ))}
      {strands.map((s, i) => {
        d.subVectors(s.b, s.a);
        const len = d.length();
        q.setFromUnitVectors(_z, d.clone().normalize());
        return <mesh key={`f${i}`} geometry={GEO.cylinder} material={mats.fibrin} position={[s.a.x * scale, s.a.y * scale, s.a.z * scale]} quaternion={q} scale={[0.006 * scale, len * scale, 0.006 * scale]} renderOrder={6} />;
      })}
    </>
  );
};
const Clot = ({t, arts, win_, mats, pose}: {t: number; arts: Arteries; win_: Win; mats: Mats; pose: Pose}) => {
  const g = dongAt(t) * (1 - 0.5 * sm(t, T.cuc + 0.3, 0.5));
  const piece = manhAt(t);
  const f = arts.mid.frames;
  const a = Math.floor(win_.rows / 2);
  const centre = arts.mid.cur[a];
  // cụm ở chỗ rách: sát mặt trong thành đối diện cửa sổ
  const th = Math.atan2(OPEN_DIR.dot(f.B[a]), OPEN_DIR.dot(f.N[a])) + Math.PI;
  const base = ringPoint(arts.mid.cur, f, a, th, 0.1, new THREE.Vector3());
  void centre;
  const keepCells = CLOT.cells.filter((c) => !c.piece || !piece.show);
  const keepStr = CLOT.strands.filter((s) => !s.piece || !piece.show);
  const pieceCells = CLOT.cells.filter((c) => c.piece);
  const pieceStr = CLOT.strands.filter((s) => s.piece);
  const pp = new THREE.Vector3();
  atLen(CUC, piece.s, pp);
  warp(pp, pose, pp);
  const gs = piece.show ? 1.0 + 1.5 * sm(piece.k, 0, 0.18) : 1;
  const pulse = 1 + 0.12 * Math.sin(t * 9);
  const lodged = sm(t, T.chan, 0.4);
  return (
    <>
      {g > 0.02 && (
        <group position={base} quaternion={new THREE.Quaternion().setFromUnitVectors(_z, f.T[a])}>
          <ClotGroup cells={keepCells} strands={keepStr} mats={mats} scale={g * 1.15} t={t} />
        </group>
      )}
      {piece.show && (
        <group position={pp}>
          <ClotGroup cells={pieceCells} strands={pieceStr} mats={mats} scale={gs * 2.2 * (piece.grow ?? 1)} t={t} />
          <mesh geometry={GEO.sphere} material={mats.glow} scale={0.3 * gs * (0.7 + 0.5 * lodged) * pulse * (piece.grow ?? 1)} renderOrder={9} />
        </group>
      )}
    </>
  );
};

/* ---------- vùng não sau chỗ tắc tối lại ---------- */
const Infarct = ({t, mats, pose}: {t: number; mats: Mats; pose: Pose}) => {
  const k = thieuMauAt(t);
  if (k < 0.01) return null;
  const head = rigid(HEAD_CY, pose);
  mats.infarct.opacity = 0.4 * k;
  return (
    <group quaternion={head.q} position={head.pos}>
      <mesh geometry={GEO.sphere} material={mats.infarct} position={[-2.0, 42.2, -5.4]} scale={[2.6, 2.6, 2.1]} renderOrder={9} />
    </group>
  );
};

/* ---------- khớp nhỏ giữa hai đốt sống cổ: bao khớp, dịch khớp, bọt khí (s3) ---------- */
const GAS = [
  {p: [-0.1, 0.1, 0.1], r: 0.16, a: 0.0, sh: [0.3, 0.2]},
  {p: [0.22, -0.05, -0.12], r: 0.11, a: 0.25, sh: [-0.25, 0.3]},
  {p: [-0.28, -0.12, -0.05], r: 0.09, a: 0.5, sh: [0.2, -0.3]},
  {p: [0.05, 0.16, -0.2], r: 0.07, a: 0.7, sh: [-0.3, -0.1]},
  {p: [0.3, 0.14, 0.12], r: 0.06, a: 0.85, sh: [0.1, 0.35]},
];
const Joint = ({t, mats, pose}: {t: number; mats: Mats; pose: Pose}) => {
  const vis = win(t, S(3) - 0.3, E(3) + 0.35, 0.45);
  const caps = useMemo(() => buildBlob(0.82, 0.62, 0.74, 0.035, 8, 9, 36), []);
  const flu = useMemo(() => buildBlob(0.66, 0.46, 0.58, 0.05, 6, 4, 32), []);
  if (vis < 0.01) return null;
  const r = rigid(JOINT.y, pose);
  const pressure = sm(t, T.ap, 1.4);
  const move = sm(t, T.khi, 2.5);
  const breathe = 1 + 0.03 * Math.sin(t * 2.2);
  mats.capsule.opacity = 0.3 * vis;
  mats.fluid.opacity = 0.5 * vis;
  mats.gas.opacity = 0.75 * vis;
  return (
    <group quaternion={r.q} position={r.pos}>
      <group position={JOINT} scale={[1, 1 + 0.12 * pressure, 1]}>
        <mesh geometry={caps} material={mats.capsule} scale={breathe} renderOrder={10} />
        <mesh geometry={flu} material={mats.fluid} scale={breathe} renderOrder={9} />
        {GAS.map((g, i) => {
          const grow = sm(t, T.ap + g.a * 1.6, 1.0);
          const x = g.p[0] + g.sh[0] * 0.18 * move + 0.03 * Math.sin(t * 1.3 + i);
          const z = g.p[2] + g.sh[1] * 0.18 * move + 0.03 * Math.cos(t * 1.1 + i * 2);
          const y = g.p[1] + 0.05 * Math.sin(t * 1.7 + i * 1.7) + 0.04 * move;
          return <mesh key={i} geometry={GEO.sphere} material={mats.gas} position={[x, y, z]} scale={g.r * grow * (1 + 0.25 * pressure)} renderOrder={11} />;
        })}
      </group>
    </group>
  );
};

/* ---------- toàn cảnh ---------- */
const World = ({t, models}: {t: number; models: NonNullable<ReturnType<typeof useModels>>}) => {
  const mats = useMats();
  const arts = useArteries();
  const win_ = useWindow();
  const skin = useSkin(models.spine);
  const pose = poseAt(t);
  // độ hiện của từng nhóm theo cảnh
  const artOp = keyed(t, [[0, 0], [S(4) - 0.3, 0], [S(4) + 0.4, 1], [S(13) - 0.4, 1], [S(13) + 0.3, 0]]);
  mats.art.opacity = 0.92 * artOp;
  mats.artThin.opacity = 0.8 * artOp;
  // cửa sổ cắt hé ở chỗ bóc tách: mở ở s6, khép lúc nhìn cả cổ xoay, mở lại ở s7 cuối đến hết s9, mở ở s11 để thấy lành
  const open = keyed(t, [[0, 0], [S(6) + 0.2, 0], [S(6) + 1.0, 1], [S(7) + 0.1, 1], [S(7) + 0.7, 0], [T.hiem - 0.2, 0], [T.hiem + 0.5, 1], [S(10) - 0.5, 1], [S(10) + 0.3, 0], [S(11) - 0.2, 0], [S(11) + 0.4, 1], [T.lanh + 2.2, 1], [T.lanh + 3.0, 0]]);
  const flowVis = keyed(t, [[0, 0], [S(4) + 0.6, 0], [S(4) + 1.2, 1], [S(6) - 0.3, 1], [S(6) + 0.3, 0], [S(10) + 0.3, 0], [S(10) + 1.0, 1], [S(11) - 0.3, 1], [S(11) + 0.1, 0], [S(12) - 0.3, 0], [S(12) + 0.5, 1], [S(13) - 0.6, 1], [S(13) - 0.1, 0]]);
  dsShrink.v = 0.03 * clamp01(open / OPEN_FADE);
  for (const s of arts.all) updateSeg(s, pose);
  const skinOp = keyed(t, [[0, 0.3], [S(2) + 0.6, 0.3], [S(2) + 2.0, 0], [S(13) - 0.4, 0], [S(13) + 0.8, 0.3]]);
  return (
    <>
      <Env />
      <Lights t={t} />
      <Skin skin={skin} pose={pose} mats={mats} opacity={skinOp} />
      <Anatomy t={t} models={models} mats={mats} pose={pose} />
      {artOp > 0.01 && (
        <>
          {open < OPEN_FADE ? (
            <mesh geometry={arts.ds.tube.mesh.geo} material={mats.art} renderOrder={3} frustumCulled={false} />
          ) : (
            <>
              <mesh geometry={arts.low} material={mats.art} renderOrder={4} frustumCulled={false} />
              <mesh geometry={arts.high} material={mats.art} renderOrder={4} frustumCulled={false} />
            </>
          )}
          <mesh geometry={arts.trai.tube.mesh.geo} material={mats.art} renderOrder={4} frustumCulled={false} />
          <mesh geometry={arts.nen.tube.mesh.geo} material={mats.art} renderOrder={4} frustumCulled={false} />
          <mesh geometry={arts.nhP.tube.mesh.geo} material={mats.artThin} renderOrder={4} frustumCulled={false} />
          <mesh geometry={arts.nhT.tube.mesh.geo} material={mats.artThin} renderOrder={4} frustumCulled={false} />
          <mesh geometry={models.anat['dm-nhanh']} material={mats.artThin} renderOrder={3} frustumCulled={false} {...headProps(pose)} />
          <WindowCut t={t} win_={win_} arts={arts} mats={mats} pose={pose} open={open} />
        </>
      )}
      <Flow t={t} arts={arts} mats={mats} vis={flowVis * artOp} />
      <Clot t={t} arts={arts} win_={win_} mats={mats} pose={pose} />
      <Infarct t={t} mats={mats} pose={pose} />
      <Joint t={t} mats={mats} pose={pose} />
    </>
  );
};

const headProps = (pose: Pose) => {
  const r = rigid(HEAD_CY, pose);
  return {quaternion: r.q, position: r.pos};
};

export const Scene = ({t}: {t: number}) => {
  const {camera} = useThree();
  const models = useModels();
  useReleaseOnFirstFrame(models !== null);
  configureCamera(camera as THREE.PerspectiveCamera, t);
  return models ? <World t={t} models={models} /> : null;
};