/* V075 — khuôn lai, dọc 1080x1920, 30 fps. Lớp từ dưới lên: ảnh và thẻ (canh.tsx) → phụ đề → màn kết → âm thanh. Mốc: moc.ts. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {Captions} from '../../src/common/overlays';
import {FPS} from '../../src/timeline';
import {AmThanh} from './am-thanh';
import {CacCanh} from './canh';
import {TheAnhMinhHoa} from './chung';
import {E, tl} from './moc';

export const id = 'tieu-dem-tuyen-tien-liet';
export const durationInFrames = Math.ceil(tl.total * FPS);

export const TieuDemVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const ket = E(9) + 0.4;
  return (
    <AbsoluteFill style={{background: '#1a0508'}}>
      <CacCanh t={t} />
      <Captions t={t} tl={tl} />
      <ManKetRuou t={t} tu={ket} note="Ghi ba ngày đi tiểu trước khi đi khám" hienThe={false} />
      {t >= ket && <TheAnhMinhHoa />}
      <AmThanh />
    </AbsoluteFill>
  );
};
