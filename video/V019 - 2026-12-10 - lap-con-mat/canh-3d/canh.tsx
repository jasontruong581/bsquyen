/* Cảnh 3D của V019 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Thứ tự kể: Bản 1 quả cầu kín, Bản 2 giác mạc, Bản 3 mống mắt và đồng tử, Bản 4 thủy tinh thể, Bản 5 dịch trong, Bản 6 võng mạc, Bản 7 dây thần kinh thị giác;
   rồi mắt bình thường (tia hội tụ đúng võng mạc) và mắt cận (nhãn cầu dài ra, tia hội tụ trước võng mạc). Mô hình mắt là BodyParts3D, tia sáng vẽ bằng code. */
import {useEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {applyElongation, useParts, useReleaseOnFirstFrame, type Part, type PartName} from './mo-hinh';
import {cameraAt, configureCamera} from './may-quay';
import {S, T, clamp01, sm, smooth} from './moc';
import {HS, X0, Y_LAMP, Y_RETINA, clearAt, cutAt, elongAt, finaleAt, flash, hookAt, irisAt, lensAt, lensThickAt, nerveAt, pupilAt, rayK, rayPath, retinaAt, vitAt} from './trang-thai';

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
  const toCam = c.eye.clone().sub(c.target).normalize();
  const at = (r: number, u: number, f: number) => c.target.clone().addScaledVector(right, r).addScaledVector(up, u).addScaledVector(toCam, f);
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

const WHITE = new THREE.Color('#E7DFD2');
const GLASS = new THREE.Color('#BFE6FF');
const makeMats = () => ({
  'cung-mac': phys('#E7DFD2', {roughness: 0.55}),
  'giac-mac': phys('#E7DFD2', {roughness: 0.15, clearcoat: 0.6, clearcoatRoughness: 0.1, envMapIntensity: 0.45}),
  'mong-mat': phys('#C9651A', {roughness: 0.45}),
  'thuy-tinh-the': phys('#7FD0FF', {roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.62, depthWrite: false}),
  'dich-kinh': phys('#8FE3B8', {roughness: 0.2, transparent: true, opacity: 0.32, depthWrite: false, polygonOffset: true, polygonOffsetFactor: 3, polygonOffsetUnits: 3}),
  'vong-mac': phys('#FFC83D', {roughness: 0.5}),
  'day-thi-giac': phys('#FFD23C', {roughness: 0.45}),
});
type Mats = ReturnType<typeof makeMats>;

const setOpacity = (mat: THREE.Material, opacity: number, force?: boolean) => {
  const tr = force ?? opacity < 0.995;
  if (mat.transparent !== tr) {
    mat.transparent = tr;
    mat.needsUpdate = true;
  }
  mat.opacity = opacity;
  mat.depthWrite = !tr;
};

const glow = (mat: THREE.MeshPhysicalMaterial, g: number, color = '#FFFFFF') => {
  mat.emissive.set(color);
  mat.emissiveIntensity = 0.45 * g;
};

const ORDER: Record<PartName, number> = {'cung-mac': 0, 'mong-mat': 1, 'vong-mac': 1, 'day-thi-giac': 1, 'dich-kinh': 3, 'thuy-tinh-the': 4, 'giac-mac': 5};

/* ---------- tia sáng ---------- */
const Seg = ({a, b, r, color, opacity}: {a: [number, number]; b: [number, number]; r: number; color: string; opacity: number}) => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy);
  if (len < 1e-3) return null;
  return (
    <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.02]} rotation={[0, 0, Math.atan2(-dx, dy)]} scale={[r, len, r]} renderOrder={20}>
      <cylinderGeometry args={[1, 1, 1, 8, 1]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} depthTest={false} depthWrite={false} />
    </mesh>
  );
};

const Dot = ({p, r, color, opacity}: {p: [number, number]; r: number; color: string; opacity: number}) => (
  <mesh position={[p[0], p[1], 0.03]} renderOrder={22}>
    <sphereGeometry args={[r, 14, 10]} />
    <meshBasicMaterial color={color} transparent opacity={opacity} depthTest={false} depthWrite={false} />
  </mesh>
);

const pathLen = (pts: [number, number][]) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
const along = (pts: [number, number][], d: number): [number, number] => {
  let rest = d;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (rest <= l) return [pts[i - 1][0] + ((pts[i][0] - pts[i - 1][0]) * rest) / l, pts[i - 1][1] + ((pts[i][1] - pts[i - 1][1]) * rest) / l];
    rest -= l;
  }
  return pts[pts.length - 1];
};

const Rays = ({t}: {t: number}) => {
  const k = rayK(t);
  if (k < 0.01) return null;
  const onRetina = retinaAt(t) > 0.6;
  return (
    <group>
      <Dot p={[X0, Y_LAMP + 0.02]} r={0.34} color="#FFE45C" opacity={0.22 * k} />
      <Dot p={[X0, Y_LAMP + 0.02]} r={0.17} color="#FFFFFF" opacity={k} />
      {HS.map((h, i) => {
        const ray = rayPath(h, t);
        const len = pathLen(ray.pts);
        return (
          <group key={i}>
            {ray.pts.slice(1).map((p, j) => (
              <group key={j}>
                <Seg a={ray.pts[j]} b={p} r={0.036} color="#FFE45C" opacity={0.26 * k} />
                <Seg a={ray.pts[j]} b={p} r={0.015} color="#FFF6C2" opacity={0.95 * k} />
              </group>
            ))}
            {[0, 1].map((b) => (
              <Dot key={b} p={along(ray.pts, ((t * 2.6 + b * 0.5 + i * 0.13) % 1) * len)} r={0.05} color="#FFFFFF" opacity={k} />
            ))}
            {ray.stopped ? <Dot p={ray.end} r={0.06} color="#FFF6C2" opacity={0.9 * k} /> : onRetina && <Dot p={ray.end} r={0.05} color="#FFFFFF" opacity={0.95 * k} />}
          </group>
        );
      })}
      {/* điểm hội tụ F: nơi các tia gặp nhau */}
      {t > T.converge + 0.8 && t < S(12) && <Dot p={[X0, Y_RETINA + 1.8 * (lensThickAt(t) - 1)]} r={0.085} color="#FF4DA6" opacity={Math.min(1, sm(t, T.converge + 0.8, 0.5)) * k} />}
    </group>
  );
};

