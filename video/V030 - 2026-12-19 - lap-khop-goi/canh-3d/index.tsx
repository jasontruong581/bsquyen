/* V030 "Lắp khớp gối: sụn, dây chằng và vì sao gối kêu lục cục" (video 3D dài, không gắn bài viết, kể theo "Bản 1 đến Bản 7"):
   xương đùi, xương chày, xương mác, xương bánh chè và các cơ tứ đầu là mô hình thật BodyParts3D (CC BY 4.0; ghi công ở NGUON.md và public/mo-hinh/GHI-CONG.txt) dựng bằng @remotion/three,
   vật liệu bóng mềm, nền xanh lục đậm; sụn khớp, sụn chêm, dây chằng, màng hoạt dịch, dịch khớp, bọt khí vẽ bằng code (hình minh hoạ).
   Lớp phủ 2D: tiêu đề "Bản N", hộp tick, thẻ số liệu, nhãn, phụ đề (lop-phu.tsx). */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {Scene} from './canh';
import {Sky} from './nen';
import {LapKhopGoiOverlay} from './lop-phu';
import {timeline} from './moc';

export const id = 'lap-khop-goi';
export const durationInFrames = Math.ceil(timeline.total * FPS);

export const LapKhopGoiVideo = () => {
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
      <LapKhopGoiOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
