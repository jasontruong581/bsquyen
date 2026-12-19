/* Cảnh 3D của V031 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Thứ tự kể: mở đầu cả cổ họng đã lắp, Bản 1 miệng và lưỡi, Bản 2 họng, Bản 3 nắp thanh quản (lật khi nuốt), Bản 4 thanh quản và dây thanh, Bản 5 khí quản (vòng sụn C),
   Bản 6 thực quản (nhu động, vòng cơ cuối thực quản), Bản 7 phản xạ ho; rồi cả hệ nuốt một lần.
   Thật (BodyParts3D): xương hàm dưới và trên, răng, lưỡi, cơ vòm miệng mềm, các cơ siết họng, nắp thanh quản, xương móng, sụn giáp, sụn nhẫn, sụn phễu, dây chằng và cơ dây thanh, khí quản,
   hai phế quản gốc, thực quản, dạ dày, đốt sống cổ (nhìn mặt cắt dọc giữa: nửa trái của người được cắt bỏ bằng mặt phẳng cắt). Vẽ bằng code: miếng ăn, hạt không khí, vòng sụn C,
   sóng nhu động, vòng cơ cuối thực quản, hạt axit, vật lọt nhầm (hình minh hoạ); động tác lật của nắp thanh quản, nâng thanh quản, khép dây thanh dựng bằng cách xoay hoặc dịch mô hình thật. */
import {useEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {useParts, useReleaseOnFirstFrame, type Parts} from './mo-hinh';
import {cameraAt, configureCamera} from './may-quay';
import {T, clamp01, smooth} from './moc';
import * as H from './hinh';
import {
  AIR_FLOWS, EPI_DEG, RAISE, airK, bolusAt, bronchiAt, coughAt, cordsAt, cordsClosed, crumbAt, epiAt, esophAt, jawAt, larynxAt, lowerClosed, palateAt, peristalsisAt, pharynxAt, ringsAt,
  spineAt, stomachAt, swallowAt, tongueAt, tracheaAt, acidAt, sphincterShow, U_GLOTTIS, U_TRACH_END, hookAt,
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
    scene.environmentIntensity = 0.6;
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
      <directionalLight position={at(-5, 7, 10)} intensity={1.8} color="#FFF3E2" />
      <directionalLight position={at(7, -1, 6)} intensity={0.9} color="#9CC8FF" />
      <directionalLight position={at(2, 4, -10)} intensity={1.4} color="#8FD0FF" />
    </>
  );
};

/* ---------- mặt cắt dọc giữa: bỏ nửa trái của người (X > 0,25); thực quản và dạ dày lệch dần sang trái nên mặt phẳng nghiêng theo ---------- */
const planeHead = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0.25);
const planeEso = new THREE.Plane(new THREE.Vector3(-1, -0.058, 0).normalize(), 0.25);

