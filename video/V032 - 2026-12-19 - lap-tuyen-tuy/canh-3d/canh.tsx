/* Cảnh 3D của V032 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Thứ tự kể: mở đầu cả vùng bụng trên đã lắp, Bản 1 thân tuỵ (kèm dạ dày, cột sống, tá tràng, lách), Bản 2 ống tuỵ và ống mật, Bản 3 men cắt thức ăn (kính lúp),
   Bản 4 tiểu đảo (kính lúp), Bản 5 tế bào beta, insulin và cửa tế bào, Bản 6 tế bào an-pha, glucagon nhắn gan, Bản 7 vòng điều hoà; rồi cả cụm chạy một vòng.
   Thật (BodyParts3D): tuỵ (kể cả ống tuỵ chính), tá tràng, dạ dày, lách, gan, túi mật, ống mật, năm đốt sống. Vẽ bằng code: tô vùng đầu/thân/đuôi tuỵ, chấm tiểu đảo,
   các kính lúp (men, thức ăn, tiểu đảo, tế bào, đường, insulin, glucagon, cửa tế bào), hạt dịch tuỵ / dịch mật / glucagon / đường (hình minh hoạ). */
import {useEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {useParts, useReleaseOnFirstFrame, type Parts} from './mo-hinh';
import {cameraAt, configureCamera} from './may-quay';
import {S, T, clamp01, smooth, sm, win} from './moc';
import * as H from './hinh';
import {
  FLOWS, allAt, alphaColorAt, betaColorAt, bodyAt, cellSceneAt, doorOpenAt, dotsAt, duodenumAt, ductAt, enzStageAt, flash, flowK, foodCutAt, gallAt, glassAt, headAt, hookAt,
  isletAt, isletStageAt, keyArriveAt, liverAt, spineAt, spleenAt, stomachAt, sugarLevelAt, tailAt,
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
  // khoảng cách đèn tỉ lệ với khoảng cách máy quay để đèn luôn ở cùng một phía của chủ thể, kể cả khi phóng rất to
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

const BASE_CELL = '#BFE6EA';
const makeMats = () => ({
  pancreas: phys('#FFFFFF', {roughness: 0.4, clearcoat: 0.5, vertexColors: true}),
  duct: phys('#FFF0A0', {roughness: 0.3, clearcoat: 0.7, emissive: new THREE.Color('#FFE27A'), emissiveIntensity: 0.35}),
  duodenum: phys('#F3D060', {roughness: 0.36, clearcoat: 0.5}),
  stomach: phys('#EC9690', {roughness: 0.3, clearcoat: 0.6}),
  spleen: phys('#A877D8', {roughness: 0.4, clearcoat: 0.5}),
  liver: phys('#C7604F', {roughness: 0.35, clearcoat: 0.6}),
  gall: phys('#45C795', {roughness: 0.3, clearcoat: 0.8}),
  bile: phys('#B5DB3E', {roughness: 0.3, clearcoat: 0.6}),
  bone: phys('#EADFC9', {roughness: 0.55, clearcoat: 0.2}),
  // kính lúp
  backdrop: new THREE.MeshBasicMaterial({color: '#0B2D45', transparent: true, opacity: 0.96, depthWrite: false}),
  disc: new THREE.MeshBasicMaterial({color: '#0A3550', transparent: true, opacity: 0.92, depthWrite: false}),
  ring: new THREE.MeshBasicMaterial({color: '#BDEBFF', transparent: true, opacity: 0.85, depthWrite: false}),
  beta: phys(BASE_CELL, {roughness: 0.35, clearcoat: 0.8}),
  alpha: phys(BASE_CELL, {roughness: 0.35, clearcoat: 0.8}),
  other: phys('#8FB6C0', {roughness: 0.4, clearcoat: 0.6}),
  vessel: phys('#E5484D', {roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.45, depthWrite: false}),
  sugar: phys('#FFE14D', {roughness: 0.2, emissive: new THREE.Color('#FFC400'), emissiveIntensity: 0.55}),
  keyMat: phys('#5AA8FF', {roughness: 0.25, clearcoat: 0.9, emissive: new THREE.Color('#2F7CFF'), emissiveIntensity: 0.55}),
  star: phys('#FF9A3D', {roughness: 0.25, clearcoat: 0.9, emissive: new THREE.Color('#FF7A10'), emissiveIntensity: 0.6}),
  wall: phys('#2F8AA0', {roughness: 0.4, clearcoat: 0.6}),
  doorMat: phys('#F2B84B', {roughness: 0.3, clearcoat: 0.8}),
  cellIn: new THREE.MeshBasicMaterial({color: '#2A9AA8', transparent: true, opacity: 0.55, depthWrite: false}),
  bloodIn: new THREE.MeshBasicMaterial({color: '#E5484D', transparent: true, opacity: 0.28, depthWrite: false}),
  wallHead: phys('#7FD4E6', {roughness: 0.3, clearcoat: 0.8}),
  glycogen: phys('#F4DDA0', {roughness: 0.4, clearcoat: 0.5}),
  carb: phys('#F5A540', {roughness: 0.3, clearcoat: 0.8}),
  fat: phys('#FFE066', {roughness: 0.2, clearcoat: 0.9}),
  protein: phys('#E0607A', {roughness: 0.3, clearcoat: 0.8}),
  enzyme: phys('#7FF0D0', {roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.9, emissive: new THREE.Color('#3BD9B0'), emissiveIntensity: 0.5}),
});
type Mats = ReturnType<typeof makeMats>;

const setOpacity = (mat: THREE.Material, opacity: number, base = 1) => {
  const tr = base < 1 || opacity < 0.995;
  if (mat.transparent !== tr) {
    mat.transparent = tr;
    mat.needsUpdate = true;
  }
  mat.opacity = opacity * base;
  mat.depthWrite = !tr;
};
const glow = (mat: THREE.MeshPhysicalMaterial, g: number, color = '#FFFFFF', gain = 0.5) => {
  mat.emissive.set(color);
  mat.emissiveIntensity = gain * g;
};

/** Bộ phận hiện dần: phóng nhẹ từ 0,6 tới 1 quanh điểm pivot, mờ vào */
const Pop = ({k, pivot, children}: {k: number; pivot: H.V3; children: React.ReactNode}) => {
  if (k < 0.005) return null;
  const s = 0.6 + 0.4 * smooth(clamp01(k));
  return (
    <group position={pivot} scale={[s, s, s]}>
      <group position={[-pivot[0], -pivot[1], -pivot[2]]}>{children}</group>
    </group>
  );
};
const vec = (v: THREE.Vector3): H.V3 => [v.x, v.y, v.z];

/* ---------- tô màu vùng đầu / thân / đuôi tuỵ (màu đỉnh, tính lại từng khung) ---------- */
const PAN_BASE = new THREE.Color('#F4A27E');
const PAN_HEAD = new THREE.Color('#FFB23E');
const PAN_BODY = new THREE.Color('#FF8DA6');
const PAN_TAIL = new THREE.Color('#B78CFF');
const sstep = (a: number, b: number, v: number) => smooth(clamp01((v - a) / (b - a)));
const makePancreasGeo = (src: THREE.BufferGeometry) => {
  const g = src.clone();
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(src.getAttribute('position').count * 3), 3));
  const pos = g.getAttribute('position');
  let lo = 1e9;
  let hi = -1e9;
  for (let i = 0; i < pos.count; i++) {
    lo = Math.min(lo, pos.getX(i));
    hi = Math.max(hi, pos.getX(i));
  }
  const u = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) u[i] = (pos.getX(i) - lo) / (hi - lo);
  return {geo: g, u};
};
const paintPancreas = (pg: {geo: THREE.BufferGeometry; u: Float32Array}, t: number) => {
  const kh = headAt(t);
  const kt = tailAt(t);
  const kb = bodyAt(t);
  const col = pg.geo.getAttribute('color') as THREE.BufferAttribute;
  const c = new THREE.Color();
  for (let i = 0; i < pg.u.length; i++) {
    const u = pg.u[i];
    const wh = 1 - sstep(0.3, 0.46, u);
    const wt = sstep(0.7, 0.86, u);
    const wb = 1 - wh - wt;
    c.copy(PAN_BASE);
    c.lerp(PAN_HEAD, kh * wh);
    c.lerp(PAN_TAIL, kt * wt);
    c.lerp(PAN_BODY, Math.max(kb * 0.85, 0) * wb);
    col.setXYZ(i, c.r, c.g, c.b);
  }
  col.needsUpdate = true;
};

