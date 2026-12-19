/* V029 "Lắp lá phổi: khí đi vào, bụi đi ra" (video 3D dài, không gắn bài viết, kể theo "Bản 1 đến Bản 7"):
   khí quản, thanh quản, phế quản, cây phế quản, cơ hoành, khung xương ngực là mô hình thật BodyParts3D (CC BY 4.0; ghi công ở NGUON.md và public/mo-hinh/GHI-CONG.txt) dựng bằng @remotion/three,
   vật liệu bóng mềm, nền xanh lục đậm; hai bao phổi (BodyParts3D không có mô phổi), màng phổi, nhánh tiểu phế quản, phế nang, lông chuyển, chất nhầy, khói và các hạt vẽ bằng code (hình minh hoạ).
   Lớp phủ 2D: tiêu đề "Bản N", hộp tick, thẻ số liệu, nhãn, phụ đề (lop-phu.tsx). */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {Scene} from './canh';
import {Sky} from './nen';
import {LapLaPhoiOverlay} from './lop-phu';
import {timeline} from './moc';

export const id = 'lap-la-phoi';
export const durationInFrames = Math.ceil(timeline.total * FPS);

export const LapLaPhoiVideo = () => {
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
      <LapLaPhoiOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
