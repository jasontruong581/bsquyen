/* V019 "Lắp con mắt: vì sao con bạn bị cận thị?" (video 3D dài, không gắn bài viết, kể theo "Bản 1 đến Bản 7"):
   mô hình mắt thật BodyParts3D (CC BY 4.0; ghi công ở NGUON.md và public/mo-hinh/GHI-CONG.txt) dựng bằng @remotion/three, vật liệu bóng mềm, nền xanh đậm;
   tia sáng, mặt cắt, độ dài nhãn cầu cận thị vẽ/biến dạng bằng code. Lớp phủ 2D: tiêu đề "Bản N", hộp tick, thẻ số liệu, nhãn, phụ đề (lop-phu.tsx). */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {Scene} from './canh';
import {Sky} from './nen';
import {LapConMatOverlay} from './lop-phu';
import {timeline} from './moc';

export const id = 'lap-con-mat';
export const durationInFrames = Math.ceil(timeline.total * FPS);

export const LapConMatVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  // R3F dùng không gian màu sRGB; các video 3D cũ tắt quản lý màu toàn cục nên bật lại ở đây trước khi tạo vật liệu
  THREE.ColorManagement.enabled = true;
  return (
    <AbsoluteFill>
      <Sky t={t} />
      <AbsoluteFill>
        <ThreeCanvas width={1080} height={1920} flat dpr={1} camera={{fov: 30, near: 0.5, far: 200, position: [0, 0, 15]}} gl={{antialias: true, alpha: true}}>
          <Scene t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <LapConMatOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