export const Scene = ({t}: {t: number}) => {
  const parts = useParts();
  const mats = useMemo(() => makeMats(), []);
  if (!parts) return null;
  return <SceneBody t={t} parts={parts} mats={mats} />;
};

const SceneBody = ({t, parts, mats}: {t: number; parts: Part[]; mats: Mats}) => {
  const {camera, gl} = useThree();
  gl.localClippingEnabled = true;
  useReleaseOnFirstFrame();
  configureCamera(camera as THREE.PerspectiveCamera, t);

  const e = elongAt(t);
  applyElongation(parts, e, pupilAt(t));

  const cut = cutAt(t);
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, -1), 0), []);
  plane.constant = cut;
  const nervePlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), []);
  nervePlane.constant = -1.25 - e;
  const nerveEnd = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []);
  nerveEnd.constant = 2.1 + e; // cắt ngắn đoạn dây hiển thị để không chạm mép khung
  (Object.keys(mats) as PartName[]).forEach((n) => {
    mats[n].clippingPlanes = n === 'day-thi-giac' ? [plane, nervePlane, nerveEnd] : [plane];
  });

  // giác mạc: trắng đặc (cầu kín) rồi trong suốt
  const clear = clearAt(t);
  mats['giac-mac'].color.copy(WHITE).lerp(GLASS, smooth(clear));
  setOpacity(mats['giac-mac'], 1 - 0.62 * smooth(clear), clear > 0.001);
  glow(mats['giac-mac'], flash(t, T.cornea), '#CFEFFF');
  // sau khi giác mạc trong suốt không để nó che mất các tia sáng
  const tk = lensThickAt(t);

  const iris = irisAt(t);
  const lens = lensAt(t);
  const vit = vitAt(t);
  const ret = retinaAt(t);
  const ner = nerveAt(t);
  setOpacity(mats['mong-mat'], iris);
  setOpacity(mats['thuy-tinh-the'], 0.62 * lens, true);
  setOpacity(mats['dich-kinh'], 0.32 * vit, true);
  setOpacity(mats['vong-mac'], ret);
  setOpacity(mats['day-thi-giac'], ner);
  glow(mats['mong-mat'], flash(t, T.iris), '#FFD9A8');
  glow(mats['thuy-tinh-the'], flash(t, T.lens), '#BFF0FF');
  glow(mats['dich-kinh'], flash(t, T.gel), '#CFFFE5');
  glow(mats['vong-mac'], flash(t, T.retina), '#FFF2B0');
  glow(mats['day-thi-giac'], flash(t, T.nerve), '#FFF2B0');

  const offsets: Record<PartName, [number, number, number]> = {
    'cung-mac': [0, 0, 0],
    'giac-mac': [0, 0, 0],
    'mong-mat': [0, (1 - smooth(iris)) * 0.6, 0],
    'thuy-tinh-the': [0, (1 - smooth(lens)) * 0.9, 0],
    'dich-kinh': [0, 0, 0],
    'vong-mac': [0, (1 - smooth(ret)) * -0.35, 0],
    'day-thi-giac': [(1 - smooth(ner)) * -0.5, (1 - smooth(ner)) * 0.9, 0],
  };
  const visible: Record<PartName, boolean> = {
    'cung-mac': true,
    'giac-mac': true,
    'mong-mat': iris > 0.01,
    'thuy-tinh-the': lens > 0.01,
    'dich-kinh': vit > 0.01,
    'vong-mac': ret > 0.01,
    'day-thi-giac': ner > 0.01,
  };
  const showDisc = Math.max(hookAt(t), finaleAt(t));

  return (
    <>
      <Env />
      <Lights t={t} />
      {parts.map((p) => {
        if (!visible[p.name]) return null;
        const o = offsets[p.name];
        const lensScale: [number, number, number] = p.name === 'thuy-tinh-the' ? [1 / Math.sqrt(tk), tk, 1 / Math.sqrt(tk)] : [1, 1, 1];
        // thủy tinh thể co giãn quanh tâm của nó
        const lensPivot = p.name === 'thuy-tinh-the';
        return (
          <group key={p.name} position={[o[0] + (lensPivot ? X0 : 0), o[1] + (lensPivot ? 0.68 : 0), o[2]]} scale={lensScale}>
            <mesh geometry={p.geometry} material={mats[p.name]} position={lensPivot ? [-X0, -0.68, 0] : [0, 0, 0]} renderOrder={ORDER[p.name]} frustumCulled={false} />
          </group>
        );
      })}
      {showDisc > 0.01 && (
        <mesh position={[X0, 0.97, 0.023]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
          <circleGeometry args={[0.5, 32]} />
          <meshBasicMaterial color="#06142c" clippingPlanes={[plane]} transparent opacity={showDisc} />
        </mesh>
      )}
      <Rays t={t} />
    </>
  );
};

export const _unused = clamp01;
