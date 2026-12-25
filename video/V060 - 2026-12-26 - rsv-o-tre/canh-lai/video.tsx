/* V060 "RSV ở trẻ nhỏ: khi cảm lạnh trở thành viêm tiểu phế quản" — khuôn lai bản 2 (ảnh AI 2.5D + đồ hoạ 2D), video ngắn dọc 1080x1920, 30 fps.
   Lớp, từ dưới lên: cảnh (canh.tsx) → phụ đề → màn kết → âm thanh. Mốc thời gian: moc.ts (theo giọng đọc). */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {Captions} from '../../src/common/overlays';
import {FPS} from '../../src/timeline';
import {AmThanh} from './am-thanh';
import {CacCanh} from './canh';
import {E, tl} from './moc';

export const id = 'rsv-o-tre';
export const durationInFrames = Math.ceil(tl.total * FPS);

export const RsvVideo = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  return (
    <AbsoluteFill style={{background: '#1a0508'}}>
      <CacCanh t={t} />
      <Captions t={t} tl={tl} />
      <ManKetRuou t={t} tu={E(11) + 0.15} note="Bé thở nhanh, lõm ngực, bỏ bú: đi khám ngay" />
      <AmThanh />
    </AbsoluteFill>
  );
};
