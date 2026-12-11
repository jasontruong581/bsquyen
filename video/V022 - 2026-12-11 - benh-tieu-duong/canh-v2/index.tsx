/* V022 "Bệnh tiểu đường", hướng hình v2: CẢNH MẪU s3 (chìa khoá insulin) trong "Phố tế bào", có đoạn kề trước (cuối s2) và sau (đầu s4).
   Lời đọc và timeline giữ nguyên bản v1 (public/benh-tieu-duong). Bản v1 ở ../canh/ giữ nguyên để so sánh. Composition id: V022-v2 (đăng ký qua entry-render-thu.tsx, không qua src/Root.tsx). */
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Mix, type Sfx} from '../../src/common/mix';
import {useFonts} from '../../src/common/fonts';
import {DauThuongHieu} from '../../src/dai';
import {DoDocSang, PhuDeNhe} from '../../src/dai/the-gioi';
import {FPS} from '../../src/timeline';
import {S, T, timeline} from '../canh/moc';
import {may} from './may-quay';
import {NhanS3, PhoTeBao} from './pho-te-bao';

export const idV2 = 'V022-v2';
export const durationInFramesV2 = Math.ceil(timeline.total * FPS);

/** SFX thưa: whoosh rất nhẹ khi lia lên xưởng, "tách" lúc ổ khoá mở; nhạc nền như bản v1 */
const sfx: Sfx[] = [
  {t: S(3) + 0.45, src: 'swoosh-core-01', v: 0.2},
  {t: T.open - 0.05, src: 'tick-core-01'},
];

export const BenhTieuDuongV2Mau = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const cam = may(t);
  return (
    <AbsoluteFill style={{background: '#fbf1e1'}}>
      <PhoTeBao t={t} cam={cam} />
      <DoDocSang t={t} />
      <NhanS3 t={t} cam={cam} />
      <DauThuongHieu t={t} />
      <PhuDeNhe t={t} tl={timeline} />
      <Mix tl={timeline} sfx={sfx} music="hazy-after-hours" />
    </AbsoluteFill>
  );
};
