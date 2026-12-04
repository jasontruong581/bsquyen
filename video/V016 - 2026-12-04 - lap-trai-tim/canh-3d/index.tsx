/* V016 "Lắp trái tim: vì sao tim có 4 ngăn và 4 van?" (video 3D dài, không gắn bài viết): dựng bằng @remotion/three (three.js), hình khối sinh bằng code
   (giai-phau.ts: elip hòa vào nhau + marching cubes, ống theo đường cong), tô bóng toon + viền đen + bóng đổ nhẹ lên tường phía sau, camera một mạch (may-quay.ts),
   nhãn 2D có đường chỉ và các bảng số liệu (lop-phu.tsx). Mạch xuyên suốt: Hồng-hồng, hồng cầu nhỏ, đi cùng mô hình rồi cưỡi dòng máu qua từng buồng và từng van
   (xanh khi nghèo oxy, đỏ lên khi qua phổi). Dùng lại chất liệu toon của V005. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {shared, HEIGHT, WIDTH} from '../../V005 - 2026-11-26 - phoi-tam-soat/canh-3d/chat-lieu';
import {GEO, basic} from './chung';
import {HEART_POS, HEART_SCALE, HEART_TILT} from './giai-phau';
import {HeartModel, HookHeart} from './tim';
import {Cell} from './nhan-vat';
import {cellAt, thump} from './hanh-trinh';
import {cameraAt} from './may-quay';
import {LapTraiTimOverlay, Sky} from './lop-phu';
import {T, timeline} from './moc';

export const id = 'lap-trai-tim';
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

const WALL_Z = -4.2;

const Scene = ({t}: {t: number}) => {
  shared.uTime.value = t;
  shared.uLamp.value = 0;
  shared.uFogK.value = 0;

  const cell = cellAt(t);
  const th = thump(t);
  // nhịp tim: phồng nhẹ rồi trở lại, hơi nén theo chiều ngang
  const beat = 1 + 0.045 * th;

  return (
    <>
      <CameraRig t={t} />
      <directionalLight position={[-3, 5, 12]} intensity={1} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-14} shadow-camera-right={14} shadow-camera-top={14} shadow-camera-bottom={-14} shadow-camera-near={1} shadow-camera-far={60} shadow-radius={6} shadow-bias={-0.0004} />
      {/* tường phía sau chỉ để hứng bóng đổ nhẹ */}
      <mesh position={[0, 0, WALL_Z]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <shadowMaterial opacity={0.06} color="#0b2a4a" />
      </mesh>

      <HookHeart t={t} />

      <group position={[HEART_POS.x, HEART_POS.y, HEART_POS.z]} rotation={[0, 0, HEART_TILT]} scale={HEART_SCALE * beat}>
        <HeartModel t={t} />
      </group>

      <Cell t={t} p={cell.p} s={cell.s} mood={cell.mood} oxy={cell.oxy} squash={cell.squash} tilt={cell.tilt} />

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

export const LapTraiTimVideo = () => {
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
      <LapTraiTimOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
