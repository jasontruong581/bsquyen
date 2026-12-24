/* Cảnh thử kỹ thuật cho bộ dựng giải phẫu (common/giai-phau), KHÔNG đăng: 1080x1920, 18 giây, không lời.
   GiaiPhauThu = không dùng lớp ống kính; GiaiPhauThuKinh = có lớp ống kính (độ mờ theo độ sâu, bóng tiếp xúc, quầng sáng).
   Dựng: bundle src/index.ts rồi `npm run render:seek -- --bundle <thư mục> --comp GiaiPhauThu --out-dir <thư mục>` (xem docs/video-dai-render.md). */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useFonts} from '../common/fonts';
import {FPS} from '../timeline';
import {Canh} from './canh';

export const durationInFrames = 18 * FPS;

const Khung = ({kinh}: {kinh: boolean}) => {
  const frame = useCurrentFrame();
  useFonts();
  return (
    <AbsoluteFill style={{background: '#2A0D16'}}>
      <ThreeCanvas width={1080} height={1920} flat dpr={1} camera={{fov: 50, near: 0.05, far: 600, position: [0, 0, 10]}} gl={{antialias: true, alpha: true}}>
        <Canh t={frame / FPS} kinh={kinh} />
      </ThreeCanvas>
      <div style={{position: 'absolute', left: 44, top: 1090, fontFamily: "'Be Vietnam Pro', sans-serif", fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.85)', textShadow: '0 2px 8px rgba(0,0,0,0.6)'}}>Hình minh hoạ</div>
    </AbsoluteFill>
  );
};

export const GiaiPhauThu = () => <Khung kinh={false} />;
export const GiaiPhauThuKinh = () => <Khung kinh />;
