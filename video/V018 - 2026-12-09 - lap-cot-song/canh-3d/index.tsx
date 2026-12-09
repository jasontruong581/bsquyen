/* V018 "Lắp cột sống: vì sao ngồi lâu là lưng kêu?" (video 3D dài, không gắn bài viết, kể theo "Bản 1 đến Bản 7"):
   mô hình giải phẫu thật BodyParts3D (CC BY 4.0; ghi công ở NGUON.md và public/mo-hinh/GHI-CONG.txt) dựng bằng @remotion/three, vật liệu bóng mềm, nền xanh đậm;
   tủy sống, nhân đĩa đệm, rễ thần kinh, dây chằng, cơ bụng tự vẽ bằng code (ve-code.tsx). Lớp phủ 2D: tiêu đề "Bản N", hộp tick, thẻ số liệu, nhãn, phụ đề (lop-phu.tsx). */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {Scene} from './canh';
import {Sky} from './nen';
import {LapCotSongOverlay} from './lop-phu';
import {timeline} from './moc';

export const id = 'lap-cot-song';
export const durationInFrames = Math.ceil(timeline.total * FPS);

export const LapCotSongVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  // R3F dùng không gian màu sRGB; các video 3D cũ tắt quản lý màu toàn cục nên bật lại ở đây trước khi tạo vật liệu
  THREE.ColorManagement.enabled = true;
  return (
    <AbsoluteFill>
      <Sky t={t} />
      <AbsoluteFill>
        <ThreeCanvas width={1080} height={1920} flat dpr={1} camera={{fov: 30, near: 1, far: 3000, position: [-300, 0, 0]}} gl={{antialias: true, alpha: true}}>
          <Scene t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <LapCotSongOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