/* ---------- hình dựng sẵn ---------- */
const makeGeos = (parts: Parts) => ({
  pancreas: makePancreasGeo(parts.tuy),
  capillary: H.tube(H.CAPILLARY, H.CAP_R, 80, 12),
  halfLeft: new THREE.CircleGeometry(H.DISC_R - 0.05, 48, Math.PI / 2, Math.PI),
  halfRight: new THREE.CircleGeometry(H.DISC_R - 0.05, 48, -Math.PI / 2, Math.PI),
  enzymeTube: H.tube(H.curve([[6.4, 6.3, 0.4], [5.5, 5.6, 0.5], H.ENZYME_FROM]), 0.5, 20, 10),
  sphere: new THREE.SphereGeometry(1, 20, 16),
  small: new THREE.SphereGeometry(1, 12, 10),
  box: new THREE.BoxGeometry(1, 1, 1),
  octa: new THREE.OctahedronGeometry(1, 0),
  star: new THREE.OctahedronGeometry(1, 0),
  ring: new THREE.TorusGeometry(1, 0.34, 12, 24),
  shaft: new THREE.CylinderGeometry(0.22, 0.22, 1, 12),
});
type Geos = ReturnType<typeof makeGeos>;

/* ---------- hạt sáng chạy dọc đường dịch ---------- */
const FLOW_COLOR = {juice: '#7FF0D0', bile: '#C8F04A', glucagon: '#FF9A3D', liverSugar: '#FFE14D'} as const;
const FLOW_SIZE = {juice: 0.17, bile: 0.16, glucagon: 0.24, liverSugar: 0.19} as const;
const FLOW_PATH = {juice: H.DUCT_PATH, bile: H.BILE_PATH, glucagon: H.TO_LIVER, liverSugar: H.FROM_LIVER} as const;
const Flows = ({t}: {t: number}) => {
  const items: React.ReactNode[] = [];
  FLOWS.forEach((f, fi) => {
    const k = flowK(t, f);
    if (k < 0.01) return;
    const path = FLOW_PATH[f.id];
    const r = FLOW_SIZE[f.id];
    for (let i = 0; i < f.n; i++) {
      const u = (((t - f.a) / f.cycle + i / f.n) % 1 + 1) % 1;
      const p = path.getPointAt(u);
      const fade = Math.pow(Math.sin(Math.PI * u), 0.6) * k;
      items.push(
        <group key={`${fi}-${i}`} position={p}>
          <mesh renderOrder={30}>
            <sphereGeometry args={[r * 2.1, 14, 10]} />
            <meshBasicMaterial color={FLOW_COLOR[f.id]} transparent opacity={0.22 * fade} depthTest={false} depthWrite={false} />
          </mesh>
          <mesh renderOrder={31}>
            <sphereGeometry args={[r, 14, 10]} />
            <meshBasicMaterial color="#FFFFFF" transparent opacity={fade} depthTest={false} depthWrite={false} />
          </mesh>
        </group>,
      );
    }
  });
  return <group>{items}</group>;
};

