/* Cảnh 3D của V039 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Toàn bộ vẽ bằng code (hình minh hoạ): thân người mờ, thực quản, dạ dày, ruột non có nếp nhung, tĩnh mạch cửa, gan, tim, mạch máu, thận,
   niệu quản, mô sưng đau với hạt prostaglandin, viên thuốc và đoàn hạt thuốc đi dọc đường A/B (giai-phau.ts).
   Vật liệu bóng ướt (MeshPhysicalMaterial, clearcoat) và ánh sáng môi trường RoomEnvironment; không dùng hậu kỳ để render ổn định. */
import {useEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {configureCamera, distAt, cameraAt} from './may-quay';
import {S, E, T, sm, win, keyed, clamp01} from './moc';
import {
  AORTA, ARM_ARTERY, BRANCHES, ESO, IVC, HERO, PORTAL, PT_NORMAL, PT_TISSUE, RENAL_A_L, RENAL_A_R, ROUTE_A, ROUTE_B, SMV, STOMACH, STOMACH_R, TISSUE_QUAT,
  URETER_L, URETER_R, V, coilPoints, quaTaiAt, sA, sB, viemAt,
} from './giai-phau';
import {Luoi, buildBody, buildKidney, buildLiver, buildTube, lerpTable, makeFrames, mulberry, ringPoint, sampleLine} from './hinh';

/* ---------- vật liệu ---------- */
const wet = (color: string, extra: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({color, roughness: 0.4, clearcoat: 1, clearcoatRoughness: 0.2, side: THREE.DoubleSide, transparent: true, ...extra});
const glowMat = (color: string, extra: Partial<THREE.MeshBasicMaterialParameters> = {}) => new THREE.MeshBasicMaterial({color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, ...extra});
const useMats = () =>
  useMemo(
    () => ({
      skin: wet('#F4B9AA', {roughness: 0.55, clearcoat: 0.35, opacity: 0.2, depthWrite: false, sheen: 0.8, sheenColor: new THREE.Color('#FFD9CF')}),
      eso: wet('#E8878E', {roughness: 0.42, depthWrite: false, emissive: new THREE.Color('#6B1E2A'), emissiveIntensity: 0.3}),
      stomach: wet('#F09A8A', {roughness: 0.4, depthWrite: false, emissive: new THREE.Color('#7A2A2E'), emissiveIntensity: 0.3}),
      gut: wet('#F2A98A', {roughness: 0.42, depthWrite: false, emissive: new THREE.Color('#7A3A2A'), emissiveIntensity: 0.28}),
      villi: new THREE.MeshStandardMaterial({color: '#FFFFFF', vertexColors: true, roughness: 0.5, emissive: new THREE.Color('#FF7A7A'), emissiveIntensity: 0.15}),
      vein: wet('#6F6BE0', {roughness: 0.3, opacity: 0.85, emissive: new THREE.Color('#25226E'), emissiveIntensity: 0.5}),
      artery: wet('#E3333F', {roughness: 0.32, opacity: 0.9, emissive: new THREE.Color('#8E0F1A'), emissiveIntensity: 0.55}),
      liver: wet('#A64A3A', {roughness: 0.38, depthWrite: false, emissive: new THREE.Color('#4A1410'), emissiveIntensity: 0.3}),
      heart: wet('#C93C48', {roughness: 0.36, opacity: 0.6, depthWrite: false, emissive: new THREE.Color('#6B1018'), emissiveIntensity: 0.4}),
      kidney: wet('#B2483F', {roughness: 0.36, depthWrite: false, emissive: new THREE.Color('#4F1612'), emissiveIntensity: 0.3}),
      ureter: wet('#E7CF72', {roughness: 0.3, opacity: 0.85, emissive: new THREE.Color('#6A5A18'), emissiveIntensity: 0.3}),
      lobule: wet('#C26B58', {roughness: 0.5, opacity: 0.55, depthWrite: false, emissive: new THREE.Color('#5A1E18'), emissiveIntensity: 0.3}),
      pill: new THREE.MeshPhysicalMaterial({color: '#FFFFFF', roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1, emissive: new THREE.Color('#BFE7FF'), emissiveIntensity: 0.35}),
      score: new THREE.MeshStandardMaterial({color: '#6F7B89', roughness: 0.6}),
      drug: new THREE.MeshPhysicalMaterial({color: '#BFF1FF', roughness: 0.2, clearcoat: 1, emissive: new THREE.Color('#58D2FF'), emissiveIntensity: 0.9}),
      drug2: new THREE.MeshPhysicalMaterial({color: '#FFD9A0', roughness: 0.2, clearcoat: 1, emissive: new THREE.Color('#FF9E2C'), emissiveIntensity: 0.9}),
      meta: new THREE.MeshPhysicalMaterial({color: '#C9B6FF', roughness: 0.25, clearcoat: 1, emissive: new THREE.Color('#8E6BFF'), emissiveIntensity: 0.7}),
      para: new THREE.MeshPhysicalMaterial({color: '#FFF3C4', roughness: 0.2, clearcoat: 1, emissive: new THREE.Color('#FFD86B'), emissiveIntensity: 0.8}),
      cell: wet('#F4A9A0', {roughness: 0.8, clearcoat: 0.12, opacity: 0.96, emissive: new THREE.Color('#8E2A22'), emissiveIntensity: 0.3}),
      enzyme: new THREE.MeshPhysicalMaterial({color: '#FFFFFF', vertexColors: false, roughness: 0.3, clearcoat: 1, emissive: new THREE.Color('#6A8A3A'), emissiveIntensity: 0.45}),
      paraDim: new THREE.MeshBasicMaterial({color: '#FFF1C0', transparent: true, opacity: 0.6}),
      pg: new THREE.MeshBasicMaterial({color: '#FFA23C', transparent: true}),
      urine: new THREE.MeshPhysicalMaterial({color: '#FFE98A', roughness: 0.2, clearcoat: 1, transparent: true, emissive: new THREE.Color('#C9A21A'), emissiveIntensity: 0.6}),
      ulcer: new THREE.MeshStandardMaterial({color: '#7A1020', roughness: 0.6, emissive: new THREE.Color('#3A0610'), emissiveIntensity: 0.5}),
      rim: glowMat('#FF5A5A', {opacity: 0.5}),
      blood: new THREE.MeshPhysicalMaterial({color: '#D81F2E', roughness: 0.2, clearcoat: 1, emissive: new THREE.Color('#9A0D1A'), emissiveIntensity: 0.6}),
      glomer: glowMat('#9FFFE0', {opacity: 0.8}),
      mouth: new THREE.MeshStandardMaterial({color: '#3B0F1F', roughness: 0.7, emissive: new THREE.Color('#5A1630'), emissiveIntensity: 0.4, transparent: true, opacity: 0.9}),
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
    scene.fog = new THREE.FogExp2('#1a0b1e', 0.0035);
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
  const k = Math.min(1.6, 0.5 + d / 12);
  return (
    <>
      <hemisphereLight args={['#FFD0D6', '#241030', 0.85]} />
      <directionalLight position={at(-1.2, 1.6, 0.4)} intensity={2.0} color="#FFF1E4" />
      <directionalLight position={at(1.4, -0.4, 2.5)} intensity={0.9} color="#7FB8FF" />
      <pointLight position={at(0.2, 0.3, -0.1)} intensity={Math.min(95, 1.0 * k * d * d)} distance={0} decay={2} color="#FFE4D8" />
    </>
  );
};

/* ---------- hình dùng chung ---------- */
const GEO = {
  sphere: new THREE.SphereGeometry(1, 18, 12),
  small: new THREE.SphereGeometry(1, 10, 8),
  spike: new THREE.OctahedronGeometry(1, 0),
  pill: new THREE.SphereGeometry(1, 36, 20).scale(1, 0.42, 1),
  villus: (() => {
    const g = new THREE.ConeGeometry(0.042, 1, 6, 1, true).translate(0, 0.5, 0);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const k = pos.getY(i);
      col.set([1, 0.74 - 0.18 * k, 0.66 - 0.2 * k], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  })(),
  liver: buildLiver(),
  kidney: buildKidney(),
  heart: new THREE.SphereGeometry(1, 36, 24),
  halo: new THREE.PlaneGeometry(1, 1),
  stud: new THREE.CapsuleGeometry(0.045, 0.06, 3, 10).translate(0, 0.055, 0),
};
const dummy = new THREE.Object3D();
const col = new THREE.Color();
const inst = (geo: THREE.BufferGeometry, mat: THREE.Material, n: number) => {
  const m = new THREE.InstancedMesh(geo, mat, n);
  m.frustumCulled = false;
  return m;
};
const hide = (m: THREE.InstancedMesh, i: number) => {
  dummy.position.set(0, -999, 0);
  dummy.scale.setScalar(0);
  dummy.updateMatrix();
  m.setMatrixAt(i, dummy.matrix);
};

/* ---------- mọi hình tĩnh dựng một lần ---------- */
const useGeometry = () =>
  useMemo(() => {
    const body = buildBody();
    const tube = (pts: THREE.Vector3[], n: number, r: number | ((u: number) => number), radial = 14) => buildTube(sampleLine(pts, n), radial, typeof r === 'number' ? () => r : (u) => r(u));
    const arm = (s: number) =>
      buildTube(sampleLine([V(s * 19.5, 63.5, 0), V(s * 23.4, 50, 0.6), V(s * 25.6, 36, 2.2), V(s * 25, 22, 4.6)], 40), 18, (u) => 3.7 - 1.2 * u);
    // dạ dày: bán kính theo bảng, nếp nhăn (rugae) chạy dọc
    const stomach = buildTube(sampleLine(STOMACH, 60), 28, (u, th) => lerpTable(u, STOMACH_R) * (1 + 0.05 * Math.sin(th * 7 + u * 4) + 0.02 * Math.sin(th * 13)) * Math.min(1, 0.28 + 4.2 * u));
    // ruột non: một ống dài uốn thành các quai
    const gutPts = sampleLine(coilPoints(), 720);
    const gutR = (u: number) => 1.1 * (1 + 0.05 * Math.sin(u * 140));
    const gut = buildTube(gutPts, 18, (u) => gutR(u));
    // nếp nhung trên đoạn quai đầu tiên (nơi viên thuốc thấm vào máu)
    const villi: {p: THREE.Vector3; q: THREE.Quaternion; len: number}[] = [];
    const rnd = mulberry(17);
    for (let i = 0; i < gutPts.length; i++) {
      const p = gutPts[i];
      if (p.x < -4.2 || p.x > 3.4 || p.y < 22.2 || p.y > 24 || i > 160) continue;
      const u = i / (gutPts.length - 1);
      for (let j = 0; j < 36; j++) {
        const th = (j / 36) * Math.PI * 2 + rnd() * 0.12;
        const w = ringPoint(gut.pts, gut.f, i, th, gutR(u) - 0.02, new THREE.Vector3());
        const inward = new THREE.Vector3().copy(gut.pts[i]).sub(w).normalize();
        villi.push({p: w, q: new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), inward), len: 0.17 + 0.11 * rnd()});
      }
    }
    // gan: nhánh tĩnh mạch cửa trong gan và các tế bào gan
    const liverOff = V(0, 41.5, 2.8);
    const branchEnds = [V(-13, 41, 3.0), V(-14.5, 38.5, 0.6), V(-11, 44, 3.2), V(-2, 41.5, 1.6), V(-3.5, 43.5, 3.0), V(-9, 36.6, -0.8)];
    const hil = V(-6.5, 37, 0.3);
    const liverBr = branchEnds.map((e, i) => tube([hil, hil.clone().lerp(e, 0.5).add(V(0, 0.6 * ((i % 2) * 2 - 1), 0.4)), e], 18, (u) => 0.3 - 0.2 * u, 10));
    const lob: THREE.Matrix4[] = [];
    const lr = mulberry(9);
    while (lob.length < 130) {
      const x = lr() * 2 - 1;
      const y = lr() * 2 - 1;
      const z = lr() * 2 - 1;
      if (x * x + y * y + z * z > 0.72) continue;
      const thick = x < 0.05 ? 1 : 1 - 0.68 * Math.pow((x - 0.05) / 0.95, 1.15);
      const depth = x < 0 ? 1 : 1 - 0.5 * x;
      dummy.position.set(x * 12.2 - 6.8 + liverOff.x, y * 5.6 * thick * 0.8 + liverOff.y, z * 7.2 * depth * 0.8 + liverOff.z);
      dummy.scale.setScalar(0.3 + 0.2 * lr());
      dummy.updateMatrix();
      lob.push(dummy.matrix.clone());
    }
    // thận: các hạt cầu thận trong vỏ thận
    const gl: THREE.Vector3[] = [];
    const kr = mulberry(31);
    while (gl.length < 44) {
      const a = kr() * 6.28;
      const rr = 0.55 + 0.35 * kr();
      const y = (kr() * 2 - 1) * 0.85;
      gl.push(V(Math.cos(a) * rr * 2.0 * Math.sqrt(1 - y * y), y * 4.3, Math.sin(a) * rr * 2.4 * Math.sqrt(1 - y * y)));
    }
    return {
      body,
      armL: arm(1),
      armR: arm(-1),
      stomach,
      gut,
      villi,
      aorta: tube(AORTA, 50, 0.55),
      ivc: tube(IVC, 44, 0.7),
      portal: tube(PORTAL, 26, 0.45),
      smv: tube(SMV, 24, 0.36),
      branches: BRANCHES.map((b) => tube(b, 16, 0.14, 10)),
      renL: tube(RENAL_A_L, 16, 0.2, 10),
      renR: tube(RENAL_A_R, 16, 0.2, 10),
      uretL: tube(URETER_L, 30, 0.12, 10),
      uretR: tube(URETER_R, 30, 0.12, 10),
      armA: tube(ARM_ARTERY, 36, (u) => 0.3 - 0.2 * u, 12),
      liverBr,
      lob,
      gl,
    };
  }, []);
type Geo = ReturnType<typeof useGeometry>;

const Tube = ({t, mat, order = 3}: {t?: Luoi; mat: THREE.Material; order?: number}) => (t ? <mesh geometry={t.geo} material={mat} renderOrder={order} frustumCulled={false} /> : null);

/* ---------- thực quản: co bóp quanh viên thuốc ---------- */
const ESO_PTS = sampleLine(ESO, 46);
const ESO_F = makeFrames(ESO_PTS);
const pillPos = new THREE.Vector3();
const Esophagus = ({t, mats, op}: {t: number; mats: Mats; op: number}) => {
  const g = useMemo(() => new Luoi(46, 19), []);
  const s = sA(t);
  const inEso = sm(s, ROUTE_A.at.throat, 1.2) * (1 - sm(s, ROUTE_A.at.cardia - 1.5, 1.4));
  const ty = ROUTE_A.pos(s, pillPos).y;
  const p = new THREE.Vector3();
  for (let i = 0; i < 46; i++) {
    const u = i / 45;
    const r = lerpTable(u, [1.7, 1.1, 0.85, 0.85, 0.85, 0.85, 0.85, 0.85, 0.85, 0.9]) + 0.42 * inEso * Math.exp(-(((ESO_PTS[i].y - ty) / 1.6) ** 2));
    for (let j = 0; j <= 18; j++) g.set(i, j, ringPoint(ESO_PTS, ESO_F, i, (j / 18) * Math.PI * 2, r, p));
  }
  g.finish();
  mats.eso.opacity = op;
  return op > 0.01 ? <mesh geometry={g.geo} material={mats.eso} renderOrder={4} frustumCulled={false} /> : null;
};

/* ---------- viên thuốc và đoàn hạt thuốc ---------- */
const PillAndSwarm = ({t, mats}: {t: number; mats: Mats}) => {
  const N = 70;
  const drug = useMemo(() => {
    const r = mulberry(3);
    return Array.from({length: N}, (_, i) => {
      const a = r() * 6.28;
      const u = Math.acos(2 * r() - 1);
      const k = Math.cbrt(r());
      return {u: r(), o: V(Math.sin(u) * Math.cos(a) * k, Math.cos(u) * k, Math.sin(u) * Math.sin(a) * k), sz: 0.75 + r() * 0.6, ph: r() * 6.28, proc: i % 100 < 40};
    });
  }, []);
  const mesh = useMemo(() => inst(GEO.sphere, mats.drug, N), [mats]);
  const s = sA(t);
  const d = distAt(t);
  const tabletOn = 1 - sm(t, T.tan + 0.1, 1.3);
  const frag = sm(t, T.tan + 0.25, 0.7);
  const spread = sm(t, T.tan + 0.4, 2.6) * 16;
  const arrive = 1 - sm(t, T.sung + 0.6, 0.5);
  const p = new THREE.Vector3();
  const sMin = ROUTE_A.at.cardia + 0.4;
  const sMax = ROUTE_A.at.tis;
  drug.forEach((c, i) => {
    let si = Math.min(sMax, Math.max(sMin, s + (c.u - 0.5) * spread));
    if (t > T.tham - 0.4) si = Math.min(sMax, s + (c.u - 0.55) * 11 * (1 - 0.35 * sm(t, T.ghe, 2)));
    ROUTE_A.pos(si, p);
    const rr = ROUTE_A.rad(si);
    const tight = 0.65 - 0.25 * sm(si, ROUTE_A.at.pylorus, 1);
    const wob = 0.12 * rr;
    p.x += c.o.x * rr * tight + wob * Math.sin(t * 2.1 + c.ph);
    p.y += c.o.y * rr * tight + wob * Math.sin(t * 1.7 + c.ph * 2);
    p.z += c.o.z * rr * tight + wob * Math.cos(t * 1.9 + c.ph);
    // một phần thuốc bị gan xử lý ngay: nhỏ dần rồi biến mất trong gan
    const lost = c.proc ? 1 - sm(si, ROUTE_A.at.liv1, ROUTE_A.at.liv3 - ROUTE_A.at.liv1) : 1;
    const base = Math.min(Math.max(d * 0.0075, 0.055), 0.3) * c.sz;
    const size = Math.min(base, 0.6 * rr + 0.018) * frag * lost * arrive;
    dummy.position.copy(p);
    dummy.scale.setScalar(Math.max(0, size));
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  // viên thuốc
  ROUTE_A.pos(s, pillPos);
  const inThroat = sm(t, T.uc, 0.9);
  const rad = keyed(t, [[0, 2.3], [1.9, 1.35], [T.uc + 0.2, 0.62], [T.daday, 0.62], [T.daday + 0.7, 1.1], [T.tan, 1.15]]);
  const crumble = 1 - sm(t, T.tan, 1.0);
  const hov = t < 0.8 ? 0.35 * Math.sin(t * 3) : 0;
  const tilt = (1 - inThroat) * 0.6;
  return (
    <>
      <primitive object={mesh} />
      {tabletOn > 0.01 && (
        <group position={[pillPos.x, pillPos.y + hov, pillPos.z]} rotation={[tilt, t * 0.9, 0.3 * (1 - inThroat)]} scale={rad * Math.max(0.001, crumble)}>
          <mesh geometry={GEO.pill} material={mats.pill} renderOrder={8} />
          <mesh position={[0, 0.41, 0]} material={mats.score} renderOrder={9}>
            <boxGeometry args={[1.8, 0.03, 0.09]} />
          </mesh>
        </group>
      )}
    </>
  );
};

/* ---------- đoàn hạt chất đã biến đổi (đường B): gan → tim → động mạch chủ → thận → niệu quản ---------- */
const MetaSwarm = ({t, mats}: {t: number; mats: Mats}) => {
  const N = 44;
  const c = useMemo(() => {
    const r = mulberry(8);
    return Array.from({length: N}, () => ({u: r(), o: V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1), ph: r() * 6.28, sz: 0.8 + 0.5 * r()}));
  }, []);
  const mesh = useMemo(() => inst(GEO.sphere, mats.meta, N), [mats]);
  const drops = useMemo(() => inst(GEO.sphere, mats.urine, 14), [mats]);
  const s = sB(t);
  const d = distAt(t);
  const spread = 14;
  const on = sm(t, T.gan10 - 0.3, 0.5);
  const p = new THREE.Vector3();
  const sEnd = ROUTE_B.at.b14;
  c.forEach((q, i) => {
    const si = Math.min(sEnd, Math.max(0, s + (q.u - 0.5) * spread * sm(t, T.gan10 - 0.2, 1.2)));
    ROUTE_B.pos(si, p);
    const rr = ROUTE_B.rad(si);
    p.x += q.o.x * rr * 0.5 + 0.05 * Math.sin(t * 2 + q.ph);
    p.y += q.o.y * rr * 0.5;
    p.z += q.o.z * rr * 0.5;
    const out = 1 - sm(si, ROUTE_B.at.b13, ROUTE_B.at.b14 - ROUTE_B.at.b13);
    const size = Math.min(Math.min(Math.max(d * 0.0075, 0.055), 0.28) * q.sz, 0.6 * rr + 0.018) * on * out;
    dummy.position.copy(p);
    dummy.scale.setScalar(Math.max(0, size));
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  // giọt nước tiểu rơi ra khỏi đầu niệu quản
  const dropT = t - (T.than10 + 2.4);
  for (let i = 0; i < 14; i++) {
    const k = dropT - i * 0.32;
    if (k < 0 || k > 2.2 || t < T.than10 + 2.4) {
      hide(drops, i);
      continue;
    }
    dummy.position.set(3.5 + 0.1 * Math.sin(i), 0.2 - k * k * 2.2, -1.6 + 0.05 * i);
    dummy.scale.setScalar(Math.max(0.0001, 0.12 * (1 - k / 2.2)));
    dummy.updateMatrix();
    drops.setMatrixAt(i, dummy.matrix);
  }
  drops.instanceMatrix.needsUpdate = true;
  return (
    <>
      <primitive object={mesh} />
      <primitive object={drops} />
    </>
  );
};

/* ---------- dòng thuốc dồn vào gan (s11 tăng ca, s12 uống trùng hai loại) ---------- */
const LIVER_LINE = sampleLine([V(-3.5, 33.5, -1.2), V(-6.5, 37, 0.3), V(-9.5, 39, 1.6), V(-13, 41, 3.0), V(-10, 43.5, 2.2)], 120);
const LiverStream = ({t, mats}: {t: number; mats: Mats}) => {
  const N = 90;
  const c = useMemo(() => {
    const r = mulberry(21);
    return Array.from({length: N}, (_, i) => ({ph: r(), o: V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1), sp: 0.16 + 0.08 * r(), second: i % 2 === 1}));
  }, []);
  const m1 = useMemo(() => inst(GEO.sphere, mats.drug, N), [mats]);
  const m2 = useMemo(() => inst(GEO.sphere, mats.drug2, N), [mats]);
  // mật độ: s11 tăng dần; s12: một dòng thưa, rồi hai dòng khi nói "hai loại"
  const dens = keyed(t, [[0, 0], [T.tang - 0.3, 0], [T.ton + 0.2, 0.55], [T.van + 1.0, 0.5], [E(11) + 0.2, 0.15], [T.meo + 0.4, 0.3], [T.hai - 0.2, 0.3], [T.hai + 0.8, 0.9], [E(12) + 0.1, 0.95], [S(13) + 0.3, 0]]);
  const two = sm(t, T.an - 0.1, 0.5);
  const d = distAt(t);
  const p = new THREE.Vector3();
  c.forEach((q, i) => {
    const f = (((t * q.sp + q.ph) % 1) + 1) % 1;
    const x = f * (LIVER_LINE.length - 1);
    const i0 = Math.floor(x);
    p.copy(LIVER_LINE[i0]).lerp(LIVER_LINE[Math.min(LIVER_LINE.length - 1, i0 + 1)], x - i0);
    p.addScaledVector(q.o, 0.5 + 1.2 * Math.sin(f * Math.PI));
    // loại thứ nhất (xanh lơ) theo mật độ; loại thứ hai (hổ phách, "thuốc cảm cúm") chỉ hiện sau chữ "ẩn" và khi hai dòng cùng chảy
    const keep = q.second ? dens * two * (t > T.hai - 0.3 ? 1 : 0) : dens * (q.second ? 0 : 2);
    const show = (i / N) * 2 < keep + (q.second ? 0 : 0.0) ? 1 : 0;
    const size = Math.min(Math.max(d * 0.0085, 0.07), 0.28) * Math.sin(Math.PI * f) * show;
    const mesh = q.second ? m2 : m1;
    const other = q.second ? m1 : m2;
    dummy.position.copy(p);
    dummy.scale.setScalar(Math.max(0, size));
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    hide(other, i);
  });  m1.instanceMatrix.needsUpdate = true;
  m2.instanceMatrix.needsUpdate = true;
  return (
    <>
      <primitive object={m1} />
      <primitive object={m2} />
    </>
  );
};

/* ---------- mô sưng đau: một tế bào chính (cận cảnh) và nhiều tế bào ở nhiều độ sâu quanh nó ---------- */
type CellDef = {p: THREE.Vector3; r: number; studs: number};
const CELL_DEFS: CellDef[] = [
  {p: HERO.p, r: HERO.r, studs: 14},
  {p: V(-1.55, -0.1, -0.45), r: 0.5, studs: 6},
  {p: V(1.45, -0.2, -0.5), r: 0.46, studs: 6},
  {p: V(-0.7, -2.15, -0.55), r: 0.52, studs: 6},
  {p: V(1.35, -2.0, -0.35), r: 0.48, studs: 6},
  {p: V(-1.15, 0.55, -0.95), r: 0.45, studs: 6},
  {p: V(-2.45, -1.4, -1.2), r: 0.6, studs: 0},
  {p: V(2.5, -1.3, -1.3), r: 0.58, studs: 0},
  {p: V(-2.2, 1.2, -1.5), r: 0.6, studs: 0},
  {p: V(1.9, 1.3, -1.6), r: 0.55, studs: 0},
  {p: V(0.4, -3.2, -1.4), r: 0.6, studs: 0},
  {p: V(-1.0, 2.2, -2.2), r: 0.7, studs: 0},
  {p: V(1.2, 2.6, -2.4), r: 0.7, studs: 0},
  {p: V(0.1, -0.6, -2.7), r: 1.0, studs: 0},
  {p: V(-2.9, -0.1, -2.2), r: 0.8, studs: 0},
  {p: V(3.0, -0.2, -2.3), r: 0.8, studs: 0},
  {p: V(-1.8, -2.9, -2.0), r: 0.65, studs: 0},
  {p: V(2.2, -3.0, -2.1), r: 0.65, studs: 0},
  {p: V(-1.75, 0.6, 1.0), r: 0.3, studs: 0},
  {p: V(2.05, -1.0, 0.9), r: 0.28, studs: 0},
];
type Stud = {cell: number; n: THREE.Vector3; d: number; ph: number};
const useTissue = () =>
  useMemo(() => {
    const r = mulberry(41);
    const cells = CELL_DEFS.map((c) => ({...c, ph: r() * 6, k: r(), sq: new THREE.Vector3(1, 0.84 + 0.12 * r(), 0.9 + 0.1 * r())}));
    const studs: Stud[] = [];
    cells.forEach((c, ci) => {
      for (let i = 0; i < c.studs; i++) {
        const zc = 0.3 + 0.7 * ((i + 0.5) / c.studs);
        const phi = i * 2.39996 + c.ph;
        const rxy = Math.sqrt(1 - zc * zc);
        const d = ci === 0 ? T.ibu + 0.5 + i * 0.1 : T.ibu + 0.9 + r() * 1.7;
        studs.push({cell: ci, n: V(rxy * Math.cos(phi), rxy * Math.sin(phi), zc), d, ph: r() * 2.2});
      }
    });
    return {cells, studs};
  }, []);
const haloTex = (() => {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.5, 'rgba(255,255,255,0.45)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
})();
const RED = new THREE.Color('#E84B3C');
const CALM = new THREE.Color('#F6B4AE');
const LILAC = new THREE.Color('#B9A3D6');
const STUD = new THREE.Color('#B6E26B');
const CYAN = new THREE.Color('#79EDFF');
const stq = new THREE.Quaternion();
const UP = new THREE.Vector3(0, 1, 0);
const tmpP = new THREE.Vector3();

const Tissue = ({t, mats}: {t: number; mats: Mats}) => {
  const {cells, studs} = useTissue();
  const d = distAt(t);
  const body = useMemo(() => inst(GEO.sphere, mats.cell, cells.length), [mats, cells.length]);
  const pins = useMemo(() => inst(GEO.stud, mats.enzyme, studs.length), [mats, studs.length]);
  const caps = useMemo(() => inst(GEO.sphere, mats.drug, studs.length), [mats, studs.length]);
  const pg = useMemo(() => inst(GEO.spike, mats.pg, studs.length * 2), [mats, studs.length]);
  const para = useMemo(() => inst(GEO.sphere, mats.paraDim, 26), [mats]);
  const haloMat = useMemo(() => new THREE.MeshBasicMaterial({map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: '#FF3B30', opacity: 0}), []);
  const hazeMat = useMemo(() => new THREE.MeshBasicMaterial({map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: '#B79CFF', opacity: 0}), []);
  const vis = win(t, T.theoMau + 1.0, T.don + 0.5, 0.6);
  const infl = viemAt(t);
  const throb = 1 + 0.05 * infl * Math.sin(t * 7);
  const pa = sm(t, T.para - 0.2, 0.01); // từ mốc này là "ví dụ paracetamol": thuốc kháng viêm đã rời các chốt
  const pOn = win(t, T.para + 0.2, T.ha + 1.8, 0.8);
  const fog = pOn * 0.55; // paracetamol: màu nhạt, mờ, báo hiệu chưa rõ
  const sz = Math.min(0.07, Math.max(0.03, d * 0.0075));
  const drift = (ci: number, out: THREE.Vector3) => {
    const c = cells[ci];
    out.set(c.p.x + 0.05 * Math.sin(t * 0.8 + c.ph), c.p.y + 0.05 * Math.sin(t * 0.65 + c.ph * 2), c.p.z + 0.04 * Math.sin(t * 0.9 + c.ph * 3));
  };
  cells.forEach((c, i) => {
    drift(i, tmpP);
    dummy.position.copy(tmpP);
    dummy.quaternion.identity();
    const s = c.r * throb * vis;
    dummy.scale.set(s * c.sq.x, s * c.sq.y, s * c.sq.z);
    dummy.updateMatrix();
    body.setMatrixAt(i, dummy.matrix);
    col.copy(CALM).lerp(RED, clamp01(infl * (0.85 + 0.3 * c.k))).lerp(LILAC, fog * 0.7);
    col.multiplyScalar(clamp01(1 + 0.16 * c.p.z));
    body.setColorAt(i, col);
  });
  body.instanceMatrix.needsUpdate = true;
  if (body.instanceColor) body.instanceColor.needsUpdate = true;
  // chốt (thụ thể) nhô ra khỏi tế bào; chuyển xanh lơ khi thuốc kháng viêm bám vào
  studs.forEach((st, i) => {
    const c = cells[st.cell];
    drift(st.cell, tmpP);
    const s = (c.r / 0.6) * vis;
    tmpP.addScaledVector(st.n, c.r * 0.93);
    dummy.position.copy(tmpP);
    stq.setFromUnitVectors(UP, st.n);
    dummy.quaternion.copy(stq);
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    pins.setMatrixAt(i, dummy.matrix);
    dummy.quaternion.identity();
    const on = pa > 0.5 ? 0 : sm(t, st.d, 0.3);
    col.copy(STUD).lerp(CYAN, on);
    pins.setColorAt(i, col);
    // thuốc kháng viêm bay từ đầu mạch tới chốt rồi đậu lại làm nắp
    const q = (t - (st.d - 0.85)) / 0.85;
    const tip = tmpP.clone().addScaledVector(st.n, 0.12 * s);
    if (q <= 0) {
      hide(caps, i);
    } else {
      const e = sm(q, 0, 1);
      const lift = Math.sin(Math.PI * Math.min(1, e)) * 0.5;
      dummy.position.set(tip.x * e, tip.y * e + lift * 0.4, tip.z * e + lift);
      const gone = 1 - sm(t, T.para - 0.3, 0.5);
      dummy.scale.setScalar((0.05 + 0.02 * (1 - e)) * s * gone * vis);
      dummy.updateMatrix();
      caps.setMatrixAt(i, dummy.matrix);
    }
  });
  pins.instanceMatrix.needsUpdate = true;
  if (pins.instanceColor) pins.instanceColor.needsUpdate = true;
  caps.instanceMatrix.needsUpdate = true;
  // hạt prostaglandin (tín hiệu đau) bay ra từ chốt chưa bị chặn; ở ví dụ paracetamol vẫn bay ra, thưa hơn
  const period = 2.2;
  studs.forEach((st, j) => {
    const c = cells[st.cell];
    for (let kk = 0; kk < 2; kk++) {
      const idx = j * 2 + kk;
      const off = st.ph + kk * (period / 2);
      const cyc = Math.floor((t - off) / period);
      const start = off + cyc * period;
      const life = (t - start) / period;
      const before = pa < 0.5 && start < st.d;
      const during = pa > 0.5 && start >= T.para + 0.2 && j % 2 === 0 && kk === 0;
      if (!(vis > 0.01 && t > T.sung - 0.2 && (before || during))) {
        hide(pg, idx);
        continue;
      }
      drift(st.cell, tmpP);
      const out = c.r * 0.97 + 0.12 + 1.05 * life;
      dummy.position.set(tmpP.x + st.n.x * out + 0.1 * Math.sin(start * 3 + life * 5), tmpP.y + st.n.y * out + 0.1 * Math.cos(start * 2 + life * 4), tmpP.z + st.n.z * out);
      dummy.scale.setScalar(sz * (c.r / 0.6) * Math.sin(Math.PI * Math.min(1, life * 1.1)) * (0.5 + infl) * vis * (during ? 0.8 : 1));
      dummy.rotation.set(life * 5, life * 4, 0);
      dummy.updateMatrix();
      pg.setMatrixAt(idx, dummy.matrix);
      dummy.rotation.set(0, 0, 0);
    }
  });
  pg.instanceMatrix.needsUpdate = true;
  // paracetamol: hạt nhạt, chập chờn, đi lòng vòng không đích (cơ chế chưa thống nhất)
  drift(0, tmpP);
  const hc = tmpP.clone();
  for (let i = 0; i < 26; i++) {
    if (pOn < 0.01) {
      hide(para, i);
      continue;
    }
    const a = i * 2.17;
    dummy.position.set(hc.x + 1.1 * Math.sin(t * 0.9 + a * 1.7) + 0.5 * Math.sin(t * 2.3 + a * 5.1), hc.y + 1.2 * Math.sin(t * 0.7 + a * 2.9) + 0.5 * Math.cos(t * 2 + a), hc.z + 0.5 + 0.4 * Math.sin(t * 1.3 + a * 0.7));
    const blink = Math.sin(t * 3 + a * 4) > 0.82 ? 0.25 : 1;
    dummy.scale.setScalar(sz * 0.9 * pOn * blink * (0.65 + 0.35 * Math.sin(t * 8 + a * 2.1)));
    dummy.updateMatrix();
    para.setMatrixAt(i, dummy.matrix);
  }
  para.instanceMatrix.needsUpdate = true;
  // quầng "đau": đỏ khi viêm, dịu xanh khi đỡ; ở ví dụ paracetamol có thêm màn sương tím lững lờ
  haloMat.color.set('#7FD6FF').lerp(RED, infl).lerp(LILAC, fog);
  haloMat.opacity = (0.1 + 0.5 * infl * (0.85 + 0.15 * Math.sin(t * 7))) * vis;
  hazeMat.opacity = 0.32 * pOn * vis;
  if (vis < 0.01) return null;
  return (
    <group position={PT_TISSUE} quaternion={TISSUE_QUAT} scale={1}>
      <mesh geometry={GEO.halo} material={haloMat} position={[0, 0, -2.9]} scale={[11, 13, 1]} renderOrder={1} />
      <mesh geometry={GEO.halo} material={haloMat} position={[HERO.p.x, HERO.p.y, -0.5]} scale={[2.8, 2.8, 1]} renderOrder={1} />
      {[0, 1, 2].map((i) => (
        <mesh key={i} geometry={GEO.halo} material={hazeMat} position={[HERO.p.x + 0.9 * Math.sin(t * 0.5 + i * 2.1), HERO.p.y + 0.8 * Math.cos(t * 0.4 + i * 1.7), 0.7 + 0.3 * i]} scale={[2.2, 2.2, 1]} renderOrder={12} />
      ))}
      <primitive object={body} />
      <primitive object={pins} />
      <primitive object={caps} />
      <primitive object={pg} />
      <primitive object={para} />
    </group>
  );
};
/* ---------- vết loét nhỏ trên thành dạ dày (s13) và vài giọt máu ---------- */
const Ulcer = ({t, mats}: {t: number; mats: Mats}) => {
  const v = win(t, T.loet - 0.4, T.than13 - 0.1, 0.4);
  const drops = useMemo(() => inst(GEO.sphere, mats.blood, 6), [mats]);
  const dv = win(t, T.chay - 0.1, Math.min(T.chay + 3.6, T.than13 - 0.1), 0.4);
  for (let i = 0; i < 6; i++) {
    const k = (((t - T.chay) * 0.35 + i / 6) % 1 + 1) % 1;
    if (dv < 0.01) {
      hide(drops, i);
      continue;
    }
    dummy.position.set(8.9 + 0.3 * Math.sin(i * 2.3), 36.3 - k * 2.4, 5.45 + 0.2 * Math.cos(i * 1.9) - 0.4 * k);
    dummy.scale.setScalar(0.1 * Math.sin(Math.PI * k) * dv);
    dummy.updateMatrix();
    drops.setMatrixAt(i, dummy.matrix);
  }
  drops.instanceMatrix.needsUpdate = true;
  if (v < 0.01) return null;
  return (
    <group position={[8.9, 36.3, 5.0]} rotation={[0.1, 0.5, 0]} scale={v}>
      <mesh material={mats.ulcer} scale={[0.62, 0.62, 0.16]} geometry={GEO.sphere} renderOrder={9} />
      <mesh material={mats.rim} renderOrder={10}>
        <torusGeometry args={[0.72, 0.09, 8, 28]} />
      </mesh>
      <primitive object={drops} position={[-8.9, -36.3, -5.0]} />
    </group>
  );
};

/* ---------- toàn cảnh ---------- */
const World = ({t}: {t: number}) => {
  const mats = useMats();
  const geo = useGeometry();
  const d = distAt(t);

  // độ mờ từng nhóm theo cảnh
  const skinOp = keyed(t, [[0, 0.22], [T.uc + 0.5, 0.22], [T.thu + 1.2, 0.04], [S(14) - 0.2, 0.04], [T.lan - 0.5, 0.1], [T.follow - 0.8, 0.22], [E(15) + 3, 0.22]]);
  const esoOp = keyed(t, [[0, 0.45], [T.uc, 0.6], [T.daday + 0.8, 0.35], [T.ruot, 0.12], [T.lan - 1, 0.12], [T.follow - 0.8, 0.3]]);
  const stomachOp = keyed(t, [[0, 0.25], [T.thu, 0.3], [S(3) + 0.2, 0.52], [E(3) + 0.3, 0.45], [T.ruot + 0.4, 0.14], [S(10), 0.1], [S(11), 0.14], [E(12), 0.14], [S(13) - 0.2, 0.5], [T.than13 - 0.5, 0.5], [T.than13 - 0.1, 0.08], [T.nguy + 0.8, 0.08], [T.nguy + 1.8, 0.22], [T.follow, 0.2]]);
  const gutOp = keyed(t, [[0, 0.1], [T.ruot - 0.6, 0.12], [T.ruot + 0.4, 0.5], [E(4) + 0.3, 0.5], [S(5) + 1, 0.2], [S(10), 0.1], [S(14), 0.16], [T.follow, 0.12]]);
  const liverOp = keyed(t, [[0, 0.14], [S(5), 0.16], [T.ghe - 0.4, 0.5], [T.gan6 + 0.6, 0.42], [T.con + 0.5, 0.36], [S(7), 0.2], [S(10), 0.3], [T.gan10 - 0.4, 0.5], [T.than10 + 0.6, 0.22], [S(11) - 0.2, 0.55], [E(12) + 0.2, 0.55], [S(13), 0.18], [S(14), 0.3], [T.follow, 0.14]]);
  const kidneyOp = keyed(t, [[0, 0.12], [T.don, 0.14], [T.than10 - 0.6, 0.7], [E(10) + 1.0, 0.65], [S(11), 0.2], [T.than13 - 0.4, 0.2], [T.than13 + 0.2, 0.75], [T.nguy + 0.8, 0.5], [S(14) + 0.4, 0.3], [T.follow, 0.12]]);
  const vesselOp = keyed(t, [[0, 0.2], [T.ruot, 0.3], [T.tham + 0.5, 0.9], [T.ghe, 0.9], [T.sung + 1, 0.8], [T.don, 0.45], [S(14) - 0.5, 0.35], [T.follow, 0.18]]);
  const quaTai = quaTaiAt(t);
  const beat = Math.pow(Math.max(0, Math.sin(t * 6.9)), 8);

  mats.skin.opacity = skinOp;
  mats.eso.opacity = esoOp;
  mats.stomach.opacity = stomachOp;
  mats.gut.opacity = gutOp;
  mats.liver.opacity = liverOp;
  mats.kidney.opacity = kidneyOp;
  mats.vein.opacity = 0.85 * vesselOp;
  mats.artery.opacity = 0.9 * vesselOp;
  mats.ureter.opacity = 0.85 * Math.min(1, kidneyOp * 1.6);
  mats.heart.opacity = 0.6 * Math.max(0.3, vesselOp);
  mats.lobule.opacity = 0.55 * clamp01((liverOp - 0.2) / 0.3);
  mats.liver.emissive.set('#4A1410').lerp(new THREE.Color('#FF8A1F'), quaTai);
  mats.liver.emissiveIntensity = 0.3 + quaTai * (0.55 + 0.2 * Math.sin(t * 6));
  mats.kidney.emissive.set('#4F1612').lerp(new THREE.Color('#FF9A3C'), win(t, T.than13, T.nguy + 1.6, 0.6) * 0.8);
  mats.kidney.emissiveIntensity = 0.3 + 0.5 * win(t, T.than13, T.nguy + 1.6, 0.6);
  mats.stomach.emissive.set('#7A2A2E').lerp(new THREE.Color('#FF8A3C'), win(t, T.loet - 0.3, T.nguy, 0.5) * 0.6);
  mats.villi.emissiveIntensity = 0.15 + 0.35 * win(t, T.dien, T.tham + 1.2, 0.6);

  // viên thuốc làm dạ dày co bóp nhẹ
  const churn = 1 + 0.02 * Math.sin(t * 2.4) * win(t, T.daday - 0.5, T.ruot, 0.6);

  const villi = useMemo(() => {
    const m = inst(GEO.villus, mats.villi, geo.villi.length);
    geo.villi.forEach((v, i) => {
      dummy.position.copy(v.p);
      dummy.quaternion.copy(v.q);
      dummy.scale.set(1, v.len, 1);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
    return m;
  }, [geo, mats]);
  const lobules = useMemo(() => {
    const m = inst(GEO.sphere, mats.lobule, geo.lob.length);
    geo.lob.forEach((mm, i) => m.setMatrixAt(i, mm));
    m.instanceMatrix.needsUpdate = true;
    return m;
  }, [geo, mats]);
  const glo = useMemo(() => inst(GEO.sphere, mats.glomer, geo.gl.length * 2), [geo, mats]);
  const glow = win(t, T.than10 + 0.5, T.than10 + 3.2, 0.5);
  geo.gl.forEach((p, i) => {
    for (let k = 0; k < 2; k++) {
      const idx = i * 2 + k;
      const sx = k === 0 ? 1 : -1;
      dummy.position.set(7.2 * sx + p.x * (k === 0 ? 1 : -1), 34 + p.y + (k === 1 ? -0.8 : 0), -4.5 + p.z + (k === 1 ? -0.4 : 0));
      dummy.scale.setScalar(0.085 * (k === 0 ? glow * (0.6 + 0.4 * Math.sin(t * 5 + i)) : 0.0));
      dummy.updateMatrix();
      glo.setMatrixAt(idx, dummy.matrix);
    }
  });
  glo.instanceMatrix.needsUpdate = true;

  const mouthOp = keyed(t, [[0, 1], [T.uc + 0.6, 0.5], [T.thu + 1, 0], [T.follow - 0.8, 0], [E(15) + 3, 1]]);
  mats.mouth.opacity = 0.9 * mouthOp;

  return (
    <>
      <Env />
      <Lights t={t} />
      <mesh geometry={geo.body} material={mats.skin} renderOrder={12} frustumCulled={false} />
      <Tube t={geo.armL.g} mat={mats.skin} order={12} />
      <Tube t={geo.armR.g} mat={mats.skin} order={12} />
      {mouthOp > 0.02 && <mesh material={mats.mouth} geometry={GEO.sphere} position={[0, 86.4, 10.3]} scale={[1.7, 0.5, 0.7]} renderOrder={13} />}

      <Esophagus t={t} mats={mats} op={esoOp} />
      <group position={[4, 38.5, 2]} scale={churn}>
        <group position={[-4, -38.5, -2]}>
          <Tube t={geo.stomach.g} mat={mats.stomach} order={5} />
        </group>
      </group>
      <Tube t={geo.gut.g} mat={mats.gut} order={4} />
      <primitive object={villi} />

      <Tube t={geo.aorta.g} mat={mats.artery} />
      <Tube t={geo.armA.g} mat={mats.artery} />
      <Tube t={geo.renL.g} mat={mats.artery} />
      <Tube t={geo.renR.g} mat={mats.artery} />
      <Tube t={geo.ivc.g} mat={mats.vein} />
      <Tube t={geo.portal.g} mat={mats.vein} />
      <Tube t={geo.smv.g} mat={mats.vein} />
      {geo.branches.map((b, i) => (
        <Tube key={i} t={b.g} mat={mats.vein} />
      ))}
      {geo.liverBr.map((b, i) => (
        <Tube key={`l${i}`} t={b.g} mat={mats.vein} order={3} />
      ))}
      <Tube t={geo.uretL.g} mat={mats.ureter} />
      <Tube t={geo.uretR.g} mat={mats.ureter} />

      <mesh geometry={GEO.heart} material={mats.heart} position={[2.0, 56, 0.8]} rotation={[0, 0, 0.5]} scale={[3.3 * (1 + 0.05 * beat), 4.3 * (1 + 0.05 * beat), 3.0 * (1 + 0.05 * beat)]} renderOrder={6} />
      <group position={[0, 41.5, 2.8]} scale={1 + 0.012 * quaTai * Math.sin(t * 9)}>
        <mesh geometry={GEO.liver} material={mats.liver} renderOrder={6} />
      </group>
      <primitive object={lobules} />
      <mesh geometry={GEO.kidney} material={mats.kidney} position={[7.2, 34, -4.5]} renderOrder={6} />
      <mesh geometry={GEO.kidney} material={mats.kidney} position={[-7.0, 33.2, -4.9]} scale={[-1, 1, 1]} renderOrder={6} />
      <primitive object={glo} />

      <PillAndSwarm t={t} mats={mats} />
      <MetaSwarm t={t} mats={mats} />
      <LiverStream t={t} mats={mats} />
      <Tissue t={t} mats={mats} />
      <Ulcer t={t} mats={mats} />
    </>
  );
};

export const Scene = ({t}: {t: number}) => {
  const {camera} = useThree();
  configureCamera(camera as THREE.PerspectiveCamera, t);
  void PT_NORMAL;
  void IVC;
  return <World t={t} />;
};