/* ---------- vật liệu ---------- */
const phys = (color: string, o: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({color, roughness: 0.42, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.32, envMapIntensity: 0.9, side: THREE.DoubleSide, ...o});
const cut = (c: THREE.Plane[] = [planeHead]) => ({clippingPlanes: c});
const makeMats = () => ({
  tongue: phys('#E5726F', {roughness: 0.5, ...cut()}),
  bone: phys('#EFE3CC', {roughness: 0.55, clearcoat: 0.2, ...cut()}),
  teeth: phys('#FFFFFF', {roughness: 0.3, clearcoat: 0.5, ...cut()}),
  palate: phys('#E8998C', {roughness: 0.5, ...cut()}),
  pharynx: phys('#F29A8E', {roughness: 0.5, ...cut()}),
  epi: phys('#4FD6A0', {roughness: 0.32, clearcoat: 0.7, ...cut()}),
  hyoid: phys('#F2E6C9', {roughness: 0.5, ...cut()}),
  thyroid: phys('#A9CBEF', {roughness: 0.35, clearcoat: 0.6, ...cut()}),
  cricoid: phys('#95BDE8', {roughness: 0.35, clearcoat: 0.6, ...cut()}),
  aryt: phys('#C2B2F0', {roughness: 0.35, clearcoat: 0.6, ...cut()}),
  cords: phys('#FF7092', {roughness: 0.35, clearcoat: 0.6, emissive: new THREE.Color('#FF4D78'), emissiveIntensity: 0.25, ...cut()}),
  trachea: phys('#7DB8E8', {roughness: 0.38, clearcoat: 0.6, ...cut()}),
  bronchi: phys('#7DB8E8', {roughness: 0.38, clearcoat: 0.6, ...cut()}),
  eso: phys('#F5A25D', {roughness: 0.4, clearcoat: 0.6, ...cut([planeEso])}),
  stomach: phys('#F2A29A', {roughness: 0.4, clearcoat: 0.6}),
  spine: phys('#DCCFB6', {roughness: 0.6, clearcoat: 0.1, ...cut()}),
  ring: phys('#EAF6FF', {roughness: 0.3, clearcoat: 0.8, emissive: new THREE.Color('#9FD4FF'), emissiveIntensity: 0.35, ...cut()}),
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
const glow = (mat: THREE.MeshPhysicalMaterial, g: number, color = '#FFFFFF', gain = 0.5, base = 0) => {
  mat.emissive.set(color);
  mat.emissiveIntensity = base + gain * g;
};
/** Nhấp nháy sáng nhẹ khi một bộ phận vừa được lắp */
const flash = (t: number, t0: number) => (t < t0 || t > t0 + 1.6 ? 0 : Math.sin(((t - t0) / 1.6) * Math.PI) * (0.6 + 0.4 * Math.sin((t - t0) * 9)));

/** Bộ phận hiện dần: phóng nhẹ từ 0,6 tới 1 quanh điểm pivot, mờ vào */
const Pop = ({k, pivot, children}: {k: number; pivot: H.V3; children: React.ReactNode}) => {
  if (k < 0.005) return null;
  const s = 0.7 + 0.3 * smooth(clamp01(k));
  return (
    <group position={pivot} scale={[s, s, s]}>
      <group position={[-pivot[0], -pivot[1], -pivot[2]]}>{children}</group>
    </group>
  );
};

/* ---------- hình dựng sẵn ---------- */
const makeGeos = () => ({
  ring: H.ringGeo(),
  torus: new THREE.TorusGeometry(0.62, 0.12, 10, 36),
});
type Geos = ReturnType<typeof makeGeos>;

const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const Dot = ({p, r, color, o, halo = 0.22}: {p: THREE.Vector3; r: number; color: string; o: number; halo?: number}) =>
  o < 0.02 ? null : (
    <group position={p}>
      <mesh renderOrder={30}>
        <sphereGeometry args={[r * 2.0, 14, 10]} />
        <meshBasicMaterial color={color} transparent opacity={halo * o} depthTest={false} depthWrite={false} />
      </mesh>
      <mesh renderOrder={31}>
        <sphereGeometry args={[r, 16, 12]} />
        <meshBasicMaterial color={color} transparent opacity={o} depthTest={false} depthWrite={false} />
      </mesh>
    </group>
  );

/* ---------- miếng ăn, hạt không khí, vật lọt nhầm, hạt axit (hình minh hoạ) ---------- */
const AIR_COLOR = '#C9F0FF';
const Flows = ({t}: {t: number}) => {
  const items: React.ReactNode[] = [];
  const b = bolusAt(t);
  if (b.k > 0.02) {
    const p = H.FOOD.getPointAt(Math.min(1, Math.max(0, b.u)));
    const pulse = 1 + 0.06 * Math.sin(t * 8);
    items.push(<Dot key="bolus" p={p} r={0.32 * pulse} color={b.color} o={b.k} halo={0.3} />);
  }
  AIR_FLOWS.forEach((f, fi) => {
    const k = airK(t, f);
    if (k < 0.01) return;
    for (let i = 0; i < f.n; i++) {
      const ph = (((t - f.a) / f.cycle + i / f.n) % 1 + 1) % 1;
      const u = f.from + (f.to - f.from) * ph;
      const p = H.AIR.getPointAt(Math.min(1, Math.max(0, u)));
      p.z += 0.22 * Math.sin(i * 2.3 + ph * 6);
      p.x += 0.1 * Math.sin(i * 1.7);
      const fade = Math.pow(Math.sin(Math.PI * ph), 0.6) * k;
      items.push(<Dot key={`a${fi}-${i}`} p={p} r={0.17} color={AIR_COLOR} o={fade} />);
    }
  });
  // ho: hạt chạy ngược lên từ khí quản
  const cg = coughAt(t);
  if (cg > 0.02) {
    for (let i = 0; i < 10; i++) {
      const ph = (((t - T.coughOut) / 0.7 + i / 10) % 1 + 1) % 1;
      const u = U_TRACH_END * 0.55 - (U_TRACH_END * 0.55 - 0.18) * ph;
      const p = H.AIR.getPointAt(Math.min(1, Math.max(0, u)));
      p.z += 0.3 * Math.sin(i * 2.9);
      items.push(<Dot key={`c${i}`} p={p} r={0.2} color="#FFFFFF" o={Math.pow(Math.sin(Math.PI * ph), 0.5) * cg} halo={0.3} />);
    }
  }
  const cr = crumbAt(t);
  if (cr.k > 0.02) items.push(<Dot key="crumb" p={H.AIR.getPointAt(Math.min(1, Math.max(0, cr.u)))} r={0.2} color="#B5824A" o={cr.k} halo={0.35} />);
  const ac = acidAt(t);
  if (ac > 0.02) {
    const a = new THREE.Vector3(3.0, -31.0, 2.2);
    const c = new THREE.Vector3(1.75, -28.5, 1.2);
    for (let i = 0; i < 6; i++) {
      const ph = (((t - T.acid) / 1.3 + i / 6) % 1 + 1) % 1;
      const f = Math.sin(Math.PI * ph) * (0.82 + 0.1 * hash(i));
      const p = a.clone().lerp(c, f);
      p.x += 0.5 * Math.sin(i * 2.1);
      p.z += 0.5 * Math.cos(i * 1.3);
      items.push(<Dot key={`x${i}`} p={p} r={0.2} color="#C4E54E" o={ac * 0.95} halo={0.3} />);
    }
  }
  return <group>{items}</group>;
};

/* ---------- sóng nhu động và vòng cơ cuối thực quản ---------- */
const Esophagus = ({t, geos}: {t: number; geos: Geos}) => {
  const items: React.ReactNode[] = [];
  const pk = peristalsisAt(t);
  if (pk > 0.02) {
    const b = bolusAt(t);
    for (const [d, o] of [[0.03, 1], [0.075, 0.45]] as const) {
      const {p, q} = H.esoFrame(b.u - d);
      const s = 0.9 + 0.25 * Math.sin(t * 6);
      items.push(
        <mesh key={`sq${d}`} geometry={geos.torus} position={p} quaternion={q} scale={[s, s, s]} renderOrder={20}>
          <meshBasicMaterial color="#FF8A3D" transparent opacity={0.9 * pk * o} depthTest={false} depthWrite={false} />
        </mesh>,
      );
    }
  }
  const sk = sphincterShow(t);
  if (sk > 0.02) {
    const {p, q} = H.esoFrame(H.SPH_LOWER_U);
    const closed = lowerClosed(t);
    const s = 0.55 + 0.55 * (1 - closed);
    items.push(
      <mesh key="sph" geometry={geos.torus} position={p} quaternion={q} scale={[s, s, s * 1.6]} renderOrder={21}>
        <meshBasicMaterial color={closed > 0.6 ? '#FF5A4D' : '#FFB347'} transparent opacity={0.95 * sk} depthTest={false} depthWrite={false} />
      </mesh>,
    );
  }
  return <group>{items}</group>;
};

/* ---------- vòng sụn hình chữ C của khí quản (vẽ) ---------- */
const Rings = ({t, geos, mats}: {t: number; geos: Geos; mats: Mats}) => {
  const k = ringsAt(t);
  if (k < 0.01) return null;
  setOpacity(mats.ring, 1, 1);
  return (
    <group>
      {H.RING_YS.map((y, i) => {
        const [x, yy, z] = H.ringCenter(y);
        const g = clamp01((t - (T.rings - 0.2 + i * 0.12)) / 0.3);
        if (g < 0.01) return null;
        return <mesh key={i} geometry={geos.ring} material={mats.ring} position={[x, yy, z]} scale={[g, 1, g]} renderOrder={6} frustumCulled={false} />;
      })}
    </group>
  );
};

/* ---------- toàn bộ cổ họng ---------- */
const System = ({t, parts, geos, mats}: {t: number; parts: Parts; geos: Geos; mats: Mats}) => {
  const sw = swallowAt(t);
  const jaw = jawAt(t);
  const tg = tongueAt(t);
  const pal = palateAt(t);
  const ph = pharynxAt(t);
  const sp = spineAt(t);
  const ep = epiAt(t);
  const lx = larynxAt(t);
  const cd = cordsAt(t);
  const tr = tracheaAt(t);
  const br = bronchiAt(t);
  const es = esophAt(t);
  const st = stomachAt(t);
  const closed = cordsClosed(t);
  setOpacity(mats.tongue, tg);
  setOpacity(mats.bone, jaw);
  setOpacity(mats.teeth, jaw);
  setOpacity(mats.palate, pal, 0.85);
  setOpacity(mats.pharynx, ph, 0.42);
  setOpacity(mats.epi, ep);
  setOpacity(mats.hyoid, lx);
  setOpacity(mats.thyroid, lx, 0.8);
  setOpacity(mats.cricoid, lx, 0.85);
  setOpacity(mats.aryt, lx);
  setOpacity(mats.cords, cd);
  setOpacity(mats.trachea, tr, 0.7);
  setOpacity(mats.bronchi, br, 0.7);
  setOpacity(mats.eso, es, 0.85);
  setOpacity(mats.stomach, st, 0.55);
  setOpacity(mats.spine, sp, 0.4);
  glow(mats.tongue, flash(t, T.tongue) + 0.8 * flash(t, T.press), '#FFD3CC', 0.4);
  glow(mats.palate, flash(t, T.palate), '#FFE0D0', 0.4);
  glow(mats.pharynx, flash(t, T.pharynx) + 0.6 * flash(t, T.meet), '#FFD0C6', 0.45);
  glow(mats.epi, flash(t, T.epi) + 0.5 * flash(t, T.flip), '#CFFFE8', 0.55);
  glow(mats.thyroid, flash(t, T.larynx), '#E6F2FF', 0.4);
  glow(mats.cords, flash(t, T.cords) + 0.6 * flash(t, T.close), '#FFD0DC', 0.5, 0.25);
  glow(mats.trachea, flash(t, T.trachea), '#DDF1FF', 0.5);
  glow(mats.eso, flash(t, T.esoph), '#FFE2C7', 0.5);
  glow(mats.stomach, flash(t, T.stomach), '#FFE0DA', 0.4);
  const pivotJaw: H.V3 = [0, 9.5, -1.2];
  const jawDeg = 9 * (1 - 0.85 * sw);
  const epiPivot: H.V3 = [-0.07, 0.87, 0.6];
  const raise = RAISE * sw;
  const fold = 0.42 * (1 - closed);
  return (
    <group>
      <Pop k={jaw} pivot={[0, 6, 3]}>
        <group position={pivotJaw} rotation={[(jawDeg * Math.PI) / 180, 0, 0]}>
          <group position={[-pivotJaw[0], -pivotJaw[1], -pivotJaw[2]]}>
            <mesh geometry={parts['ham-duoi']} material={mats.bone} renderOrder={2} frustumCulled={false} />
            <mesh geometry={parts['rang-duoi']} material={mats.teeth} renderOrder={3} frustumCulled={false} />
            {tg > 0.01 && <mesh geometry={parts.luoi} material={mats.tongue} renderOrder={4} frustumCulled={false} />}
          </group>
        </group>
        <mesh geometry={parts['ham-tren']} material={mats.bone} renderOrder={2} frustumCulled={false} />
        <mesh geometry={parts['rang-tren']} material={mats.teeth} renderOrder={3} frustumCulled={false} />
      </Pop>
      {pal > 0.01 && <mesh geometry={parts['vom-mem']} material={mats.palate} renderOrder={5} frustumCulled={false} />}
      {sp > 0.01 && <mesh geometry={parts['dot-song-co']} material={mats.spine} renderOrder={1} frustumCulled={false} />}
      {ph > 0.01 && (
        <Pop k={ph} pivot={[0, 3, -0.5]}>
          <mesh geometry={parts.hong} material={mats.pharynx} renderOrder={5} frustumCulled={false} />
        </Pop>
      )}
      <group position={[0, raise, 0]}>
        {ep > 0.01 && (
          <group position={epiPivot} rotation={[(EPI_DEG * sw * Math.PI) / 180, 0, 0]}>
            <group position={[-epiPivot[0], -epiPivot[1], -epiPivot[2]]}>
              <mesh geometry={parts['nap-thanh-quan']} material={mats.epi} renderOrder={7} frustumCulled={false} />
            </group>
          </group>
        )}
        {lx > 0.01 && (
          <Pop k={lx} pivot={[0, 1, 0]}>
            <mesh geometry={parts['xuong-mong']} material={mats.hyoid} renderOrder={6} frustumCulled={false} />
            <mesh geometry={parts['sun-giap']} material={mats.thyroid} renderOrder={6} frustumCulled={false} />
            <mesh geometry={parts['sun-nhan']} material={mats.cricoid} renderOrder={6} frustumCulled={false} />
            <mesh geometry={parts['sun-phieu']} material={mats.aryt} renderOrder={6} frustumCulled={false} />
          </Pop>
        )}
        {cd > 0.01 && (
          <>
            <mesh geometry={parts['day-thanh-phai']} material={mats.cords} position={[-fold, 0, 0]} renderOrder={8} frustumCulled={false} />
            <mesh geometry={parts['day-thanh-trai']} material={mats.cords} position={[fold, 0, 0]} renderOrder={8} frustumCulled={false} />
          </>
        )}
      </group>
      {tr > 0.01 && (
        <Pop k={tr} pivot={[0, -6, -1]}>
          <mesh geometry={parts['khi-quan']} material={mats.trachea} renderOrder={4} frustumCulled={false} />
        </Pop>
      )}
      {br > 0.01 && (
        <Pop k={br} pivot={[0, -14, -2]}>
          <mesh geometry={parts['phe-quan']} material={mats.bronchi} renderOrder={4} frustumCulled={false} />
        </Pop>
      )}
      {es > 0.01 && (
        <Pop k={es} pivot={[0, -14, -3]}>
          <mesh geometry={parts['thuc-quan']} material={mats.eso} renderOrder={3} frustumCulled={false} />
        </Pop>
      )}
      {st > 0.01 && (
        <Pop k={st} pivot={[4, -30, 3]}>
          <mesh geometry={parts['da-day']} material={mats.stomach} renderOrder={2} frustumCulled={false} />
        </Pop>
      )}
      <Rings t={t} geos={geos} mats={mats} />
      <Esophagus t={t} geos={geos} />
      <Flows t={t} />
    </group>
  );
};

export const Scene = ({t}: {t: number}) => {
  const parts = useParts();
  const mats = useMemo(() => makeMats(), []);
  const geos = useMemo(() => makeGeos(), []);
  if (!parts) return null;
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
    </>
  );
};

export const _unused = [U_GLOTTIS, hookAt];
