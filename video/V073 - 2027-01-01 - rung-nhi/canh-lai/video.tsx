/* V073 "Rung nhĩ: tim loạn nhịp và cục máu đông lên não" — khuôn lai, dọc 1080x1920, 30 fps.
   Lớp, từ dưới lên: ảnh và 3D (canh.tsx) → phụ đề → màn kết → âm thanh. Mốc thời gian: moc.ts. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {Captions} from '../../src/common/overlays';
import {FPS} from '../../src/timeline';
import {AmThanh} from './am-thanh';
import {CacCanh} from './canh';
import {TheAnhMinhHoa} from './chung';
import {E, tl} from './moc';

export const id = 'rung-nhi';
export const durationInFrames = Math.ceil(tl.total * FPS);

export const RungNhiVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const ket = E(9) + 0.4;
  return (
    <AbsoluteFill style={{background: '#1a0508'}}>
      <CacCanh t={t} />
      <Captions t={t} tl={tl} />
      <ManKetRuou t={t} tu={ket} note="Bắt mạch cho người nhà hôm nay" hienThe={false} />
      {t >= ket && <TheAnhMinhHoa />}
      <AmThanh />
    </AbsoluteFill>
  );
};
