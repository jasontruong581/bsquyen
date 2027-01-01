/* V068 "Rối loạn mỡ máu" — khuôn lai bản 2 (ảnh AI tả thực 2.5D + đồ hoạ 2D), video dài ngang 1920x1080, 30 fps. Nhịp nhanh: hình đổi theo từng ý của lời (≈ 110 khung).
   Hai composition cùng một dãy khung: `V068-full-fb` có phụ đề đốt (Facebook), `V068-full-yt` không phụ đề đốt (YouTube dùng tệp .srt). Mốc: moc.ts.
   Từ màn kết (câu "Follow ..."), phụ đề đốt tắt để không đè lên màn kết. */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {DauThuongHieu} from '../../src/common/khuon-lai';
import {ManKetRuou} from '../../src/common/khuon-lai-dong';
import {Captions} from '../../src/common/overlays';
import {FPS} from '../../src/timeline';
import {AmThanh} from './am-thanh';
import {K01} from './canh-0-1';
import {K24} from './canh-2-4';
import {K57, tKet} from './canh-5-7';
import {Chuoi, Chuong, xepKhung} from './chung';
import {TheRuouBia} from './thanh-phan';
import {CE, tl, W} from './moc';

export const idFb = 'V068-full-fb';
export const idYt = 'V068-full-yt';
export const durationInFrames = Math.ceil(tl.total * FPS);

const KHUNG = xepKhung([...K01, ...K24, ...K57]);

export const BanDayDu = ({hienPhuDe}: {hienPhuDe: boolean}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const ket = tKet();
  return (
    <AbsoluteFill style={{background: '#1a0508'}}>
      <Chuoi t={t} ds={KHUNG} />
      {['c0-1', 'c1-1', 'c2-1', 'c3-1', 'c4-1', 'c5-1', 'c6-1', 'c7-1'].map((id, so) => (
        <Chuong key={id} t={t} id={id} so={so} />
      ))}
      <TheRuouBia t={t} tu={W('c5-6', 'hạn')} den={CE('c5-6')} />
      <ManKetRuou t={t} tu={ket} />
      <DauThuongHieu t={t} den={ket} />
      {hienPhuDe && t < ket && <Captions t={t} tl={tl} wide />}
      <AmThanh />
    </AbsoluteFill>
  );
};