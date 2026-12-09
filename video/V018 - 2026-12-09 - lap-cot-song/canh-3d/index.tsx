/* V018 "Lắp cột sống: vì sao ngồi lâu là lưng kêu?" (video 3D dài, không gắn bài viết): dựng bằng @remotion/three (three.js), hình khối sinh bằng code
   (cot-song.ts: lathe, elip, torus, ống thon), tô bóng toon + viền đen + bóng đổ nhẹ lên tường phía sau, camera một mạch có nghiêng khung hình (may-quay.ts),
   nhãn 2D có đường chỉ và các bảng (lop-phu.tsx). Nhân vật xuyên suốt: Đốt-đốt, một đốt sống nhỏ có mặt, đứng một mình ở đầu video rồi đi cùng mô hình. Dùng lại chất liệu toon của V005. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {shared, HEIGHT, WIDTH} from '../../V005 - 2026-11-26 - phoi-tam-soat/canh-3d/chat-lieu';
import {GEO, basic} from './chung';
import {Mascot, SpineModel} from './dung-canh';
import {gapAt, kappaAt, mascAt, sigmaAt} from './hanh-trinh';
import {cameraAt} from './may-quay';
import {LapCotSongOverlay, Sky} from './lop-phu';
import {T, timeline} from './moc';

export const id = 'lap-cot-song';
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
  cam.far = 220;
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld(true);
  return null;
};

const WALL_Z = -10;

const Scene = ({t}: {t: number}) => {
  shared.uTime.value = t;
  shared.uLamp.value = 0;
  shared.uFogK.value = 0;
  const st = {g: gapAt(t), kappa: kappaAt(t), sigma: sigmaAt(t)};
  const m = mascAt(t);
  const cam = cameraAt(t).quat;
  return (
    <>
      <CameraRig t={t} />
      <directionalLight position={[-4, 8, 14]} intensity={1} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-24} shadow-camera-right={24} shadow-camera-top={24} shadow-camera-bottom={-24} shadow-camera-near={1} shadow-camera-far={80} shadow-radius={6} shadow-bias={-0.0004} />
      {/* tường phía sau chỉ để hứng bóng đổ nhẹ */}
      <mesh position={[0, -13, WALL_Z]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <shadowMaterial opacity={0.06} color="#0b2a4a" />
      </mesh>

      <SpineModel t={t} st={st} />
      <Mascot t={t} m={m} cam={cam} />

      {/* hoa giấy chúc mừng */}
      {t >= T.party &&
        Array.from({length: 46}, (_, i) => {
          const r1 = (i * 0.6180339) % 1;
          const r2 = (i * 0.7548776) % 1;
          const y = -2 - (((t - T.party) * (2.2 + r2 * 2.2) + r1 * 30) % 30) + 18;
          return <mesh key={i} geometry={GEO.box} material={CONFETTI[i % 6]} position={[(r1 - 0.5) * 30 + Math.sin(t * 1.6 + i) * 0.7, y - 6, 6 + (r2 - 0.5) * 8]} rotation={[t * 3 + i, t * 2.2, i]} scale={[0.4, 0.24, 0.05]} />;
        })}
    </>
  );
};

export const LapCotSongVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  return (
    <AbsoluteFill>
      <Sky t={t} />
      <AbsoluteFill>
        <ThreeCanvas width={WIDTH} height={HEIGHT} shadows linear flat dpr={1} camera={{fov: 32, near: 0.1, far: 220, position: [0, 3, 30]}} gl={{antialias: true}}>
          <Scene t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <LapCotSongOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
