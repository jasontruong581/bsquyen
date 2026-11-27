/* V015 "Lắp bộ não: vì sao ngủ không phải là lãng phí?" (video 3D dài, không gắn bài viết): dựng bằng @remotion/three (three.js), hình khối sinh bằng code
   (giai-phau.ts: SDF + nhiễu nếp nhăn + marching cubes), tô bóng toon + viền đen + bóng đổ nhẹ lên tường phía sau, camera một mạch (may-quay.ts),
   nhãn 2D có đường chỉ và các bảng số liệu (lop-phu.tsx). Mạch xuyên suốt: Nô-nô, tế bào thần kinh nhỏ, đi cùng mô hình rồi đội mũ đi ngủ;
   cảnh phóng to vào mạng tế bào thần kinh lúc nói ngủ sâu và giấc ngủ REM (mang-than-kinh.tsx). Dùng lại chất liệu toon của V005. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {shared, HEIGHT, WIDTH} from '../../V005 - 2026-11-26 - phoi-tam-soat/canh-3d/chat-lieu';
import {GEO, V, basic} from './chung';
import {BrainModel, HookBrain, Shells} from './nao';
import {Nono} from './nhan-vat';
import {NeuronStage} from './mang-than-kinh';
import {modelScale, night, nonoAt} from './hanh-trinh';
import {cameraAt} from './may-quay';
import {LapBoNaoOverlay, Sky} from './lop-phu';
import {T, S, timeline, win} from './moc';

export const id = 'lap-bo-nao';
export const durationInFrames = Math.ceil(timeline.total * FPS);

const CONFETTI = ['#FF8A1F', '#FFD23C', '#2FC46B', '#1F8FE8', '#FF5C8A', '#7B4FE0'].map((c) => basic(c));

const CameraRig = ({t}: {t: number}) => {
  const {camera} = useThree();
  const c = cameraAt(t);
  const cam = camera as THREE.PerspectiveCamera;
  cam.position.copy(c.eye);
  cam.quaternion.copy(c.quat);
  cam.fov = c.fov;
  cam.near = 0.1;
  cam.far = 140;
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
  return null;
};

const MODEL_PIVOT = V(0, -0.4, 0);
const WALL_Z = -4.2;

/** Đại não hóa trong suốt để thấy hồi hải mã, mạng tế bào thần kinh (cảnh 8) và dòng phát lại ký ức (cảnh 14) */
const ghostAt = (t: number) => Math.max(win(t, T.hippo - 0.6, T.soft - 0.3, 0.4), win(t, S(14) - 0.2, T.glym - 0.7, 0.5));

const Scene = ({t}: {t: number}) => {
  shared.uTime.value = t;
  shared.uLamp.value = 0;
  shared.uFogK.value = 0;

  const k = modelScale(t);
  const ghost = ghostAt(t);
  const nono = nonoAt(t);
  const n = night(t);
  // nổi trong dịch não tủy: lắc rất nhẹ; ban đêm não "thở" nhẹ
  const floating = win(t, T.csf, T.weight, 0.5);
  const sway = 0.014 * Math.sin(t * 1.7) * floating;
  const breathe = 1 + 0.008 * Math.sin(t * 2.2) * n;

  return (
    <>
      <CameraRig t={t} />
      <directionalLight position={[-3, 5, 12]} intensity={1} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={14} shadow-camera-bottom={-14} shadow-camera-near={1} shadow-camera-far={60} shadow-radius={6} shadow-bias={-0.0004} />
      {/* tường phía sau chỉ để hứng bóng đổ nhẹ */}
      <mesh position={[0, 0, WALL_Z]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <shadowMaterial opacity={0.06} color="#0b2a4a" />
      </mesh>

      <HookBrain t={t} />

      {/* mô hình: thu nhỏ biến mất khi vào cảnh phóng to */}
      <group position={[MODEL_PIVOT.x * (1 - k), MODEL_PIVOT.y * (1 - k) + 0.05 * Math.sin(t * 1.3) * floating, MODEL_PIVOT.z * (1 - k)]} rotation={[0, 0, sway]} scale={k * breathe}>
        <BrainModel t={t} ghost={ghost} />
        <Shells t={t} />
      </group>

      <NeuronStage t={t} />

      <Nono t={t} p={nono.p} s={nono.s} mood={nono.mood} cap={nono.cap} squash={nono.squash} tilt={nono.tilt} eyeShift={nono.eyeShift} zzz={nono.zzz} />

      {/* hoa giấy chúc mừng */}
      {t >= T.party &&
        Array.from({length: 46}, (_, i) => {
          const r1 = (i * 0.6180339) % 1;
          const r2 = (i * 0.7548776) % 1;
          const y = 12 - (((t - T.party) * (2.2 + r2 * 2.2) + r1 * 22) % 22);
          return <mesh key={i} geometry={GEO.box} material={CONFETTI[i % 6]} position={[(r1 - 0.5) * 18 + Math.sin(t * 1.6 + i) * 0.7, y, 3.5 + (r2 - 0.5) * 6]} rotation={[t * 3 + i, t * 2.2, i]} scale={[0.3, 0.18, 0.04]} />;
        })}
    </>
  );
};

export const LapBoNaoVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  return (
    <AbsoluteFill>
      <Sky t={t} />
      <AbsoluteFill>
        <ThreeCanvas width={WIDTH} height={HEIGHT} shadows linear flat dpr={1} camera={{fov: 32, near: 0.1, far: 140, position: [0, 3, 30]}} gl={{antialias: true}}>
          <Scene t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <LapBoNaoOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
