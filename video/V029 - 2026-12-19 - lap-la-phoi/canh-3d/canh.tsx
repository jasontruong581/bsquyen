/* Cảnh 3D của V029 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Thứ tự kể: mở đầu cả bộ phổi đã lắp, Bản 1 khí quản (và thanh quản), Bản 2 hai phế quản gốc, Bản 3 cây phế quản mọc dần rồi hai lá phổi bọc quanh,
   Bản 4 phế nang phóng to, Bản 5 màng phổi hai lớp, Bản 6 cơ hoành hạ xuống khi hít vào, Bản 7 chất nhầy và lông chuyển; rồi cả bộ phổi thở đều, cảnh khói thuốc và bỏ thuốc.
   Thật (BodyParts3D): khí quản, thanh quản, hai phế quản gốc, 97 mảnh cây phế quản, cơ hoành, xương sườn và xương ngực, tim (mờ). Vẽ bằng code (hình minh hoạ): hai bao phổi
   (BodyParts3D không có mô phổi, bao được dựng quanh cây phế quản thật), màng phổi, nhánh tiểu phế quản, phế nang, mao mạch, lông chuyển, chất nhầy, khói, các hạt. */
import {useEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {useParts, useReleaseOnFirstFrame, type Parts} from './mo-hinh';
import {cameraAt, configureCamera} from './may-quay';
import {T, S, clamp01, smooth, sm} from './moc';
import * as H from './hinh';
import {
  STAGE_P, FLOWS, alveoliAt, bronchiAt, breath, cageAt, ciliaGrow, ciliaHealth, ciliaStageAt, diaphragmAt, diaphragmDrop, dustAt, flash, flowK, heartAt, larynxAt, lungsAt, mucusAt,
  pleuraAt, pleuraStageAt, smokeAt, sweepSpeed, tracheaAt, treeAt, treeReach, twigsAt,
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

/* cây phế quản mọc dần: bỏ các điểm xa chỗ khí quản chẻ đôi hơn uR, vùng mép đang mọc sáng lên */
const reveal = {uC: {value: new THREE.Vector3(0, 3, 0.2)}, uR: {value: 99}};
const revealMat = (color: string) => {
  const m = phys(color, {roughness: 0.36, clearcoat: 0.5});
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uC = reveal.uC;
    sh.uniforms.uR = reveal.uR;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp = (modelMatrix * vec4(position, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWp;\nuniform vec3 uC;\nuniform float uR;')
      .replace('void main() {', 'void main() {\n  if (distance(vWp, uC) > uR) discard;')
      .replace('#include <dithering_fragment>', '#include <dithering_fragment>\n  gl_FragColor.rgb += vec3(1.0, 0.92, 0.6) * smoothstep(uR - 1.4, uR, distance(vWp, uC)) * 0.7;');
  };
  return m;
};

/* cơ hoành: bỏ hai trụ dài chạy xuống thắt lưng, chỉ giữ phần vòm quanh đáy phổi */
const planeDia = new THREE.Plane(new THREE.Vector3(0, 1, 0), 16);

const makeMats = () => ({
  trachea: phys('#F0C3A2', {roughness: 0.4, clearcoat: 0.5}),
  larynx: phys('#E3B196', {roughness: 0.45, transparent: true, opacity: 0.6, depthWrite: false}),
  bronchi: phys('#F6D79A', {roughness: 0.36, clearcoat: 0.5}),
  tree: revealMat('#F6D79A'),
  twig: phys('#F9E2B0', {roughness: 0.4, clearcoat: 0.4}),
  sacs: phys('#F4A3B6', {roughness: 0.35, clearcoat: 0.6}),
  lung: phys('#F4A0B2', {roughness: 0.5, clearcoat: 0.7, transparent: true, opacity: 0.3, depthWrite: false}),
  pleura: phys('#8DE7F7', {roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.18, depthWrite: false}),
  dia: phys('#D2625A', {roughness: 0.5, clearcoat: 0.4, clippingPlanes: [planeDia]}),
  cage: phys('#EADFC9', {roughness: 0.55, clearcoat: 0.2, transparent: true, opacity: 0.12, depthWrite: false}),
  heart: phys('#E4505A', {roughness: 0.4, transparent: true, opacity: 0.18, depthWrite: false}),
  arrow: new THREE.MeshBasicMaterial({color: '#FFE066', transparent: true, depthTest: false, depthWrite: false}),
  // cảnh phóng to
  disc: new THREE.MeshBasicMaterial({color: '#0A3550', transparent: true, opacity: 1, depthWrite: false}),
  ring: new THREE.MeshBasicMaterial({color: '#BDEBFF', transparent: true, opacity: 0.85, depthWrite: false}),
  alvShell: phys('#CFEFFF', {roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.22, depthWrite: false}),
  alvDuct: phys('#F6D79A', {roughness: 0.3, transparent: true, opacity: 0.85}),
  capNet: phys('#E5484D', {roughness: 0.3, emissive: new THREE.Color('#C42B35'), emissiveIntensity: 0.25, transparent: true, depthWrite: false}),
  vesselIn: phys('#6F7BE8', {roughness: 0.3, transparent: true, opacity: 0.85, depthWrite: false}),
  vesselOut: phys('#EE4B4B', {roughness: 0.3, transparent: true, opacity: 0.85, depthWrite: false}),
  chestWall: phys('#D98A6C', {roughness: 0.5}),
  bone: phys('#EADFC9', {roughness: 0.5}),
  parietal: phys('#7AD3EA', {roughness: 0.25, transparent: true, opacity: 0.9, depthWrite: false}),
  visceral: phys('#3FA9D6', {roughness: 0.25, transparent: true, opacity: 0.9, depthWrite: false}),
  fluid: phys('#BFEFFF', {roughness: 0.1, clearcoat: 1, transparent: true, opacity: 0.38, depthWrite: false}),
  lungTissue: phys('#F2A1B3', {roughness: 0.45}),
  cell: phys('#D9A88F', {roughness: 0.5}),
  cellBase: phys('#A8705F', {roughness: 0.5}),
  cilium: phys('#47D4E8', {roughness: 0.3, emissive: new THREE.Color('#1B8FA6'), emissiveIntensity: 0.3}),
  mucus: phys('#D7E36A', {roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.4, depthWrite: false}),
  dust: phys('#8E7D6C', {roughness: 0.7}),
  germ: phys('#6FD16B', {roughness: 0.4, emissive: new THREE.Color('#2E8F3A'), emissiveIntensity: 0.3}),
  smoke: new THREE.MeshBasicMaterial({color: '#AEB6BA', transparent: true, depthWrite: false}),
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

/** Bộ phận hiện dần: phóng nhẹ từ 0,6 tới 1 quanh điểm pivot */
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
  const heights = H.diaphragmHeights(parts['co-hoanh']);
  const tw = H.twigs([parts['cay-pq-phai'], parts['cay-pq-trai']], [H.lungCenter(-1), H.lungCenter(1)]);
  return {
    lungR: H.lungShell(parts['cay-pq-phai'], heights, -1),
    lungL: H.lungShell(parts['cay-pq-trai'], heights, 1),
    pleuraR: H.lungShell(parts['cay-pq-phai'], heights, -1, 0.45),
    pleuraL: H.lungShell(parts['cay-pq-trai'], heights, 1, 0.45),
    twigWood: tw.wood,
    twigSacs: tw.sacs,
    airR: H.curve([...H.TRACHEA_PATH, ...H.BRONCH_R.slice(1)]),
    airL: H.curve([...H.TRACHEA_PATH, ...H.BRONCH_L.slice(1)]),
    airT: H.curve(H.TRACHEA_PATH),
    bronchiole: H.tube(H.BRONCHIOLE, 0.72, 40, 16),
    vesselIn: H.tube(new THREE.CatmullRomCurve3(H.CAPILLARY.getSpacedPoints(60).slice(0, 31), false, 'catmullrom', 0.5), 0.4, 30, 10),
    vesselOut: H.tube(new THREE.CatmullRomCurve3(H.CAPILLARY.getSpacedPoints(60).slice(30), false, 'catmullrom', 0.5), 0.4, 30, 10),
    torus: new THREE.TorusGeometry(H.ALV_R * 1.03, 0.065, 6, 48),
    alvSphere: new THREE.SphereGeometry(H.ALV_R, 28, 20),
  };
};
type Geos = ReturnType<typeof makeGeos>;

/* ---------- hạt sáng chạy dọc đường thở ---------- */
const Flows = ({t, geos}: {t: number; geos: Geos}) => {
  const items: React.ReactNode[] = [];
  FLOWS.forEach((f, fi) => {
    const k = flowK(t, f);
    if (k < 0.01) return;
    const path = f.id === 'trachea' ? geos.airT : f.id === 'right' ? geos.airR : geos.airL;
    // nhánh phải/trái bắt đầu từ chỗ chẻ đôi (u = phần khí quản / cả đường)
    const u0 = f.id === 'trachea' ? 0 : 0.58;
    for (let i = 0; i < f.n; i++) {
      const w = (((t - f.a) / f.cycle + i / f.n) % 1 + 1) % 1;
      const u = u0 + (1 - u0) * w;
      const p = path.getPointAt(Math.min(1, u));
      const fade = Math.pow(Math.sin(Math.PI * w), 0.6) * k;
      items.push(
        <group key={`${fi}-${i}`} position={p}>
          <mesh renderOrder={30}>
            <sphereGeometry args={[0.42, 14, 10]} />
            <meshBasicMaterial color="#9FE6FF" transparent opacity={0.25 * fade} depthTest={false} depthWrite={false} />
          </mesh>
          <mesh renderOrder={31}>
            <sphereGeometry args={[0.2, 14, 10]} />
            <meshBasicMaterial color="#FFFFFF" transparent opacity={fade} depthTest={false} depthWrite={false} />
          </mesh>
        </group>,
      );
    }
  });
  return <group>{items}</group>;
};

/* ---------- mũi tên "hạ xuống" dưới cơ hoành khi hít vào ---------- */
const DownArrow = ({k, mats}: {k: number; mats: Mats}) => {
  if (k < 0.02) return null;
  setOpacity(mats.arrow, k, 0.9);
  return (
    <group position={[0, -19, 6.5]} renderOrder={40}>
      <mesh material={mats.arrow} position={[0, 1.6, 0]} renderOrder={40}>
        <cylinderGeometry args={[0.45, 0.45, 3.0, 12]} />
      </mesh>
      <mesh material={mats.arrow} position={[0, -0.6, 0]} renderOrder={40}>
        <coneGeometry args={[1.1, 1.6, 16]} />
      </mesh>
    </group>
  );
};

/* ---------- cảnh phóng to: nền tối ---------- */
const StageBackdrop = ({mats, z = -0.5}: {mats: Mats; z?: number}) => (
  <>
    <mesh material={mats.disc} position={[0, 0, z]} renderOrder={5}>
      <circleGeometry args={[11.5, 72]} />
    </mesh>
    <mesh material={mats.ring} position={[0, 0, z + 0.05]} renderOrder={5}>
      <ringGeometry args={[11.5, 11.75, 72]} />
    </mesh>
  </>
);
const Dot = ({p, r, color, o, halo = 0}: {p: THREE.Vector3; r: number; color: string; o: number; halo?: number}) =>
  o < 0.02 ? null : (
    <group position={p}>
      {halo > 0 && (
        <mesh renderOrder={39}>
          <sphereGeometry args={[r * halo, 12, 10]} />
          <meshBasicMaterial color={color} transparent opacity={0.25 * o} depthWrite={false} />
        </mesh>
      )}
      <mesh renderOrder={40}>
        <sphereGeometry args={[r, 12, 10]} />
        <meshBasicMaterial color={color} transparent opacity={o} depthWrite={false} />
      </mesh>
    </group>
  );
const mix = (a: string, b: string, k: number) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), clamp01(k)).getHexString();
const cyc = (t: number, a: number, period: number, i: number, n: number) => ((((t - a) / period + i / n) % 1) + 1) % 1;

/* ---------- Bản 4: phế nang, mao mạch ---------- */
const Alveoli = ({t, mats, geos}: {t: number; mats: Mats; geos: Geos}) => {
  const k = alveoliAt(t);
  if (k < 0.01) return null;
  setOpacity(mats.disc, k, 1);
  setOpacity(mats.ring, k, 0.85);
  setOpacity(mats.alvShell, k, 0.22);
  setOpacity(mats.alvDuct, k, 0.85);
  const net = sm(t, T.mesh - 0.2, 0.8) * k;
  setOpacity(mats.capNet, net, 1);
  setOpacity(mats.vesselIn, net, 0.85);
  setOpacity(mats.vesselOut, net, 0.85);
  const dots: React.ReactNode[] = [];
  // không khí đi xuống tiểu phế quản vào cụm túi
  const air = sm(t, T.end - 0.3, 0.5) * (1 - sm(t, T.oxy - 0.3, 0.5)) * k;
  for (let i = 0; i < 6; i++) {
    const w = cyc(t, T.end, 2.4, i, 6);
    dots.push(<Dot key={`a${i}`} p={H.BRONCHIOLE.getPointAt(w)} r={0.26} color="#FFFFFF" o={air * Math.sin(Math.PI * w)} halo={2.2} />);
  }
  // máu chảy qua mao mạch: xanh tím (thiếu ôxy) rồi đỏ (giàu ôxy)
  for (let i = 0; i < 9; i++) {
    const w = cyc(t, T.mesh, 6, i, 9);
    const p = H.CAPILLARY.getPointAt(w);
    dots.push(<Dot key={`b${i}`} p={p} r={0.27} color={mix('#7C86FF', '#FF4A4A', (w - 0.38) / 0.24)} o={net * Math.min(1, Math.sin(Math.PI * w) * 3)} halo={1.8} />);
  }
  // ôxy vào máu
  const ox = sm(t, T.oxy - 0.2, 0.4) * k;
  for (let i = 0; i < 6; i++) {
    const w = cyc(t, T.oxy, 2.2, i, 6);
    dots.push(<Dot key={`o${i}`} p={H.O2_PATH.getPointAt(w).add(new THREE.Vector3(0.7 * (i % 3 - 1) * (1 - w), 0, 0))} r={0.24} color="#8FF0FF" o={ox * Math.sin(Math.PI * w)} halo={2.2} />);
  }
  // khí cacbonic ra
  const cx = sm(t, T.co2 - 0.2, 0.4) * k;
  for (let i = 0; i < 6; i++) {
    const w = cyc(t, T.co2, 3.0, i, 6);
    dots.push(<Dot key={`c${i}`} p={H.CO2_PATH.getPointAt(w)} r={0.26} color="#FFA94D" o={cx * Math.sin(Math.PI * w)} halo={2.2} />);
  }
  const alv = H.ALVEOLI.map((p, i) => {
    const g = sm(t, T.end + 0.05 + i * 0.13, 0.55);
    if (g < 0.01) return null;
    const s = 0.55 + 0.45 * g;
    const rot = [hashTilt(i, 0), hashTilt(i, 1), 0] as [number, number, number];
    return (
      <group key={i} position={p} scale={[s, s, s]}>
        <mesh geometry={geos.alvSphere} material={mats.alvShell} renderOrder={8} />
        {[0, 1, 2].map((j) => (
          <mesh key={j} geometry={geos.torus} material={mats.capNet} rotation={[rot[0] + j * 1.05, rot[1] + j * 0.7, j * 0.9]} renderOrder={7} />
        ))}
      </group>
    );
  });
  return (
    <group position={STAGE_P.toArray()} scale={[H.STAGE_SCALE, H.STAGE_SCALE, H.STAGE_SCALE]}>
      <StageBackdrop mats={mats} />
      <mesh geometry={geos.bronchiole} material={mats.alvDuct} renderOrder={6} />
      <mesh material={mats.alvDuct} position={[0, 1.0, 0]} renderOrder={6}>
        <sphereGeometry args={[0.95, 20, 16]} />
      </mesh>
      <mesh geometry={geos.vesselIn} material={mats.vesselIn} renderOrder={6} />
      <mesh geometry={geos.vesselOut} material={mats.vesselOut} renderOrder={6} />
      {alv}
      {dots}
    </group>
  );
};
const hashTilt = (i: number, j: number) => (H.hash(i * 3 + j + 5) - 0.5) * 2.4;

/* ---------- Bản 5: màng phổi cắt ngang ---------- */
const PleuraSection = ({t, mats}: {t: number; mats: Mats}) => {
  const k = pleuraStageAt(t);
  if (k < 0.01) return null;
  setOpacity(mats.disc, k, 1);
  setOpacity(mats.ring, k, 0.85);
  setOpacity(mats.parietal, k, 0.9);
  setOpacity(mats.visceral, k, 0.9);
  setOpacity(mats.fluid, k, 0.38);
  const slide = Math.sin((t - T.slide) * 2.4) * 1.0 * sm(t, T.slide - 0.3, 0.6);
  const layers = sm(t, T.twoLayers - 0.1, 0.6);
  const flu = sm(t, T.fluid - 0.1, 0.6);
  const drops = Array.from({length: 16}, (_, i) => {
    const x = ((((H.hash(i) * 14 + t * (0.9 + 0.4 * H.hash(i + 9))) % 15) + 15) % 15) - 7.5;
    return <Dot key={i} p={new THREE.Vector3(x, 0.85 + 0.55 * H.hash(i + 3), 0.4 + 1.6 * (H.hash(i + 5) - 0.5))} r={0.1} color="#FFFFFF" o={0.85 * flu * k} />;
  });
  const sheet = (y: number, h: number, mat: THREE.Material, op: number) => (
    <mesh position={[0, y, 0]} material={mat} renderOrder={7} scale={[1, op, 1]}>
      <boxGeometry args={[18, h, 4.4]} />
    </mesh>
  );
  return (
    <group position={STAGE_P.toArray()} scale={[H.STAGE_SCALE, H.STAGE_SCALE, H.STAGE_SCALE]}>
      <StageBackdrop mats={mats} />
      <group position={[slide, 0.3, 0]}>
        <mesh material={mats.chestWall} position={[0, 4.0, 0]} renderOrder={6}>
          <boxGeometry args={[18, 2.6, 4.2]} />
        </mesh>
        {[-5.5, 0, 5.5].map((x) => (
          <mesh key={x} material={mats.bone} position={[x, 4.0, 0.3]} rotation={[Math.PI / 2, 0, 0]} renderOrder={6}>
            <cylinderGeometry args={[0.95, 0.95, 4.6, 20]} />
          </mesh>
        ))}
        {layers > 0.01 && sheet(2.45, 0.34, mats.parietal, layers)}
      </group>
      {flu > 0.01 && sheet(1.55, 1.15, mats.fluid, 1)}
      <group position={[-slide, 0, 0]}>
        {layers > 0.01 && sheet(0.7, 0.34, mats.visceral, layers)}
        <mesh material={mats.lungTissue} position={[0, -1.1, 0]} renderOrder={6}>
          <boxGeometry args={[18, 3.0, 4.2]} />
        </mesh>
        {Array.from({length: 9}, (_, i) => (
          <mesh key={i} position={[-8 + i * 2, -0.6, 2.15]} renderOrder={7}>
            <sphereGeometry args={[0.62, 14, 10]} />
            <meshBasicMaterial color="#FFD3DE" />
          </mesh>
        ))}
      </group>
      {drops}
    </group>
  );
};

/* ---------- Bản 7: chất nhầy, lông chuyển, bụi, vi trùng, khói ---------- */
let sweepTable: Float32Array | null = null;
const SWEEP_DT = 0.05;
/** Quãng đường (đơn vị cục bộ) hạt bị quét đi tới lúc t: tích phân của sweepSpeed */
const sweepDist = (t: number) => {
  if (!sweepTable) {
    const n = Math.ceil(140 / SWEEP_DT);
    sweepTable = new Float32Array(n + 1);
    for (let i = 1; i <= n; i++) sweepTable[i] = sweepTable[i - 1] + sweepSpeed(i * SWEEP_DT) * SWEEP_DT;
  }
  const f = Math.max(0, t) / SWEEP_DT;
  const i = Math.min(sweepTable.length - 2, Math.floor(f));
  return sweepTable[i] + (sweepTable[i + 1] - sweepTable[i]) * (f - i);
};
const Cilia = ({t, mats}: {t: number; mats: Mats}) => {
  const k = ciliaStageAt(t);
  if (k < 0.01) return null;
  setOpacity(mats.disc, k, 1);
  setOpacity(mats.ring, k, 0.85);
  const h = ciliaHealth(t);
  const grow = ciliaGrow(t);
  const mu = mucusAt(t) * k;
  const dust = dustAt(t) * k;
  const smoke = smokeAt(t) * k;
  setOpacity(mats.mucus, mu, 0.4);
  mats.cilium.color.set(mix('#8A9296', '#47D4E8', h));
  mats.cilium.emissive.set(mix('#2A2F31', '#1B8FA6', h));
  const len = H.CILIA_LEN * (0.28 + 0.72 * h) * grow;
  const amp = 0.42 * h * grow;
  const droopBase = (1 - h) * 0.85;
  const cilia: React.ReactNode[] = [];
  if (len > 0.05) {
    for (let i = 0; i < H.CILIA_N; i++) {
      const ph = t * 3.6 - i * 0.38;
      const c = H.ciliumCurve(i, amp, droopBase + 0.14 * (1 - h) * Math.sin(i * 1.7), len, ph);
      cilia.push(<mesh key={i} geometry={H.tube(c, 0.075, 8, 5)} material={mats.cilium} renderOrder={6} />);
    }
  }
  const items: React.ReactNode[] = [];
  const d = sweepDist(t);
  const span = H.CILIA_N * H.CILIA_DX;
  const extra = smokeAt(t) * (1 - sm(t, T.months + 1.0, 3.5));
  const nDust = 12 + 14;
  for (let i = 0; i < nDust; i++) {
    const isExtra = i >= 12;
    const o = (isExtra ? extra : 1) * dust;
    if (o < 0.02) continue;
    const x = ((((H.hash(i + 40) * span + d) % span) + span) % span) + H.CILIA_X0;
    const y = -0.45 + 1.0 * H.hash(i + 70) + (isExtra ? 0 : 0);
    const r = 0.17 + 0.14 * H.hash(i + 90);
    items.push(
      <mesh key={`d${i}`} material={mats.dust} position={[x, y, 0.2 + 0.8 * (H.hash(i + 5) - 0.5)]} scale={[o, o, o]} renderOrder={9}>
        <icosahedronGeometry args={[r, 1]} />
      </mesh>,
    );
  }
  for (let i = 0; i < 8; i++) {
    const isExtra = i >= 4;
    const o = (isExtra ? extra : 1) * dust;
    if (o < 0.02) continue;
    const x = ((((H.hash(i + 140) * span + d * 0.9) % span) + span) % span) + H.CILIA_X0;
    const y = -0.2 + 0.8 * H.hash(i + 170);
    items.push(
      <mesh key={`g${i}`} material={mats.germ} position={[x, y, 0.3]} rotation={[0, 0, H.hash(i) * 3]} scale={[o, o, o]} renderOrder={9}>
        <capsuleGeometry args={[0.1, 0.32, 4, 8]} />
      </mesh>,
    );
  }
  const smokeBlobs: React.ReactNode[] = [];
  if (smoke > 0.01) {
    mats.smoke.opacity = 0.34 * smoke;
    for (let i = 0; i < 16; i++) {
      const sp = 0.35 + 0.35 * H.hash(i + 200);
      const x = ((((H.hash(i + 210) * 16 + t * sp) % 16) + 16) % 16) - 8;
      const y = 1.6 + 2.8 * H.hash(i + 230) - 0.5 * Math.sin(t * 0.6 + i);
      const r = 0.7 + 0.8 * H.hash(i + 250);
      smokeBlobs.push(
        <mesh key={i} material={mats.smoke} position={[x, y, 1.2 + H.hash(i) * 1.5]} scale={[1.4, 0.8, 1]} renderOrder={12}>
          <sphereGeometry args={[r, 14, 10]} />
        </mesh>,
      );
    }
  }
  return (
    <group position={STAGE_P.toArray()} scale={[H.STAGE_SCALE, H.STAGE_SCALE, H.STAGE_SCALE]}>
      <StageBackdrop mats={mats} />
      <mesh material={mats.cellBase} position={[0, -4.5, 0]} renderOrder={6}>
        <boxGeometry args={[22, 1.7, 3.2]} />
      </mesh>
      {Array.from({length: 15}, (_, i) => (
        <mesh key={i} material={mats.cell} position={[-7.35 + i * 1.05, -3.35, 0.1]} scale={[1, 1.15, 1.6]} renderOrder={6}>
          <sphereGeometry args={[0.52, 16, 12]} />
        </mesh>
      ))}
      {cilia}
      {mu > 0.01 && (
        <mesh material={mats.mucus} position={[0, 0.05, 0.1]} renderOrder={10}>
          <boxGeometry args={[22, 1.7, 2.6]} />
        </mesh>
      )}
      {items}
      {smokeBlobs}
    </group>
  );
};

/* ---------- toàn bộ bộ phổi ---------- */
const lungPivotY = 8;
const System = ({t, parts, geos, mats}: {t: number; parts: Parts; geos: Geos; mats: Mats}) => {
  const tr = tracheaAt(t);
  const lx = larynxAt(t);
  const br = bronchiAt(t);
  const lu = lungsAt(t);
  const pl = pleuraAt(t);
  const di = diaphragmAt(t);
  const cg = cageAt(t);
  const ht = heartAt(t);
  const b = breath(t);
  planeDia.constant = 16 - diaphragmDrop(t);
  reveal.uR.value = treeReach(t);
  setOpacity(mats.larynx, lx, 0.6);
  setOpacity(mats.lung, lu, 0.3);
  setOpacity(mats.pleura, pl, 0.2);
  setOpacity(mats.cage, cg, 0.2);
  setOpacity(mats.heart, ht, 0.2);
  glow(mats.trachea, flash(t, T.trachea) + 0.5 * flash(t, T.enter), '#FFE0CC', 0.45);
  glow(mats.bronchi, flash(t, T.b2 + 0.7), '#FFF2B0', 0.5);
  glow(mats.dia, flash(t, T.dia), '#FFC2B8', 0.5);
  glow(mats.lung, 0.5 * flash(t, E_END4) + 0.4 * flash(t, T.pleura), '#FFD0DA', 0.3);
  glow(mats.pleura, flash(t, T.pleura) + 0.6 * flash(t, T.wrap), '#CFFFFF', 0.5);
  const sy = 1 + 0.075 * b;
  const sxz = 1 + 0.035 * b;
  const lungG = {position: [0, lungPivotY * (1 - sy), 0] as [number, number, number], scale: [sxz, sy, sxz] as [number, number, number]};
  const psy = 1 + 0.04 * b;
  const pleuraG = {position: [0, lungPivotY * (1 - psy), 0] as [number, number, number], scale: [1 + 0.015 * b, psy, 1 + 0.015 * b] as [number, number, number]};
  const arrowK = sm(t, T.pull - 0.1, 0.5) * (1 - sm(t, T.space + 2.0, 0.7));
  const treeOn = treeAt(t) > 0 && reveal.uR.value > 0.5;
  return (
    <group>
      {cg > 0.005 && (
        <>
          <mesh geometry={parts.suon} material={mats.cage} renderOrder={0} frustumCulled={false} />
          <mesh geometry={parts['xuong-uc']} material={mats.cage} renderOrder={0} frustumCulled={false} />
          <mesh geometry={parts['cot-song-nguc']} material={mats.cage} renderOrder={0} frustumCulled={false} />
          <mesh geometry={parts['xuong-don']} material={mats.cage} renderOrder={0} frustumCulled={false} />
        </>
      )}
      {ht > 0.005 && <mesh geometry={parts.tim} material={mats.heart} renderOrder={0} frustumCulled={false} />}
      {tr > 0.01 && (
        <Pop k={tr} pivot={[0, 9, 0.4]}>
          <mesh geometry={parts['khi-quan']} material={mats.trachea} renderOrder={2} frustumCulled={false} />
        </Pop>
      )}
      {lx > 0.01 && <mesh geometry={parts['thanh-quan']} material={mats.larynx} renderOrder={2} frustumCulled={false} />}
      {br > 0.01 && (
        <Pop k={br} pivot={[0, 1, 0]}>
          <mesh geometry={parts['pq-goc-phai']} material={mats.bronchi} renderOrder={2} frustumCulled={false} />
          <mesh geometry={parts['pq-goc-trai']} material={mats.bronchi} renderOrder={2} frustumCulled={false} />
        </Pop>
      )}
      {treeOn && (
        <>
          <mesh geometry={parts['cay-pq-phai']} material={mats.tree} renderOrder={2} frustumCulled={false} />
          <mesh geometry={parts['cay-pq-trai']} material={mats.tree} renderOrder={2} frustumCulled={false} />
        </>
      )}
      {twigsAt(t) > 0.01 && (
        <group scale={[1, 1, 1]}>
          <mesh geometry={geos.twigWood} material={mats.twig} renderOrder={2} frustumCulled={false} scale={[twigsAt(t), twigsAt(t), twigsAt(t)]} />
          <mesh geometry={geos.twigSacs} material={mats.sacs} renderOrder={2} frustumCulled={false} scale={[twigsAt(t), twigsAt(t), twigsAt(t)]} />
        </group>
      )}
      {lu > 0.01 && (
        <group {...lungG}>
          <mesh geometry={geos.lungR} material={mats.lung} renderOrder={5} frustumCulled={false} />
          <mesh geometry={geos.lungL} material={mats.lung} renderOrder={5} frustumCulled={false} />
        </group>
      )}
      {pl > 0.01 && (
        <group {...pleuraG}>
          <mesh geometry={geos.pleuraR} material={mats.pleura} renderOrder={6} frustumCulled={false} />
          <mesh geometry={geos.pleuraL} material={mats.pleura} renderOrder={6} frustumCulled={false} />
        </group>
      )}
      {di > 0.01 && (
        <group position={[0, diaphragmDrop(t), 0]}>
          <Pop k={di} pivot={[0, -14, 2]}>
            <mesh geometry={parts['co-hoanh']} material={mats.dia} renderOrder={3} frustumCulled={false} />
          </Pop>
        </group>
      )}
      <DownArrow k={arrowK} mats={mats} />
      <Flows t={t} geos={geos} />
    </group>
  );
};
const E_END4 = S(5) - 0.4;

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
      <Alveoli t={t} mats={mats} geos={geos} />
      <PleuraSection t={t} mats={mats} />
      <Cilia t={t} mats={mats} />
    </>
  );
};
