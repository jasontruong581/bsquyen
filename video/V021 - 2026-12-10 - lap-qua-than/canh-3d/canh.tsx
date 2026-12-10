/* Cảnh 3D của V021 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Thứ tự kể: mở đầu cả hệ tiết niệu trên, Bản 1 thân thận, Bản 2 động mạch thận, Bản 3 mặt cắt bên trong, Bản 4 nephron phóng to (cầu thận, ống thận),
   Bản 5 tĩnh mạch thận, Bản 6 niệu quản, Bản 7 bàng quang; rồi cả hệ chạy một vòng.
   Thật (BodyParts3D): thận, niệu quản (có cả bể thận), bàng quang, động mạch chủ, động mạch và tĩnh mạch thận, tĩnh mạch chủ dưới. Vẽ bằng code: mặt cắt (vỏ, tuỷ vẽ lên đường viền thật),
   cột sống, nephron, hạt máu và nước tiểu (hình minh hoạ). */
import {useEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {useParts, useReleaseOnFirstFrame, type Parts} from './mo-hinh';
import {cameraAt, configureCamera} from './may-quay';
import {T, clamp01, smooth} from './moc';
import * as H from './hinh';
import {
  CUT_Z, NEPH_P, FLOWS, allAt, arteryAt, bladderAt, bladderFill, bloodRun, capAt, clipZ, cutAt, flash, flowK, hookAt, kidneyLAt, mineralBack, spineAt, stageAt, ureterLAt,
  ureterRAt, veinAt, wasteRun, waterBack, waterOut,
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

const planeKidney = new THREE.Plane(new THREE.Vector3(0, 0, -1), CUT_Z);
const planeUreterZ = new THREE.Plane(new THREE.Vector3(0, 0, -1), CUT_Z);
const planeUreterY = new THREE.Plane(new THREE.Vector3(0, -1, 0), -6);
/* động mạch chủ và tĩnh mạch chủ chỉ hiện một đoạn quanh hai quả thận */
const vesselClip = [new THREE.Plane(new THREE.Vector3(0, -1, 0), 5.8), new THREE.Plane(new THREE.Vector3(0, 1, 0), 4.8)];

const makeMats = () => ({
  kidney: phys('#E27F70', {roughness: 0.4, clearcoat: 0.5, clippingPlanes: [planeKidney]}),
  kidneyL: phys('#E27F70', {roughness: 0.4, clearcoat: 0.5}),
  ureterR: phys('#F6CB6B', {roughness: 0.36, clearcoat: 0.5, clippingPlanes: [planeUreterZ, planeUreterY], clipIntersection: true}),
  ureterL: phys('#F6CB6B', {roughness: 0.36, clearcoat: 0.5}),
  bladder: phys('#F4A892', {roughness: 0.3, clearcoat: 0.8, transparent: true, opacity: 0.6, depthWrite: false}),
  urine: phys('#FFE066', {roughness: 0.25, transparent: true, opacity: 0.85, emissive: new THREE.Color('#FFD23C'), emissiveIntensity: 0.25}),
  aorta: phys('#E0494A', {roughness: 0.3, clearcoat: 0.7, transparent: true, opacity: 0.8, depthWrite: false, clippingPlanes: vesselClip}),
  arteryR: phys('#F0504A', {roughness: 0.3, clearcoat: 0.7, transparent: true, opacity: 0.85, depthWrite: false}),
  arteryL: phys('#F0504A', {roughness: 0.3, clearcoat: 0.7, transparent: true, opacity: 0.85, depthWrite: false}),
  ivc: phys('#4F8BE0', {roughness: 0.3, clearcoat: 0.7, transparent: true, opacity: 0.8, depthWrite: false, clippingPlanes: vesselClip}),
  veinR: phys('#5C9CF0', {roughness: 0.3, clearcoat: 0.7, transparent: true, opacity: 0.85, depthWrite: false}),
  veinL: phys('#5C9CF0', {roughness: 0.3, clearcoat: 0.7, transparent: true, opacity: 0.85, depthWrite: false}),
  bone: phys('#EADFC9', {roughness: 0.55, clearcoat: 0.2, transparent: true, depthWrite: false}),
  // nephron
  capsule: phys('#CFEFFF', {roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.22, depthWrite: false}),
  glom: phys('#E5484D', {roughness: 0.3, emissive: new THREE.Color('#C42B35'), emissiveIntensity: 0.25}),
  afferent: phys('#E5484D', {roughness: 0.3}),
  efferent: phys('#C23C5E', {roughness: 0.3}),
  tubule: phys('#FFD66B', {roughness: 0.3, transparent: true, opacity: 0.78, depthWrite: false}),
  peri: phys('#E05A6E', {roughness: 0.3}),
  disc: new THREE.MeshBasicMaterial({color: '#0A3550', transparent: true, opacity: 0.9, depthWrite: false}),
  ring: new THREE.MeshBasicMaterial({color: '#BDEBFF', transparent: true, opacity: 0.85, depthWrite: false}),
  glow: new THREE.MeshBasicMaterial({transparent: true, depthTest: false, depthWrite: false}),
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

/* ---------- hình dựng sẵn ---------- */
const makeGeos = (parts: Parts) => {
  const cap = H.buildCap(parts['than-phai'], parts['nieu-quan-phai'], CUT_Z);
  const pelvisShape = new THREE.Shape(cap.P.map((p) => new THREE.Vector2(p[0], p[1])));
  return {
    cap,
    pelvis: new THREE.ShapeGeometry(pelvisShape),
    glom: H.tube(H.GLOMERULUS, 0.075, 220, 8),
    afferent: H.tube(H.AFFERENT, 0.2, 40, 10),
    efferent: H.tube(H.EFFERENT, 0.13, 40, 10),
    tubule: H.tube(H.TUBULE, 0.25, 260, 12),
    peri: H.tube(H.PERI, 0.085, 360, 8),
    artery: H.curve([...H.AORTA.slice().reverse().slice(0, 3), ...H.ARTERY_R]),
    vein: H.curve([...H.VEIN_R, [-1.15, 0.5, 3.7], [-1.15, 2.2, 3.2], [-1.1, 3.8, 3.1], [-1.0, 5.2, 3.5]]),
    ureter: H.curve(H.URETER_R),
  };
};
type Geos = ReturnType<typeof makeGeos>;

const GOLD = new THREE.Color('#FFE066');

/* ---------- hạt sáng chạy dọc ống: đỏ (máu vào), xanh (máu đã lọc), vàng (nước tiểu) ---------- */
const FLOW_COLOR = {artery: '#FF5A4A', vein: '#8FC4FF', urine: '#FFE14D'} as const;
const FLOW_SIZE = {artery: 0.2, vein: 0.2, urine: 0.15} as const;
const Flows = ({t, geos}: {t: number; geos: Geos}) => {
  const items: React.ReactNode[] = [];
  FLOWS.forEach((f, fi) => {
    const k = flowK(t, f);
    if (k < 0.01) return;
    const path = f.id === 'artery' ? geos.artery : f.id === 'vein' ? geos.vein : geos.ureter;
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
            <meshBasicMaterial color={f.id === 'urine' ? '#FFF6B0' : '#FFFFFF'} transparent opacity={fade} depthTest={false} depthWrite={false} />
          </mesh>
        </group>,
      );
    }
  });
  return <group>{items}</group>;
};

/* ---------- cột sống (vẽ): vài đốt đơn giản nằm sau hai quả thận ---------- */
const Spine = ({k, mats}: {k: number; mats: Mats}) => {
  if (k < 0.01) return null;
  setOpacity(mats.bone, k, 0.85);
  return (
    <group position={[0.4, -1.5, -3.6]}>
      {Array.from({length: 7}, (_, i) => (
        <mesh key={i} material={mats.bone} position={[0, 7.2 - i * 2.4, 0]} renderOrder={0}>
          <cylinderGeometry args={[1.45, 1.55, 1.9, 24]} />
        </mesh>
      ))}
    </group>
  );
};

/* ---------- mặt cắt trong thận ---------- */
const Cap = ({t, geos}: {t: number; geos: Geos}) => {
  const k = capAt(t);
  if (k < 0.01) return null;
  const {cap} = geos;
  const pel = flash(t, T.pelvis) + 0.8 * flash(t, T.gather);
  return (
    <>
      <mesh position={[cap.cx, cap.cy, CUT_Z + 0.004]} renderOrder={3}>
        <planeGeometry args={[cap.w, cap.h]} />
        <meshBasicMaterial map={cap.texture} transparent opacity={k} alphaTest={0.02} toneMapped={false} />
      </mesh>
      {pel > 0.01 && (
        <mesh geometry={geos.pelvis} position={[0, 0, CUT_Z + 0.01]} renderOrder={4}>
          <meshBasicMaterial color="#FFF7C2" transparent opacity={0.6 * Math.min(1, pel) * k} depthWrite={false} />
        </mesh>
      )}
    </>
  );
};

/* ---------- nephron phóng to ---------- */
const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const ease = (f: number) => f * f * (3 - 2 * f);
const Dot = ({p, r, color, o}: {p: THREE.Vector3; r: number; color: string; o: number}) =>
  o < 0.02 ? null : (
    <mesh position={p} renderOrder={40}>
      <sphereGeometry args={[r, 12, 10]} />
      <meshBasicMaterial color={color} transparent opacity={o} depthWrite={false} />
    </mesh>
  );
const Nephron = ({t, mats, geos}: {t: number; mats: Mats; geos: Geos}) => {
  const k = stageAt(t);
  if (k < 0.01) return null;
  setOpacity(mats.disc, k, 0.9);
  setOpacity(mats.ring, k, 0.85);
  setOpacity(mats.capsule, k, 0.22);
  setOpacity(mats.tubule, k, 0.78);
  const dots: React.ReactNode[] = [];
  const blood = bloodRun(t) * k;
  if (blood > 0.02) {
    for (let i = 0; i < 16; i++) {
      const u = (((t - T.bloodFlows) / 6 + i / 16) % 1 + 1) % 1;
      const p = H.BLOOD_ROUTE.getPointAt(u);
      dots.push(<Dot key={`b${i}`} p={p} r={0.15} color="#FF3B3B" o={blood} />);
    }
  }
  const wo = waterOut(t) * k;
  if (wo > 0.02) {
    for (let i = 0; i < 9; i++) {
      const u = (((t - T.waterOut) / 3.2 + i / 9) % 1 + 1) % 1;
      const f = ease(clamp01(u * 1.1));
      // từ cầu thận (xuyên thành mỏng) tới đầu ống thận rồi đi xuống đoạn gần
      const p = u < 0.25 ? H.GLOM_C.clone().lerp(H.TUBULE.getPoint(0), ease(u / 0.25)) : H.TUBULE.getPoint(0.02 + (u - 0.25) * 0.5);
      dots.push(<Dot key={`w${i}`} p={p.clone().add(new THREE.Vector3(0.12 * Math.sin(i * 2.1), 0, 0.15 * Math.cos(i))) } r={0.11} color="#7FD0FF" o={wo * Math.min(1, f + 0.4)} />);
    }
  }
  const ws = wasteRun(t) * k;
  if (ws > 0.02) {
    for (let i = 0; i < 10; i++) {
      const u = (((t - T.waterOut) / 8.5 + i / 10) % 1 + 1) % 1;
      const p = u < 0.08 ? H.GLOM_C.clone().lerp(H.TUBULE.getPoint(0), ease(u / 0.08)) : H.TUBULE.getPoint(Math.min(1, 0.0 + (u - 0.08) / 0.92));
      dots.push(<Dot key={`s${i}`} p={p} r={0.12} color="#F5A524" o={ws} />);
    }
  }
  const wb = waterBack(t) * k;
  if (wb > 0.02) {
    for (let i = 0; i < 10; i++) {
      const cyc = (((t - T.giveBack) / 1.7 + i / 10) % 1 + 1) % 1;
      const u = 0.06 + 0.3 * hash(i + 3);
      const pu = 0.07 + 0.9 * ((u - 0.04) / 0.62);
      const p = H.TUBULE.getPoint(u).lerp(H.PERI.getPoint(Math.min(0.95, pu)), ease(cyc));
      dots.push(<Dot key={`r${i}`} p={p} r={0.17} color="#7FD0FF" o={wb * (1 - 0.6 * cyc)} />);
    }
  }
  const mb = mineralBack(t) * k;
  if (mb > 0.02) {
    for (let i = 0; i < 8; i++) {
      const cyc = (((t - T.mineral) / 1.6 + i / 8) % 1 + 1) % 1;
      const u = 0.1 + 0.4 * hash(i + 11);
      const pu = 0.07 + 0.9 * ((u - 0.04) / 0.62);
      const p = H.TUBULE.getPoint(u).lerp(H.PERI.getPoint(Math.min(0.95, pu)), ease(cyc));
      dots.push(<Dot key={`m${i}`} p={p} r={0.16} color="#7DF08C" o={mb * (1 - 0.6 * cyc)} />);
    }
  }
  return (
    <group position={NEPH_P.toArray()} scale={[H.NEPH_SCALE, H.NEPH_SCALE, H.NEPH_SCALE]}>
      <mesh material={mats.disc} position={[0.2, -0.9, -0.5]} renderOrder={5}>
        <circleGeometry args={[6.9, 64]} />
      </mesh>
      <mesh material={mats.ring} position={[0.2, -0.9, -0.45]} renderOrder={5}>
        <ringGeometry args={[6.9, 7.1, 64]} />
      </mesh>
      <mesh geometry={geos.glom} material={mats.glom} renderOrder={6} />
      <mesh geometry={geos.afferent} material={mats.afferent} renderOrder={6} />
      <mesh geometry={geos.efferent} material={mats.efferent} renderOrder={6} />
      <mesh geometry={geos.peri} material={mats.peri} renderOrder={6} />
      <mesh geometry={geos.tubule} material={mats.tubule} renderOrder={7} />
      <mesh material={mats.capsule} position={H.GLOM_C.toArray()} renderOrder={8}>
        <sphereGeometry args={[H.CAPSULE_R, 32, 24]} />
      </mesh>
      {dots}
    </group>
  );
};

/* ---------- toàn bộ hệ tiết niệu trên ---------- */
const System = ({t, parts, geos, mats}: {t: number; parts: Parts; geos: Geos; mats: Mats}) => {
  const hook = hookAt(t);
  const art = arteryAt(t);
  const vein = veinAt(t);
  const kl = kidneyLAt(t);
  const ur = ureterRAt(t);
  const ul = ureterLAt(t);
  const bl = bladderAt(t);
  planeKidney.constant = clipZ(t);
  planeUreterZ.constant = clipZ(t);
  setOpacity(mats.aorta, art, 0.8);
  setOpacity(mats.arteryR, art, 0.85);
  setOpacity(mats.arteryL, art * kl, 0.85);
  setOpacity(mats.ivc, vein, 0.8);
  setOpacity(mats.veinR, vein, 0.85);
  setOpacity(mats.veinL, vein * kl, 0.85);
  setOpacity(mats.bladder, bl, 0.6);
  setOpacity(mats.kidneyL, kl);
  setOpacity(mats.ureterR, ur);
  setOpacity(mats.ureterL, ul);
  glow(mats.kidney, flash(t, T.body) + 0.5 * flash(t, T.fist), '#FFD9CC', 0.45);
  void hook;
  glow(mats.arteryR, flash(t, T.artery), '#FFC9C0', 0.5);
  glow(mats.aorta, flash(t, T.artery), '#FFC9C0', 0.5);
  glow(mats.veinR, flash(t, T.vein), '#CFE6FF', 0.5);
  glow(mats.ivc, flash(t, T.vein), '#CFE6FF', 0.5);
  glow(mats.ureterR, flash(t, T.ureter), '#FFF2B0', 0.5);
  glow(mats.bladder, flash(t, T.bladder), '#FFE9D8', 0.4);
  const fill = bladderFill(t);
  const rot = 0;
  // vật liệu bám theo mốc xuất hiện: hạt "Pop" nhỏ cho mạch máu và niệu quản
  return (
    <group rotation={[0, rot, 0]}>
      <mesh geometry={parts['than-phai']} material={mats.kidney} renderOrder={1} frustumCulled={false} />
      <Cap t={t} geos={geos} />
      {kl > 0.01 && (
        <Pop k={kl} pivot={H.KIDNEY_L_C}>
          <mesh geometry={parts['than-trai']} material={mats.kidneyL} renderOrder={1} frustumCulled={false} />
        </Pop>
      )}
      <Spine k={spineAt(t)} mats={mats} />
      {art > 0.01 && (
        <Pop k={art} pivot={[0, 0, 3]}>
          <mesh geometry={parts['dong-mach-chu']} material={mats.aorta} renderOrder={2} frustumCulled={false} />
          <mesh geometry={parts['dm-than-phai']} material={mats.arteryR} renderOrder={3} frustumCulled={false} />
          {kl > 0.01 && <mesh geometry={parts['dm-than-trai']} material={mats.arteryL} renderOrder={3} frustumCulled={false} />}
        </Pop>
      )}
      {vein > 0.01 && (
        <Pop k={vein} pivot={[-1.2, 0, 3.5]}>
          <mesh geometry={parts['tm-chu-duoi']} material={mats.ivc} renderOrder={2} frustumCulled={false} />
          <mesh geometry={parts['tm-than-phai']} material={mats.veinR} renderOrder={3} frustumCulled={false} />
          {kl > 0.01 && <mesh geometry={parts['tm-than-trai']} material={mats.veinL} renderOrder={3} frustumCulled={false} />}
        </Pop>
      )}
      {ur > 0.01 && (
        <Pop k={ur} pivot={[-3.4, -12, 2]}>
          <mesh geometry={parts['nieu-quan-phai']} material={mats.ureterR} renderOrder={2} frustumCulled={false} />
        </Pop>
      )}
      {ul > 0.01 && (
        <Pop k={ul} pivot={[3.0, -12, 2]}>
          <mesh geometry={parts['nieu-quan-trai']} material={mats.ureterL} renderOrder={2} frustumCulled={false} />
        </Pop>
      )}
      {bl > 0.01 && (
        <Pop k={bl} pivot={H.BLADDER_C}>
          <mesh geometry={parts['bang-quang']} material={mats.bladder} renderOrder={4} frustumCulled={false} />
          {fill > 0.01 && (
            <mesh material={mats.urine} position={[-0.07, -24.0 + 0.9 * fill, 1.03]} scale={[2.9 * (0.4 + 0.6 * fill), 1.9 * (0.25 + 0.75 * fill), 3.2 * (0.4 + 0.6 * fill)]} renderOrder={3}>
              <sphereGeometry args={[1, 28, 20]} />
            </mesh>
          )}
        </Pop>
      )}
      <Flows t={t} geos={geos} />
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
  return (
    <>
      <Env />
      <Lights t={t} />
      <System t={t} parts={parts} geos={geos} mats={mats} />
      <Nephron t={t} mats={mats} geos={geos} />
    </>
  );
};

export const _unused = [cutAt, allAt, GOLD];
