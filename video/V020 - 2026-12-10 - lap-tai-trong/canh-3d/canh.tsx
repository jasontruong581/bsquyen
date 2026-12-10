/* Cảnh 3D của V020 theo thời gian: mọi thứ là hàm thuần của t (giây), nên khung nào cũng dựng độc lập và đúng.
   Thứ tự kể: Bản 1 vành tai + ống tai, Bản 2 màng nhĩ, Bản 3 ba xương nhỏ, Bản 4 ốc tai, Bản 5 tế bào lông (mô hình phóng to ở "sân khấu" xa mô hình chính),
   Bản 6 ống bán khuyên, Bản 7 dây thần kinh thính giác tới não; rồi một tín hiệu đi hết đường, tế bào lông bị tiếng ồn lớn làm tổn thương.
   Vành tai là mô hình thật BodyParts3D; mọi thứ còn lại vẽ bằng code (hình minh hoạ). */
import {useEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {useParts, useReleaseOnFirstFrame} from './mo-hinh';
import {cameraAt, configureCamera} from './may-quay';
import {sm, smooth, clamp01, T} from './moc';
import * as H from './hinh';
import {
  CAMERA_PIVOT, PHI, STAGE, brainAt, canalAt, cavityAt, cochAt, cochWave, drumAt, flash, fluidAt, fluidDots, hookAt, incusAt, loopsAt, loudAt, malleusAt, nerveAt,
  STAGE_WINDOWS, orbAt, ringsK, stageAmp, stageDamage, stageSignal, stapesAt, vestAt, vibAmp, yawAt,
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

const makeMats = () => ({
  pinna: phys('#F3CDB8', {roughness: 0.5, clearcoat: 0.22}),
  canal: phys('#F6B9A4', {roughness: 0.38, transparent: true, opacity: 0.55, depthWrite: false}),
  drum: phys('#FFE3C2', {roughness: 0.3, transparent: true, opacity: 0.92, clearcoat: 0.6}),
  rim: phys('#F3CDB8', {roughness: 0.45}),
  cavity: phys('#BFE6FF', {roughness: 0.2, transparent: true, opacity: 0.11, depthWrite: false}),
  malleus: phys('#FFCF6E', {roughness: 0.3, clearcoat: 0.7}),
  incus: phys('#8CD3FF', {roughness: 0.3, clearcoat: 0.7}),
  stapes: phys('#9CEDB8', {roughness: 0.3, clearcoat: 0.7}),
  cochShell: phys('#8FE3F2', {roughness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.4, depthWrite: false}),
  cochFluid: phys('#FFFFFF', {roughness: 0.22, vertexColors: true}),
  vest: phys('#C7A8FF', {roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.5, depthWrite: false}),
  loop: phys('#C7A8FF', {roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.42, depthWrite: false}),
  loopFluid: phys('#8F6CF0', {roughness: 0.3, emissive: new THREE.Color('#5B3FD0'), emissiveIntensity: 0.25}),
  nerve: phys('#FFD23C', {roughness: 0.4}),
  brain: phys('#F2A3B8', {roughness: 0.42, clearcoat: 0.5, transparent: true, opacity: 0.9, depthWrite: false}),
  cellAlive: phys('#FF8FB6', {roughness: 0.35}),
  cellFire: phys('#FFE066', {roughness: 0.3, emissive: new THREE.Color('#FFD23C'), emissiveIntensity: 0.9}),
  cellDead: phys('#8D96A8', {roughness: 0.7, clearcoat: 0}),
  cilia: phys('#FFFFFF', {roughness: 0.3}),
  membrane: phys('#D9BFFF', {roughness: 0.4, transparent: true, opacity: 0.92}),
  stageFluid: phys('#8FE3F2', {roughness: 0.1, transparent: true, opacity: 0.14, depthWrite: false}),
  fibre: phys('#FFD23C', {roughness: 0.4}),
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

/** Bộ phận hiện dần: phóng nhẹ từ 0,55 tới 1 quanh điểm pivot (hệ mô hình), mờ vào */
const Pop = ({k, pivot, children}: {k: number; pivot: [number, number, number]; children: React.ReactNode}) => {
  if (k < 0.005) return null;
  const s = 0.55 + 0.45 * smooth(clamp01(k));
  return (
    <group position={pivot} scale={[s, s, s]}>
      <group position={[-pivot[0], -pivot[1], -pivot[2]]}>{children}</group>
    </group>
  );
};

/* ---------- hình dựng sẵn ---------- */
const makeGeos = () => {
  const coch = H.makeCochlea(1);
  const cochIn = H.makeCochlea(0.62);
  const col = new Float32Array(cochIn.geometry.getAttribute('position').count * 3).fill(1);
  cochIn.geometry.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const membrane = H.makeMembrane();
  return {
    canal: H.makeCanal(),
    drum: H.makeDrum(),
    rim: H.makeDrumRim(),
    umbo: H.makeUmbo(),
    malleus: H.makeMalleus(),
    incusLong: H.makeIncusLong(),
    incusShort: H.makeIncusShort(),
    crusA: H.makeStapesCrus(0.14),
    crusB: H.makeStapesCrus(-0.14),
    foot: H.makeFootplate(),
    coch: coch.geometry,
    cochIn: cochIn.geometry,
    cochCols: cochIn.cols,
    loops: [0, 1, 2].map((i) => H.makeCanalLoop(i, 0.085)),
    loopsIn: [0, 1, 2].map((i) => H.makeCanalLoop(i, 0.045)),
    nerve: H.makeNerve(),
    brain: H.makeBrain(),
    brainstem: H.makeBrainstem(),
    membrane,
  };
};
type Geos = ReturnType<typeof makeGeos>;

const GOLD = new THREE.Color('#FFE066');
const BLUE = new THREE.Color('#8FE9FF');

/* ---------- sóng âm: các vòng tròn chạy từ ngoài tai vào ống tai ---------- */
const Rings = ({t}: {t: number}) => {
  const k = ringsK(t);
  if (k < 0.01) return null;
  const loud = loudAt(t);
  const color = new THREE.Color('#8FE9FF').lerp(new THREE.Color('#FFA445'), clamp01((loud - 0.3) / 0.7));
  const items = [];
  const X0 = -3.6;
  const X1 = 3.35;
  for (let i = 0; i < 6; i++) {
    const s = (t * 0.5 + i / 6) % 1;
    const x = X0 + s * (X1 - X0);
    const out = clamp01((x + 3.6) / 4.2);
    const rOut = (1.05 - 0.55 * smooth(out)) * (0.75 + 0.5 * loud);
    const r = x < 0.9 ? rOut : Math.min(rOut, H.CANAL_R((x - 0.95) / 2.55) * 0.78);
    const fade = Math.pow(Math.sin(Math.PI * s), 0.7);
    const y = x < 1 ? -0.1 : -0.12 - 0.09 * clamp01((x - 1) / 2.5);
    items.push(
      <mesh key={i} position={[x, y, -0.14]} rotation={[0, Math.PI / 2, 0]} scale={[r, r, r]} renderOrder={25}>
        <torusGeometry args={[1, 0.05 + 0.03 * loud, 8, 40]} />
        <meshBasicMaterial color={color} transparent opacity={0.85 * fade * k} depthTest={false} depthWrite={false} />
      </mesh>,
    );
  }
  return <group>{items}</group>;
};

/* ---------- hạt sáng chạy dọc đường dẫn: xanh (sóng âm) rồi vàng (tín hiệu điện) ---------- */
const Orb = ({t}: {t: number}) => {
  const o = orbAt(t);
  if (!o) return null;
  const color = BLUE.clone().lerp(GOLD, o.gold);
  const col = `#${color.getHexString()}`;
  return (
    <group>
      <mesh position={o.pos} renderOrder={30}>
        <sphereGeometry args={[0.3, 16, 12]} />
        <meshBasicMaterial color={col} transparent opacity={0.22 * o.k} depthTest={false} depthWrite={false} />
      </mesh>
      <mesh position={o.pos} renderOrder={31}>
        <sphereGeometry args={[0.13, 16, 12]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={o.k} depthTest={false} depthWrite={false} />
      </mesh>
    </group>
  );
};

/* ---------- sân khấu phóng to: tế bào lông trên màng đáy ---------- */
const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const Stage = ({t, geos, mats}: {t: number; geos: Geos; mats: Mats}) => {
  const amp = stageAmp(t);
  const dmg = stageDamage(t);
  const sig = stageSignal(t);
  // mặt phẳng màng đáy nhấp nhô theo sóng chạy
  const pos = geos.membrane.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) pos.setY(i, H.waveAt(pos.getX(i), t, amp));
  pos.needsUpdate = true;
  geos.membrane.computeVertexNormals();
  const cells = [];
  let id = 0;
  const dx = 0.05;
  for (const [ri, z] of H.STAGE_ROWS.entries()) {
    for (let j = 0; j < H.STAGE_N; j++, id++) {
      const x = -H.STAGE_LEN / 2 + 0.25 + (j * (H.STAGE_LEN - 0.5)) / (H.STAGE_N - 1);
      const y0 = H.waveAt(x, t, amp);
      const slope = (H.waveAt(x + dx, t, amp) - H.waveAt(x - dx, t, amp)) / (2 * dx);
      const vel = (H.waveAt(x, t + 0.03, amp) - H.waveAt(x, t - 0.03, amp)) / 0.06;
      const dead = dmg > 0.12 + 0.8 * hash(id + ri * 17);
      const act = !dead && sig > 0.01 && Math.abs(y0) > amp * 0.35;
      const h = dead ? 0.12 : 0.3;
      const lean = -Math.atan(slope) - (dead ? 0.9 * Math.sign(hash(id) - 0.5) : 0);
      const bend = dead ? 0 : Math.max(-0.9, Math.min(0.9, vel * 0.55));
      const bodyMat = dead ? mats.cellDead : act ? mats.cellFire : mats.cellAlive;
      cells.push(
        <group key={id} position={[x, y0, z]} rotation={[0, 0, lean]}>
          <mesh material={bodyMat} position={[0, h / 2, 0]} scale={[1, h / 0.3, 1]}>
            <capsuleGeometry args={[0.055, 0.2, 6, 10]} />
          </mesh>
          {!dead && (
            <group position={[0, h + 0.05, 0]} rotation={[0, 0, bend]}>
              {[-1, 0, 1].map((c) => (
                <mesh key={c} material={act ? mats.cellFire : mats.cilia} position={[c * 0.028, 0.055, 0]} rotation={[0, 0, c * 0.2]}>
                  <cylinderGeometry args={[0.009, 0.013, 0.11, 6]} />
                </mesh>
              ))}
            </group>
          )}
          {act && (
            <mesh position={[0, -0.09, 0]} material={mats.fibre}>
              <cylinderGeometry args={[0.012, 0.012, 0.16, 6]} />
            </mesh>
          )}
        </group>,
      );
    }
  }
  return (
    <group position={STAGE.toArray()}>
      <mesh geometry={geos.membrane} material={mats.membrane} />
      <mesh material={mats.stageFluid} rotation={[0, 0, Math.PI / 2]} position={[0, 0.1, 0]} renderOrder={6}>
        <capsuleGeometry args={[1.0, H.STAGE_LEN - 0.4, 12, 28]} />
      </mesh>
      {cells}
      {/* bó sợi thần kinh bên dưới, đưa tín hiệu đi về phía bên phải (đường tới não) */}
      <mesh material={mats.fibre} position={[0.8, -0.38, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.1, H.STAGE_LEN + 1.6, 12]} />
      </mesh>
      {sig > 0.01 &&
        Array.from({length: 7}, (_, i) => {
          const s = (t * 0.9 + i / 7) % 1;
          return (
            <mesh key={i} position={[-H.STAGE_LEN / 2 + s * (H.STAGE_LEN + 1.6) + 0.1, -0.38, 0.1]} renderOrder={30}>
              <sphereGeometry args={[0.1, 12, 10]} />
              <meshBasicMaterial color="#FFFFFF" transparent opacity={sig} depthTest={false} depthWrite={false} />
            </mesh>
          );
        })}
    </group>
  );
};

/* ---------- toàn bộ chiếc tai ---------- */
const Ear = ({t, geos, mats, pinna, brainGeo}: {t: number; geos: Geos; mats: Mats; pinna: THREE.BufferGeometry | null; brainGeo: THREE.BufferGeometry | null}) => {
  const vib = vibAmp(t);
  const sw = Math.sin(t * 2 * Math.PI * 6.5);
  const canal = canalAt(t);
  const drum = drumAt(t);
  const cav = cavityAt(t);
  const mal = malleusAt(t);
  const inc = incusAt(t);
  const sta = stapesAt(t);
  const coch = cochAt(t);
  const fill = fluidAt(t);
  const vest = vestAt(t);
  const nerve = nerveAt(t);
  const brain = brainAt(t);

  setOpacity(mats.canal, canal, 0.55);
  setOpacity(mats.drum, drum, 0.92);
  setOpacity(mats.rim, drum);
  setOpacity(mats.cavity, cav, 0.11);
  setOpacity(mats.malleus, mal);
  setOpacity(mats.incus, inc);
  setOpacity(mats.stapes, sta);
  setOpacity(mats.cochShell, coch, 0.4);
  setOpacity(mats.cochFluid, coch);
  setOpacity(mats.vest, vest, 0.5);
  setOpacity(mats.nerve, nerve);
  setOpacity(mats.brain, brain, 0.9);
  const loopK = [0, 1, 2].map((i) => loopsAt(t, i));
  glow(mats.drum, flash(t, T.drum) + 0.5 * vib * (0.5 + 0.5 * sw), '#FFF0D0', 0.6);
  glow(mats.malleus, flash(t, T.malleus) + 0.35 * vib, '#FFE9B0', 0.5);
  glow(mats.incus, flash(t, T.incus) + 0.35 * vib, '#D8F0FF', 0.5);
  glow(mats.stapes, flash(t, T.stapes) + 0.35 * vib, '#D8FFE6', 0.5);
  glow(mats.cochShell, flash(t, T.coch), '#CFF8FF', 0.5);
  glow(mats.loop, flash(t, T.loops), '#E8DCFF', 0.5);
  glow(mats.nerve, flash(t, T.nerve) + 0.4 * flash(t, T.carry), '#FFF2B0', 0.6);
  glow(mats.brain, flash(t, T.brain + 0.6) + 0.8 * flash(t, T.hear - 0.2), '#FFE9A8', 0.6);
  glow(mats.canal, flash(t, T.canal), '#FFE0D0', 0.4);

  // vỏ ốc tai đổ đầy dịch từ đáy tới đỉnh + dải sáng chạy theo sóng
  const nSeg = H.COCH_N;
  const full = Math.floor(fill * nSeg);
  geos.cochIn.setDrawRange(0, Math.max(0, full) * 6 * geos.cochCols);
  const cw = cochWave(t);
  const colAttr = geos.cochIn.getAttribute('color') as THREE.BufferAttribute;
  const base = new THREE.Color('#2FB5D4');
  const hi = new THREE.Color('#F4FFFF');
  const c = new THREE.Color();
  for (let i = 0; i <= nSeg; i++) {
    const d = i / nSeg - cw.u;
    const b = cw.k * Math.exp(-(d * d) / 0.006) + 0.1 * Math.sin(i * 0.5 - t * 6) * cw.k;
    c.copy(base).lerp(hi, clamp01(b));
    for (let kk = 0; kk < geos.cochCols; kk++) colAttr.setXYZ(i * geos.cochCols + kk, c.r, c.g, c.b);
  }
  colAttr.needsUpdate = true;

  const ossRock = 0.09 * vib;
  const wob = (ph: number) => Math.sin(t * 2 * Math.PI * 6.5 + ph);

  return (
    <group rotation={[0, 0, PHI]}>
      {pinna && <mesh geometry={pinna} material={mats.pinna} renderOrder={0} frustumCulled={false} />}
      <Rings t={t} />

      <Pop k={canal} pivot={[2.2, -0.15, 0]}>
        <mesh geometry={geos.canal} material={mats.canal} renderOrder={2} frustumCulled={false} />
      </Pop>

      <Pop k={drum} pivot={[3.5, -0.36, 0]}>
        <group position={H.DRUM_C.toArray()} quaternion={H.drumQuat()}>
          <mesh geometry={geos.drum} material={mats.drum} scale={[1, 1 + 0.9 * vib * sw, 1]} renderOrder={3} />
          <mesh geometry={geos.rim} material={mats.rim} rotation={[Math.PI / 2, 0, 0]} renderOrder={3} />
        </group>
      </Pop>

      <Pop k={cav} pivot={[4.1, 0.1, 0]}>
        <mesh material={mats.cavity} position={[4.15, 0.1, 0]} scale={[1.0, 1.0, 0.6]} renderOrder={1}>
          <sphereGeometry args={[1, 28, 20]} />
        </mesh>
      </Pop>

      {/* ba xương nhỏ: búa, đe, bàn đạp (rung nhẹ khi có rung động) */}
      <Pop k={mal} pivot={[3.55, 0.1, 0]}>
        <group position={[3.62, 0.5, 0]} rotation={[0, 0, ossRock * wob(0)]}>
          <group position={[-3.62, -0.5, 0]}>
            <mesh geometry={geos.malleus} material={mats.malleus} renderOrder={4} />
            <mesh material={mats.malleus} position={H.MAL_HEAD.toArray()} renderOrder={4}>
              <sphereGeometry args={[0.19, 20, 16]} />
            </mesh>
          </group>
        </group>
      </Pop>
      <Pop k={inc} pivot={[4.1, 0.2, 0]}>
        <group position={H.INC_BODY.toArray()} rotation={[0, 0, ossRock * 0.8 * wob(0.8)]}>
          <group position={[-H.INC_BODY.x, -H.INC_BODY.y, -H.INC_BODY.z]}>
            <mesh material={mats.incus} position={H.INC_BODY.toArray()} scale={[1, 0.85, 0.8]} renderOrder={4}>
              <sphereGeometry args={[0.23, 20, 16]} />
            </mesh>
            <mesh geometry={geos.incusLong} material={mats.incus} renderOrder={4} />
            <mesh geometry={geos.incusShort} material={mats.incus} renderOrder={4} />
            <mesh material={mats.incus} position={H.INC_TIP.toArray()} renderOrder={4}>
              <sphereGeometry args={[0.07, 12, 10]} />
            </mesh>
          </group>
        </group>
      </Pop>
      <Pop k={sta} pivot={[4.6, -0.38, 0]}>
        <group position={[0.06 * vib * wob(1.6), 0, 0]}>
          <mesh material={mats.stapes} position={H.STAPES_HEAD.toArray()} renderOrder={4}>
            <sphereGeometry args={[0.075, 12, 10]} />
          </mesh>
          <mesh geometry={geos.crusA} material={mats.stapes} renderOrder={4} />
          <mesh geometry={geos.crusB} material={mats.stapes} renderOrder={4} />
          <mesh geometry={geos.foot} material={mats.stapes} position={H.FOOT.toArray()} scale={[0.05, 0.3, 0.2]} renderOrder={4} />
        </group>
      </Pop>

      {/* ốc tai: vỏ trong, dịch bên trong */}
      <Pop k={coch} pivot={[5.95, -0.28, 0.3]}>
        <mesh geometry={geos.coch} material={mats.cochShell} renderOrder={5} frustumCulled={false} />
        <mesh geometry={geos.cochIn} material={mats.cochFluid} renderOrder={4} frustumCulled={false} />
      </Pop>

      {/* tiền đình và ba ống bán khuyên */}
      <Pop k={vest} pivot={[5.35, 0.58, -0.1]}>
        <mesh material={mats.vest} position={H.VEST.toArray()} renderOrder={5}>
          <sphereGeometry args={[0.3, 24, 18]} />
        </mesh>
      </Pop>
      {[0, 1, 2].map((i) => (
        <Pop key={i} k={loopK[i]} pivot={H.scAt(i, 0.5).toArray()}>
          <mesh geometry={geos.loops[i]} material={mats.loop} renderOrder={5} frustumCulled={false} />
          <mesh geometry={geos.loopsIn[i]} material={mats.loopFluid} renderOrder={4} frustumCulled={false} />
          <FluidDot t={t} i={i} mats={mats} k={fluidDots(t) * loopK[i]} />
        </Pop>
      ))}

      {/* dây thần kinh thính giác và não */}
      <Pop k={nerve} pivot={[7.7, -0.6, -0.2]}>
        <mesh geometry={geos.nerve} material={mats.nerve} renderOrder={3} frustumCulled={false} />
      </Pop>
      <Pop k={brain} pivot={H.BRAIN_C.toArray() as [number, number, number]}>
        {brainGeo !== null && <mesh geometry={geos.brain} material={mats.brain} position={H.BRAIN_C.toArray()} renderOrder={2} />}
      </Pop>
      <Orb t={t} />
    </group>
  );
};

/** Hạt chất lỏng chạy trong ống bán khuyên khi đầu xoay */
const FluidDot = ({t, i, mats, k}: {t: number; i: number; mats: Mats; k: number}) => {
  if (k < 0.02) return null;
  const u = (t * 0.7 + i * 0.31) % 1;
  const p = H.scAt(i, u);
  return (
    <mesh position={p} material={mats.cellFire} renderOrder={20}>
      <sphereGeometry args={[0.065, 12, 10]} />
    </mesh>
  );
};

export const Scene = ({t}: {t: number}) => {
  const parts = useParts();
  const mats = useMemo(() => makeMats(), []);
  const geos = useMemo(() => makeGeos(), []);
  if (!parts) return null;
  return <SceneBody t={t} parts={parts} mats={mats} geos={geos} />;
};

const SceneBody = ({t, parts, mats, geos}: {t: number; parts: ReturnType<typeof useParts> & object; mats: Mats; geos: Geos}) => {
  const {camera} = useThree();
  useReleaseOnFirstFrame();
  configureCamera(camera as THREE.PerspectiveCamera, t);
  const pinna = parts.find((p) => p.name === 'vanh-tai')?.geometry ?? null;
  const yaw = yawAt(t);
  const pv = CAMERA_PIVOT;
  const stageOn = STAGE_WINDOWS.some(([a, b]) => t >= a && t <= b);
  return (
    <>
      <Env />
      <Lights t={t} />
      <group position={[pv.x, pv.y, pv.z]} rotation={[0, yaw, 0]}>
        <group position={[-pv.x, -pv.y, -pv.z]}>
          <Ear t={t} geos={geos} mats={mats} pinna={pinna} brainGeo={geos.brain} />
        </group>
      </group>
      {stageOn && <Stage t={t} geos={geos} mats={mats} />}
    </>
  );
};

export const _unused = [sm, hookAt];

