/* V042 "Mỡ máu đóng mảng trong mạch như thế nào?" (video ngắn dọc, khuôn "bên trong cơ thể"): lát cắt dọc một động mạch, xem lần lượt Bước 1 hạt LDL,
   Bước 2 thành mạch tổn thương, Bước 3 LDL lọt vào thành mạch và bạch cầu nuốt thành tế bào bọt, Bước 4 mảng xơ vữa có vỏ xơ, lòng mạch hẹp dần, mảng nứt
   và cục máu đông, rồi lối sống, xét nghiệm mỡ máu, dấu hiệu gọi 115 và màn kết thương hiệu. Toàn bộ hình 3D vẽ bằng code (bộ dựng common/giai-phau),
   là hình minh hoạ. Lớp chữ của khuôn ở src/common/khuon-ngan.tsx. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {Scene} from './canh';
import {MangXoVuaOverlay} from './lop-phu';
import {timeline} from './moc';

export const id = 'mang-xo-vua';
export const durationInFrames = Math.ceil(timeline.total * FPS);

/* Không bật/tắt THREE.ColorManagement ở đây: cờ này do src/common/mau-three.ts chốt cho cả bundle (docs/video-dai-render.md, "Màu lệch giữa hai bản"). */
export const MangXoVuaVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  return (
    <AbsoluteFill style={{background: '#3A1220'}}>
      <AbsoluteFill>
        <ThreeCanvas width={1080} height={1920} flat dpr={1} camera={{fov: 34, near: 0.05, far: 1500, position: [0, 0, 60]}} gl={{antialias: true, alpha: true}}>
          <Scene t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <MangXoVuaOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
