/* V053 "Loãng xương âm thầm" — khuôn lai (ảnh AI tả thực + đồ hoạ 2D), video dọc 1080x1920, 30 fps.
   Lớp, từ dưới lên: cảnh (canh.tsx) → phụ đề → màn kết → thẻ "Ảnh minh họa" (trên cùng, thấy cả ở màn kết) → âm thanh. Mốc thời gian: moc.ts. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {Captions} from '../../src/common/overlays';
import {FPS} from '../../src/timeline';
import {AmThanh} from './am-thanh';
import {CacCanh} from './canh';
import {TheMinhHoa} from './chung';
import {E, tl} from './moc';

export const id = 'loang-xuong';
export const durationInFrames = Math.ceil(tl.total * FPS);

export const LoangXuongVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  return (
    <AbsoluteFill style={{background: '#1a0508'}}>
      <CacCanh t={t} />
      <Captions t={t} tl={tl} />
      <ManKetRuou t={t} tu={E(12) + 0.4} note="Chăm xương không bao giờ là quá sớm" hienThe={false} />
      <TheMinhHoa />
      <AmThanh />
    </AbsoluteFill>
  );
};

