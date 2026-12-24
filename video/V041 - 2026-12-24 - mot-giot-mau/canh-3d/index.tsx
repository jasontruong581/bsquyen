/* V041 "Một giọt máu có gì?" (video ngắn dọc, khuôn "bên trong cơ thể"): giọt máu rơi rồi lao vào trong, chui vào lòng mạch, xem lần lượt
   Thành phần 1 hồng cầu (hình đĩa lõm, hemoglobin, chở oxy, 120 ngày, tủy xương), Thành phần 2 bạch cầu (hiếm, bao lấy vi khuẩn), Thành phần 3 tiểu cầu
   (nút cầm máu ở chỗ rách, so cỡ, ~1 tuần), Thành phần 4 huyết tương, ghép lại 55 · 44 · 1 trên ống nghiệm ly tâm, phiếu công thức máu, rồi bốn nhóm
   xếp lại thành giọt máu và màn kết thương hiệu. Toàn bộ hình 3D vẽ bằng code (bộ dựng common/giai-phau), là hình minh hoạ.
   Lớp chữ của khuôn ở src/common/khuon-ngan.tsx. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useFonts} from '../../src/common/fonts';
import {FPS} from '../../src/timeline';
import {Scene} from './canh';
import {MotGiotMauOverlay} from './lop-phu';
import {timeline} from './moc';

export const id = 'mot-giot-mau';
export const durationInFrames = Math.ceil(timeline.total * FPS);

/* Không bật/tắt THREE.ColorManagement ở đây: cờ này do src/common/mau-three.ts chốt cho cả bundle (docs/video-dai-render.md, "Màu lệch giữa hai bản"). */
export const MotGiotMauVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  return (
    <AbsoluteFill style={{background: '#3A1220'}}>
      <AbsoluteFill>
        <ThreeCanvas width={1080} height={1920} flat dpr={1} camera={{fov: 34, near: 0.05, far: 1500, position: [0, 40, -50]}} gl={{antialias: true, alpha: true}}>
          <Scene t={t} />
        </ThreeCanvas>
      </AbsoluteFill>
      <MotGiotMauOverlay t={t} frame={frame} />
    </AbsoluteFill>
  );
};
