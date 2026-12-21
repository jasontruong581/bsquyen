/* V032 "Lắp tuyến tuỵ: men tiêu hoá, insulin và glucagon" (video 3D ngắn, không gắn bài viết, kể theo "Bản 1 đến Bản 7"):
   tuỵ, ống tuỵ, tá tràng, dạ dày, lách, gan, túi mật, ống mật, cột sống là mô hình thật BodyParts3D (CC BY 4.0; ghi công ở NGUON.md và public/mo-hinh/GHI-CONG.txt) dựng bằng @remotion/three,
   vật liệu bóng mềm, nền xanh lục đậm; tiểu đảo, tế bào beta và an-pha, insulin, glucagon, đường, cửa tế bào, men cắt thức ăn vẽ bằng code (hình minh hoạ).
   Lớp phủ 2D: tiêu đề "Bản N", hộp tick, thẻ số liệu, nhãn, phụ đề (lop-phu.tsx). */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {Scene} from './canh';
import {Sky} from './nen';
import {LapTuyenTuyOverlay} from './lop-phu';
import {timeline} from './moc';

export const id = 'lap-tuyen-tuy';
export const durationInFrames = Math.ceil(timeline.total * FPS);

export const LapTuyenTuyVideo = () => {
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
      <LapTuyenTuyOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
