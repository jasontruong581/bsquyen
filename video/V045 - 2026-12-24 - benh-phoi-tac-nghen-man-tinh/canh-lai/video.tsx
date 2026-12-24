/* V045 "Bệnh phổi tắc nghẽn mạn tính (COPD)" — khuôn lai (ảnh AI tả thực + đồ hoạ 2D), video dài ngang 1920x1080, 30 fps.
   Hai composition cùng một cảnh: `V045-full-fb` có phụ đề đốt (Facebook), `V045-full-yt` không phụ đề đốt (YouTube dùng tệp .srt). Mốc: moc.ts. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {DauThuongHieu} from '../../src/common/khuon-lai';
import {Captions} from '../../src/common/overlays';
import {FPS} from '../../src/timeline';
import {AmThanh} from './am-thanh';
import {Canh01, Canh1} from './canh-0-1';
import {Canh2, Canh3} from './canh-2-3';
import {Canh4, Canh5, Canh6, Canh7} from './canh-4-7';
import {S, tl} from './moc';

export const idFb = 'V045-full-fb';
export const idYt = 'V045-full-yt';
export const durationInFrames = Math.ceil(tl.total * FPS);

export const BanDayDu = ({hienPhuDe}: {hienPhuDe: boolean}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const ket = S('c7-6') - 0.2; // từ màn kết: ẩn dấu thương hiệu
  return (
    <AbsoluteFill style={{background: '#1a0508'}}>
      <Canh01 t={t} />
      <Canh1 t={t} />
      <Canh2 t={t} />
      <Canh3 t={t} />
      <Canh4 t={t} />
      <Canh5 t={t} />
      <Canh6 t={t} />
      <Canh7 t={t} />
      <DauThuongHieu t={t} den={ket} />
      {hienPhuDe && <Captions t={t} tl={tl} wide />}
      <AmThanh />
    </AbsoluteFill>
  );
};
