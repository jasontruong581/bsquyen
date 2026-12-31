/* V050 "Bệnh thận mạn: bộ lọc lặng lẽ" — khuôn v3 (ảnh AI tả thực, nhịp cảnh ngắn, không parallax, không xoay), video dài ngang 1920x1080, 30 fps.
   Hai composition cùng một cảnh: `V050-full-fb` có phụ đề đốt (Facebook), `V050-full-yt` không phụ đề đốt (YouTube dùng tệp .srt). Mốc: moc.ts.
   Từ màn kết, phụ đề đốt tắt để không đè lên màn kết. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {DauThuongHieu} from '../../src/common/khuon-lai';
import {Captions} from '../../src/common/overlays';
import {FPS} from '../../src/timeline';
import {AmThanh} from './am-thanh';
import {Canh0, Canh1} from './canh-0-1';
import {Canh2, Canh3} from './canh-2-3';
import {Canh4} from './canh-4';
import {Canh5, Canh6, Canh7, tKet} from './canh-5-7';
import {tl} from './moc';

export const idFb = 'V050-full-fb';
export const idYt = 'V050-full-yt';
export const durationInFrames = Math.ceil(tl.total * FPS);

export const BanDayDu = ({hienPhuDe}: {hienPhuDe: boolean}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const ket = tKet();
  return (
    <AbsoluteFill style={{background: '#1a0508'}}>
      <Canh0 t={t} />
      <Canh1 t={t} />
      <Canh2 t={t} />
      <Canh3 t={t} />
      <Canh4 t={t} />
      <Canh5 t={t} />
      <Canh6 t={t} />
      <Canh7 t={t} />
      <DauThuongHieu t={t} den={ket} />
      {hienPhuDe && t < ket && <Captions t={t} tl={tl} wide />}
      <AmThanh />
    </AbsoluteFill>
  );
};
