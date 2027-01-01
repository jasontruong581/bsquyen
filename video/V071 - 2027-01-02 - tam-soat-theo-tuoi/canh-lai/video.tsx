/* V071 "Tầm soát ung thư theo tuổi: 30, 40, 50, 60" — khuôn V056 (ảnh AI + đồ hoạ 2D + cơ quan 3D), ngang 1920x1080, 30 fps.
   `V071-full-fb` có phụ đề đốt (Facebook), `V071-full-yt` không (YouTube dùng .srt). Mốc: moc.ts. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {DauThuongHieu} from '../../src/common/khuon-lai';
import {Captions} from '../../src/common/overlays';
import {FPS} from '../../src/timeline';
import {AmThanh} from './am-thanh';
import {CacCanh, tKet} from './canh';
import {tl} from './moc';

export const idFb = 'V071-full-fb';
export const idYt = 'V071-full-yt';
export const durationInFrames = Math.ceil(tl.total * FPS);

export const BanDayDu = ({hienPhuDe}: {hienPhuDe: boolean}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const ket = tKet();
  return (
    <AbsoluteFill style={{background: '#140a10'}}>
      <CacCanh t={t} />
      <DauThuongHieu t={t} den={ket} />
      {hienPhuDe && t < ket && <Captions t={t} tl={tl} wide />}
      <AmThanh />
    </AbsoluteFill>
  );
};