/* ---------- chấm tiểu đảo rải trong tuỵ ---------- */
const IsletDots = ({t}: {t: number}) => {
  const k = dotsAt(t);
  if (k < 0.01) return null;
  const show = sm(t, T.scatter - 0.1, 2.4) * H.ISLET_DOTS.length;
  return (
    <group>
      {H.ISLET_DOTS.map((d, i) => {
        const a = clamp01(show - i) * k;
        if (a < 0.02) return null;
        const pulse = 1 + 0.25 * Math.sin(t * 3.2 + d.ph);
        return (
          <group key={i} position={d.p}>
            <mesh renderOrder={30}>
              <sphereGeometry args={[d.r * 2.6 * pulse, 12, 10]} />
              <meshBasicMaterial color="#8FF3FF" transparent opacity={0.25 * a} depthTest={false} depthWrite={false} />
            </mesh>
            <mesh renderOrder={31}>
              <sphereGeometry args={[d.r * pulse, 12, 10]} />
              <meshBasicMaterial color="#E9FDFF" transparent opacity={a} depthTest={false} depthWrite={false} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/* ---------- gan: các gói đường dự trữ (glycogen) bên trong, vẽ ---------- */
const GLYCO = Array.from({length: 16}, (_, i) => new THREE.Vector3(-9.5 + 5.2 * H.hash(i + 41), 2.2 + 6.5 * H.hash(i + 47), -2.0 + 4.4 * H.hash(i + 53)));
const Glycogen = ({t, geos, mats}: {t: number; geos: Geos; mats: Mats}) => {
  const k = liverAt(t) * (1 - sm(t, T.store + 0.2, 1.6));
  if (k < 0.02) return null;
  const grow = sm(t, T.tellLiver, 0.8);
  return (
    <group>
      {GLYCO.map((p, i) => (
        <mesh key={i} geometry={geos.box} material={mats.glycogen} position={p} scale={0.8 * k * grow} rotation={[i, i * 1.7, 0]} renderOrder={5} />
      ))}
    </group>
  );
};

/* ---------- kính lúp: bàn nền tròn ---------- */
const hashQ = H.hash;
const Disc = ({k, mats, geos}: {k: number; mats: Mats; geos: Geos}) => {
  setOpacity(mats.disc, k, 0.92);
  setOpacity(mats.ring, k, 0.85);
  void geos;
  setOpacity(mats.backdrop, k, 0.96);
  return (
    <>
      <mesh material={mats.backdrop} position={[0, 0, -0.62]} renderOrder={4}>
        <planeGeometry args={[400, 400]} />
      </mesh>
      <mesh material={mats.disc} position={[0, 0, -0.5]} renderOrder={5}>
        <circleGeometry args={[H.DISC_R, 64]} />
      </mesh>
      <mesh material={mats.ring} position={[0, 0, -0.45]} renderOrder={5}>
        <ringGeometry args={[H.DISC_R, H.DISC_R + 0.2, 64]} />
      </mesh>
    </>
  );
};

/** Chìa khoá insulin: vòng tròn ở một đầu, thân dài, hai răng; trục dọc theo +X cục bộ */
const KeyShape = ({mats, geos, scale, rot = 0}: {mats: Mats; geos: Geos; scale: number; rot?: number}) => (
  <group scale={scale} rotation={[0, 0, rot]} renderOrder={40}>
    <mesh geometry={geos.ring} material={mats.keyMat} position={[-0.7, 0, 0]} scale={0.45} />
    <mesh geometry={geos.shaft} material={mats.keyMat} position={[0.25, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1.5, 1]} />
    <mesh geometry={geos.box} material={mats.keyMat} position={[0.75, -0.2, 0]} scale={[0.22, 0.4, 0.3]} />
    <mesh geometry={geos.box} material={mats.keyMat} position={[0.42, -0.2, 0]} scale={[0.22, 0.4, 0.3]} />
  </group>
);

/* ---------- kính lúp men cắt thức ăn ---------- */
const FOOD_MAT = {carb: 'carb', fat: 'fat', protein: 'protein'} as const;
const ease = (f: number) => f * f * (3 - 2 * f);
const EnzymeStage = ({t, mats, geos}: {t: number; mats: Mats; geos: Geos}) => {
  const k = enzStageAt(t);
  if (k < 0.01) return null;
  const parts: React.ReactNode[] = [];
  H.FOODS.forEach((f, fi) => {
    const cut = foodCutAt(t, f.id);
    const mat = mats[FOOD_MAT[f.id]];
    setOpacity(mat, k, 1);
    for (let i = 0; i < f.pieces; i++) {
      const a = (i / f.pieces) * Math.PI * 2 + fi;
      const ring = i === 0 ? 0 : 1;
      const base = new THREE.Vector3(Math.cos(a) * 0.62 * ring, Math.sin(a) * 0.62 * ring, 0.4 * (hashQ(i + fi * 7) - 0.5));
      const dir = base.clone().normalize();
      if (i === 0) dir.set(hashQ(fi + 2) - 0.5, hashQ(fi + 9) - 0.5, 0).normalize();
      const away = 1 + cut * 2.6 * (0.7 + 0.6 * hashQ(i + fi));
      const p = new THREE.Vector3(f.p[0], f.p[1], f.p[2]).add(base.clone().multiplyScalar(f.r * 0.95)).addScaledVector(dir, cut * f.r * 1.4 * away * 0.5);
      const drift = cut * 0.25;
      p.x += Math.sin(t * 1.3 + i) * drift;
      p.y += Math.cos(t * 1.1 + i * 2) * drift;
      const sc = f.r * (i === 0 ? 0.62 : 0.5) * (1 - 0.5 * cut);
      const geo = f.id === 'carb' ? geos.box : f.id === 'protein' ? geos.octa : geos.sphere;
      parts.push(<mesh key={`${f.id}${i}`} geometry={geo} material={mat} position={p} scale={sc} rotation={[i + cut * 2, i * 0.7 + cut * 3, 0]} renderOrder={6} />);
    }
    // giọt men bay tới khối thức ăn rồi tan
    for (let d = 0; d < 4; d++) {
      const t0 = T[f.id] - 0.35 - 0.12 * d;
      const u = clamp01((t - t0) / 0.75);
      if (u <= 0 || u >= 1) continue;
      const e = ease(u);
      const from = new THREE.Vector3(...H.ENZYME_FROM);
      const to = new THREE.Vector3(f.p[0] + (hashQ(d + fi) - 0.5) * 1.4, f.p[1] + (hashQ(d + fi + 5) - 0.5) * 1.4, f.p[2] + 0.9);
      const p = from.clone().lerp(to, e);
      p.y += Math.sin(Math.PI * e) * 1.0;
      const s = 0.42 * (1 - 0.6 * u);
      parts.push(<mesh key={`e${f.id}${d}`} geometry={geos.sphere} material={mats.enzyme} position={p} scale={s} renderOrder={9} />);
    }
  });
  // vài giọt men lơ lửng chờ ở miệng ống
  for (let i = 0; i < 3; i++) {
    const u = (((t * 0.4 + i / 3) % 1) + 1) % 1;
    parts.push(
      <mesh key={`w${i}`} geometry={geos.sphere} material={mats.enzyme} position={[H.ENZYME_FROM[0] + 1.6 - 1.6 * u, H.ENZYME_FROM[1] + 1.6 - 1.6 * u, H.ENZYME_FROM[2]]} scale={0.32 * Math.sin(Math.PI * u)} renderOrder={9} />,
    );
  }
  return (
    <group position={H.STAGE_E.toArray()} scale={[H.STAGE_SCALE, H.STAGE_SCALE, H.STAGE_SCALE]}>
      <Disc k={k} mats={mats} geos={geos} />
      <mesh geometry={geos.enzymeTube} material={mats.enzyme} renderOrder={7} />
      {parts}
    </group>
  );
};

/* ---------- kính lúp tiểu đảo: tế bào, mạch, đường, insulin, glucagon ---------- */
const BETA_NEAR = H.CELLS.map((c, i) => ({c, i}))
  .filter((x) => x.c.kind === 'beta')
  .map((x) => ({...x, u: H.capillaryNear(x.c.p)}))
  .sort((a, b) => new THREE.Vector3(...a.c.p).distanceTo(H.CAPILLARY.getPoint(a.u)) - new THREE.Vector3(...b.c.p).distanceTo(H.CAPILLARY.getPoint(b.u)))
  .slice(0, 7);
const ALPHA_NEAR = H.CELLS.map((c, i) => ({c, i}))
  .filter((x) => x.c.kind === 'alpha')
  .map((x) => ({...x, u: H.capillaryNear(x.c.p)}))
  .sort((a, b) => new THREE.Vector3(...a.c.p).distanceTo(H.CAPILLARY.getPoint(a.u)) - new THREE.Vector3(...b.c.p).distanceTo(H.CAPILLARY.getPoint(b.u)))
  .slice(0, 6);

const SUGAR_N = 16;
const IsletContent = ({t, k, mats, geos}: {t: number; k: number; mats: Mats; geos: Geos}) => {
  if (k < 0.01) return null;
  const bc = betaColorAt(t);
  const ac = alphaColorAt(t);
  (mats.beta.color as THREE.Color).set(BASE_CELL).lerp(new THREE.Color('#6A86FF'), bc);
  (mats.alpha.color as THREE.Color).set(BASE_CELL).lerp(new THREE.Color('#FF9A3D'), ac);
  glow(mats.beta, flash(t, T.makeInsulin) * bc, '#9DB2FF', 0.5);
  glow(mats.alpha, flash(t, T.makeGlucagon) * ac, '#FFC48A', 0.5);
  setOpacity(mats.vessel, k, 0.45);
  const s = 0.6 + 0.4 * smooth(k);
  const items: React.ReactNode[] = [];
  const level = sugarLevelAt(t);
  // hạt đường chạy dọc mạch; nhiều ít theo mức đường
  for (let i = 0; i < SUGAR_N; i++) {
    const show = clamp01((level * SUGAR_N - i) / 1.2);
    if (show < 0.02) continue;
    const u = (((t * 0.11 + i / SUGAR_N) % 1) + 1) % 1;
    const p = H.CAPILLARY.getPoint(u);
    p.x += 0.0;
    p.y += 0.28 * Math.sin(i * 2.3 + t * 2);
    p.z += 0.7;
    items.push(<mesh key={`g${i}`} geometry={geos.small} material={mats.sugar} position={p} scale={0.3 * show * k} renderOrder={12} />);
  }
  // insulin: hiện ở sát tế bào beta rồi rời vào mạch
  BETA_NEAR.forEach((b, j) => {
    const tp = T.makeInsulin + 0.15 + 0.2 * j;
    const tr = T.signal + 0.15 * j;
    const born = sm(t, tp, 0.5);
    if (born < 0.01) return;
    const mv = sm(t, tr, 1.0);
    const cpos = new THREE.Vector3(...b.c.p);
    const q = H.CAPILLARY.getPoint(b.u);
    q.z += 0.6;
    const out = cpos.clone().add(new THREE.Vector3(0, 0, b.c.r + 0.7));
    let p = out.clone().lerp(q, ease(mv));
    // sau khi vào mạch thì trôi xuôi dòng máu rồi mờ dần
    const drift = sm(t, tr + 1.0, 2.2);
    if (drift > 0) {
      const u2 = Math.min(0.999, b.u + 0.5 * drift * (1 - b.u));
      p = H.CAPILLARY.getPoint(u2);
      p.z += 0.6;
    }
    const fade = 1 - sm(t, tr + 2.0, 0.9);
    const hover = born * (0.8 + 0.1 * Math.sin(t * 4 + j));
    items.push(<group key={`i${j}`} position={p}><KeyShape mats={mats} geos={geos} scale={0.95 * hover * fade * k} rot={0.6 + 0.3 * Math.sin(t * 2 + j) - 1.4 * mv} /></group>);
  });
  // glucagon: ngôi sao nhỏ ở tế bào an-pha
  ALPHA_NEAR.forEach((a, j) => {
    const tp = T.makeGlucagon + 0.1 + 0.15 * j;
    const tr = T.makeGlucagon + 0.8 + 0.1 * j;
    const born = sm(t, tp, 0.5);
    if (born < 0.01) return;
    const mv = sm(t, tr, 0.9);
    const cpos = new THREE.Vector3(...a.c.p);
    const q = H.CAPILLARY.getPoint(a.u);
    q.z += 0.6;
    const out = cpos.clone().add(new THREE.Vector3(0, 0, a.c.r + 0.6));
    const p = out.clone().lerp(q, ease(mv));
    const fade = 1 - sm(t, T.tellLiver - 0.6, 0.45);
    items.push(<mesh key={`a${j}`} geometry={geos.star} material={mats.star} position={p} scale={[0.42 * born * fade * k, 0.42 * born * fade * k, 0.2 * born * fade * k]} rotation={[0, 0, t * 1.5 + j]} renderOrder={12} />);
  });
  return (
    <group scale={[s, s, s]}>
      <mesh geometry={geos.capillary} material={mats.vessel} renderOrder={6} />
      {H.CELLS.map((c, i) => {
        const bob = 0.07 * Math.sin(t * 1.6 + i);
        return (
          <mesh key={i} geometry={geos.sphere} material={mats[c.kind]} position={[c.p[0], c.p[1] + bob, c.p[2]]} scale={c.r * k} renderOrder={8 + (c.p[2] > 0 ? 1 : 0)} />
        );
      })}
      {items}
    </group>
  );
};

/* ---------- kính lúp cửa tế bào: chìa khoá insulin mở cửa, đường chui vào ---------- */
const WALL_HEADS = Array.from({length: 17}, (_, i) => -6.4 + i * 0.8).filter((y) => Math.abs(y) > H.DOOR_H / 2 + 0.3);
const CellContent = ({t, k, mats, geos}: {t: number; k: number; mats: Mats; geos: Geos}) => {
  if (k < 0.01) return null;
  setOpacity(mats.vessel, k, 0.45);
  setOpacity(mats.cellIn, k, 0.55);
  setOpacity(mats.bloodIn, k, 0.28);
  const s = 0.6 + 0.4 * smooth(k);
  const open = doorOpenAt(t);
  const arrive = keyArriveAt(t);
  const hole: H.V3 = [H.WALL_X - 0.2, 0.0, 1.0];
  // chìa khoá bay từ phía máu tới lỗ khoá, rồi xoay
  const from = new THREE.Vector3(-5.2, 3.6, 1.6);
  const kp = from.clone().lerp(new THREE.Vector3(...hole), ease(arrive));
  kp.y += Math.sin(Math.PI * arrive) * 1.3;
  const turn = sm(t, T.open - 0.15, 0.5);
  const items: React.ReactNode[] = [];
  const sugarY = [-2.6, -1.3, 0.0, 1.3, 2.6, -1.9, 0.7, 1.9, -0.6, 1.5];
  sugarY.forEach((y0, i) => {
    // trước khi cửa mở, đường quanh quẩn ở phía máu; sau khi mở thì chui qua cửa vào trong tế bào
    const go = sm(t, T.glucoseIn - 0.2 + 0.2 * i, 1.7);
    let px = -4.4 + 0.45 * Math.sin(t * 1.3 + i) + go * 9.0;
    if (open < 0.5) px = Math.min(px, H.WALL_X - 1.4);
    const through = smooth(clamp01((px - (H.WALL_X - 1.6)) / 1.6));
    const py = y0 * (1 - 0.7 * through) * (1 + 0.15 * smooth(clamp01((px - H.WALL_X - 1) / 3))) + 0.2 * Math.sin(t * 2 + i);
    items.push(<mesh key={`s${i}`} geometry={geos.small} material={mats.sugar} position={[px, py, 0.6]} scale={0.46 * k} renderOrder={12} />);
  });
  // năng lượng: tia sáng toả quanh các hạt đường đã vào
  const en = sm(t, T.energy - 0.2, 0.8);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + t * 0.8;
    const r = 1.2 + 2.0 * en;
    items.push(
      <mesh key={`n${i}`} geometry={geos.star} material={mats.star} position={[3.9 + Math.cos(a) * r, Math.sin(a) * r, 0.5]} scale={[0.42 * en * k, 0.42 * en * k, 0.2]} rotation={[0, 0, a + t]} renderOrder={12} />,
    );
  }
  return (
    <group scale={[s, s, s]}>
      {/* máu bên trái, nội bào bên phải */}
      <mesh geometry={geos.halfLeft} material={mats.bloodIn} position={[0, 0, -0.3]} renderOrder={5.5} />
      <mesh geometry={geos.halfRight} material={mats.cellIn} position={[0, 0, -0.3]} renderOrder={5.5} />
      <mesh geometry={geos.box} material={mats.wall} position={[H.WALL_X, (H.DOOR_H / 2 + 6.9) / 2, 0]} scale={[H.WALL_W, 6.9 - H.DOOR_H / 2, 1.6]} renderOrder={6} />
      <mesh geometry={geos.box} material={mats.wall} position={[H.WALL_X, -(H.DOOR_H / 2 + 6.9) / 2, 0]} scale={[H.WALL_W, 6.9 - H.DOOR_H / 2, 1.6]} renderOrder={6} />
      {WALL_HEADS.map((y, i) => (
        <group key={i}>
          <mesh geometry={geos.small} material={mats.wallHead} position={[H.WALL_X - H.WALL_W / 2 - 0.1, y, 0.5]} scale={0.34 * k} renderOrder={7} />
          <mesh geometry={geos.small} material={mats.wallHead} position={[H.WALL_X + H.WALL_W / 2 + 0.1, y, 0.5]} scale={0.34 * k} renderOrder={7} />
        </group>
      ))}
      {open < 0.98 && (
        <group position={[H.WALL_X, open * (H.DOOR_H + 0.4), 0]}>
          <mesh geometry={geos.box} material={mats.doorMat} scale={[H.WALL_W * 0.96, H.DOOR_H, 1.6]} renderOrder={7} />
          <mesh position={[0, 0.3, 0.85]} renderOrder={8}>
            <circleGeometry args={[0.36, 20]} />
            <meshBasicMaterial color="#5A3A10" />
          </mesh>
          <mesh position={[0, -0.25, 0.85]} renderOrder={8}>
            <planeGeometry args={[0.2, 0.7]} />
            <meshBasicMaterial color="#5A3A10" />
          </mesh>
        </group>
      )}
      <group position={kp}>
        <KeyShape mats={mats} geos={geos} scale={1.3 * k} rot={-1.5708 * turn} />
      </group>
      {items}
    </group>
  );
};
/* ---------- toàn bộ cụm cơ quan thật ---------- */
const System = ({t, parts, geos, mats}: {t: number; parts: Parts; geos: Geos; mats: Mats}) => {
  // trong kính lúp, các cơ quan thật mờ đi (chỉ còn tuỵ làm nền phía sau tấm nền tối)
  const vis = 1 - Math.max(enzStageAt(t), isletStageAt(t));
  const st = stomachAt(t) * vis;
  const sp = spineAt(t) * vis;
  const du = duodenumAt(t) * vis;
  const spl = spleenAt(t) * vis;
  const gb = gallAt(t) * vis;
  const lv = liverAt(t) * vis;
  const dc = ductAt(t);
  const glass = glassAt(t);
  paintPancreas(geos.pancreas, t);
  setOpacity(mats.stomach, st, 0.42);
  setOpacity(mats.bone, sp, 0.7);
  setOpacity(mats.duodenum, du, 0.95);
  setOpacity(mats.spleen, spl, 0.9);
  setOpacity(mats.gall, gb, 0.9);
  setOpacity(mats.bile, gb, 0.95);
  setOpacity(mats.liver, lv, 0.48);
  setOpacity(mats.duct, dc, 0.95);
  setOpacity(mats.pancreas, (1 - 0.55 * glass) * vis, 1);
  glow(mats.pancreas, flash(t, T.body) + 0.3 * flash(t, T.fish), '#FFD9CC', 0.3);
  glow(mats.duodenum, flash(t, T.duodenum), '#FFF2B0', 0.45);
  glow(mats.stomach, flash(t, T.stomach), '#FFD9D6', 0.4);
  glow(mats.spleen, flash(t, T.spleen), '#E8D0FF', 0.45);
  glow(mats.bone, flash(t, T.spine), '#FFFFFF', 0.25);
  glow(mats.gall, flash(t, T.bile), '#CFFFE8', 0.45);
  glow(mats.liver, flash(t, T.tellLiver), '#FFB8AA', 0.35);
  const hookRot = 0;
  return (
    <group rotation={[0, hookRot, 0]}>
      <mesh geometry={geos.pancreas.geo} material={mats.pancreas} renderOrder={2} frustumCulled={false} />
      {dc > 0.01 && <mesh geometry={parts['ong-tuy']} material={mats.duct} renderOrder={3} frustumCulled={false} />}
      {du > 0.01 && (
        <Pop k={du} pivot={vec(H.DUODENUM_C)}>
          <mesh geometry={parts['ta-trang']} material={mats.duodenum} renderOrder={1} frustumCulled={false} />
        </Pop>
      )}
      {st > 0.01 && (
        <Pop k={st} pivot={vec(H.STOMACH_C)}>
          <mesh geometry={parts['da-day']} material={mats.stomach} renderOrder={6} frustumCulled={false} />
        </Pop>
      )}
      {sp > 0.01 && (
        <Pop k={sp} pivot={[0, 0, -4]}>
          <mesh geometry={parts['cot-song']} material={mats.bone} renderOrder={0} frustumCulled={false} />
        </Pop>
      )}
      {spl > 0.01 && (
        <Pop k={spl} pivot={vec(H.SPLEEN_C)}>
          <mesh geometry={parts.lach} material={mats.spleen} renderOrder={1} frustumCulled={false} />
        </Pop>
      )}
      {gb > 0.01 && (
        <Pop k={gb} pivot={vec(H.GALLBLADDER_C)}>
          <mesh geometry={parts['tui-mat']} material={mats.gall} renderOrder={2} frustumCulled={false} />
          <mesh geometry={parts['ong-mat']} material={mats.bile} renderOrder={2} frustumCulled={false} />
        </Pop>
      )}
      {lv > 0.01 && (
        <Pop k={lv} pivot={vec(H.LIVER_C)}>
          <mesh geometry={parts.gan} material={mats.liver} renderOrder={4} frustumCulled={false} />
        </Pop>
      )}
      <Glycogen t={t} geos={geos} mats={mats} />
      <IsletDots t={t} />
      <Flows t={t} />
    </group>
  );
};

export const Scene = ({t}: {t: number}) => {
  const parts = useParts();
  const mats = useMemo(() => makeMats(), []);
  const geos = useMemo(() => (parts ? makeGeos(parts) : null), [parts]);
  if (!parts || !geos) return null;
  return <SceneBody t={t} parts={parts} mats={mats} geos={geos} />;
};

const SceneBody = ({t, parts, mats, geos}: {t: number; parts: Parts; mats: Mats; geos: Geos}) => {
  const {camera} = useThree();
  useReleaseOnFirstFrame();
  configureCamera(camera as THREE.PerspectiveCamera, t);
  const ik = isletStageAt(t);
  return (
    <>
      <Env />
      <Lights t={t} />
      <System t={t} parts={parts} geos={geos} mats={mats} />
      <EnzymeStage t={t} mats={mats} geos={geos} />
      {ik > 0.01 && (
        <group position={H.STAGE_I.toArray()} scale={[H.STAGE_SCALE, H.STAGE_SCALE, H.STAGE_SCALE]}>
          <Disc k={ik} mats={mats} geos={geos} />
          <IsletContent t={t} k={isletAt(t)} mats={mats} geos={geos} />
          <CellContent t={t} k={cellSceneAt(t)} mats={mats} geos={geos} />
        </group>
      )}
    </>
  );
};

export const _unused = [S, win, hookAt, allAt];
