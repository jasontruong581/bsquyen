/* V040 "Lắp dạ dày: vì sao axit không tự ăn mình" (video 3D, không gắn bài viết, kể theo "Bản 1 đến Bản 6"):
   dạ dày, thực quản, tá tràng là mô hình thật BodyParts3D (CC BY 4.0; ghi công ở NGUON.md và public/mo-hinh/GHI-CONG.txt); lát cắt thành dạ dày, hạt axit, tế bào, vi khuẩn HP,
   viên thuốc vẽ bằng code (hình minh hoạ, to hơn thật). Dựng bằng @remotion/three, vật liệu bóng mềm, nền xanh chàm.
   Lớp phủ 2D: tiêu đề "Bản N", hộp tick, thẻ số liệu, nhãn, phụ đề (lop-phu.tsx). */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {Scene} from './canh';
import {Sky} from './nen';
import {LapDaDayOverlay} from './lop-phu';
import {timeline} from './moc';

export const id = 'lap-da-day';
export const durationInFrames = Math.ceil(timeline.total * FPS);

export const LapDaDayVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  // R3F dùng không gian màu sRGB; các video 3D cũ tắt quản lý màu toàn cục nên bật lại ở đây trước khi tạo vật liệu
  THREE.ColorManagement.enabled = true;
  return (
    <AbsoluteFill>
      <Sky t={t} />
      <AbsoluteFill>
        <ThreeCanvas width={1080} height={1920} flat dpr={1} camera={{fov: 30, near: 0.5, far: 600, position: [0, 0, 15]}} gl={{antialias: true, alpha: true}}>
          <Scene t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <LapDaDayOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
