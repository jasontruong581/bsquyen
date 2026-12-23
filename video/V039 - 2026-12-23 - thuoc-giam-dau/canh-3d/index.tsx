/* V039 "Viên thuốc giảm đau đi đâu trong cơ thể?" (video ngắn dọc, khuôn "bên trong cơ thể"): mở bằng viên thuốc trước miệng,
   đi theo viên thuốc qua thực quản, dạ dày (tan ra), ruột non (thấm vào máu), tĩnh mạch cửa, gan, tim, tới mô sưng đau (prostaglandin),
   gan biến đổi và thận thải ra, vì sao liều quan trọng (paracetamol ẩn trong thuốc cảm, thuốc kháng viêm với dạ dày và thận),
   rồi quay về đúng khung mở đầu để lặp tròn. Toàn bộ hình vẽ bằng code (hình minh hoạ), lớp chữ của khuôn ngắn ở src/common/khuon-ngan.tsx. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {Scene} from './canh';
import {Nen} from './nen';
import {ThuocGiamDauOverlay} from './lop-phu';
import {timeline} from './moc';

export const id = 'thuoc-giam-dau';
export const durationInFrames = Math.ceil(timeline.total * FPS);

/* Không bật/tắt THREE.ColorManagement ở đây: cờ này do src/common/mau-three.ts chốt cho cả bundle (docs/video-dai-render.md, "Màu lệch giữa hai bản"). */
export const ThuocGiamDauVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  return (
    <AbsoluteFill>
      <Nen t={t} />
      <AbsoluteFill>
        <ThreeCanvas width={1080} height={1920} flat dpr={1} camera={{fov: 34, near: 0.05, far: 2000, position: [0, 70, 60]}} gl={{antialias: true, alpha: true}}>
          <Scene t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <ThuocGiamDauOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
