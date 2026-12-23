/* V036 "Cục máu đông: từ vết đứt tay đến đột quỵ" (video ngắn dọc, khuôn "bên trong cơ thể"): mở bằng bàn tay đứt rồi lóe sang não,
   chui vào vết đứt xem ba bước cầm máu (co mạch, nút tiểu cầu, lưới fibrin), cục máu tự tan, rồi ba chỗ cục máu nằm sai chỗ
   (giữa lòng mạch, trên mảng bám, trong tĩnh mạch chân, trong tim rung nhĩ), mảnh vỡ trôi tới phổi / tim / não, 9/10 ca đột quỵ do tắc mạch,
   cách phòng, dấu hiệu cần đi khám hoặc gọi 115, rồi quay về đúng khung mở đầu để lặp tròn.
   Não là mô hình thật BodyParts3D (CC BY 4.0, ghi công ở NGUON.md); phần còn lại vẽ bằng code, là hình minh hoạ. Lớp chữ của khuôn ở src/common/khuon-ngan.tsx. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {Scene} from './canh';
import {Nen} from './nen';
import {CucMauDongOverlay} from './lop-phu';
import {timeline} from './moc';

export const id = 'cuc-mau-dong';
export const durationInFrames = Math.ceil(timeline.total * FPS);

/* Không bật/tắt THREE.ColorManagement ở đây: cờ này do src/common/mau-three.ts chốt cho cả bundle (docs/video-dai-render.md, "Màu lệch giữa hai bản"). */
export const CucMauDongVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  return (
    <AbsoluteFill>
      <Nen t={t} />
      <AbsoluteFill>
        <ThreeCanvas width={1080} height={1920} flat dpr={1} camera={{fov: 34, near: 0.05, far: 2000, position: [0, 40, -50]}} gl={{antialias: true, alpha: true}}>
          <Scene t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <CucMauDongOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
