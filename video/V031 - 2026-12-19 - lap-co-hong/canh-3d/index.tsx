/* V031 "Lắp cổ họng: vì sao thức ăn không lọt vào đường thở" (video 3D ngắn, không gắn bài viết, kể theo "Bản 1 đến Bản 7"):
   xương hàm, răng, lưỡi, họng, nắp thanh quản, thanh quản, khí quản, thực quản, dạ dày là mô hình thật BodyParts3D (CC BY 4.0; ghi công ở NGUON.md và public/mo-hinh/GHI-CONG.txt)
   dựng bằng @remotion/three, nhìn mặt cắt dọc giữa, vật liệu bóng mềm, nền xanh lục đậm; miếng ăn, hạt không khí, vòng sụn C, sóng nhu động, dây thanh nhìn từ trên vẽ bằng code (hình minh hoạ).
   Lớp phủ 2D: tiêu đề "Bản N", hộp tick, thẻ số liệu, nhãn, phụ đề (lop-phu.tsx). */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {Scene} from './canh';
import {Sky} from './nen';
import {LapCoHongOverlay} from './lop-phu';
import {timeline} from './moc';

export const id = 'lap-co-hong';
export const durationInFrames = Math.ceil(timeline.total * FPS);

export const LapCoHongVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  // R3F dùng không gian màu sRGB; các video 3D cũ tắt quản lý màu toàn cục nên bật lại ở đây trước khi tạo vật liệu
  THREE.ColorManagement.enabled = true;
  return (
    <AbsoluteFill>
      <Sky t={t} />
      <AbsoluteFill>
        <ThreeCanvas width={1080} height={1920} flat dpr={1} camera={{fov: 30, near: 0.5, far: 400, position: [0, 0, 15]}} gl={{antialias: true, alpha: true}}>
          <Scene t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <LapCoHongOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
