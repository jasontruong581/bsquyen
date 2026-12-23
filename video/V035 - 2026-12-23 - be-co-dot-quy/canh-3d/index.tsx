/* V035 "Bẻ cổ có gây đột quỵ không?" (video ngắn dọc, khuôn "bên trong cơ thể"): mở bằng cú "rắc" ở gáy nhìn từ phía sau,
   chui vào cổ thấy khớp nhỏ và hai động mạch đốt sống, bóc tách động mạch (rất hiếm), cục máu đông chặn mạch não,
   dấu hiệu phải gọi 115, lời khuyên giãn cơ, rồi quay về đúng khung mở đầu để lặp tròn.
   Mô hình xương, sọ, não, động mạch là BodyParts3D (CC BY 4.0, ghi công ở NGUON.md); phần vẽ bằng code (lớp thành mạch, khớp, cục máu đông,
   tiểu não, cầu não) là hình minh hoạ. Lớp chữ của khuôn ngắn ở src/common/khuon-ngan.tsx. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {Scene} from './canh';
import {Nen} from './nen';
import {BeCoDotQuyOverlay} from './lop-phu';
import {timeline} from './moc';

export const id = 'be-co-dot-quy';
export const durationInFrames = Math.ceil(timeline.total * FPS);

/* Không bật/tắt THREE.ColorManagement ở đây: cờ này do src/common/mau-three.ts chốt cho cả bundle (docs/video-dai-render.md, "Màu lệch giữa hai bản"). */
export const BeCoDotQuyVideo = () => {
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
      <BeCoDotQuyOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
