/* Entry Remotion riêng để xem thử PHẦN BÀN GIẤY (giây 41,5 → 76,5 của V022 v2); không phát âm thanh (nhạc, giọng, SFX do bản ghép toàn video lo).
   Composition id: V022-v2-ban-giay, 1920x1080, 30 fps, độ dài cả video (vẽ theo giây tuyệt đối). Dựng đoạn: --frames=1245-2295 (hoặc 1245-1400 để thử).
   npx remotion still "V022 - 2026-12-11 - benh-tieu-duong/canh-v2/entry-ban-giay.tsx" V022-v2-ban-giay out.png --frame=1500 --gl=angle (chạy trong video/) */
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {DauThuongHieu} from '../../src/dai';
import {KHUNG, kichThuoc} from '../../src/khung-hinh.mjs';
import {FPS} from '../../src/timeline';
import {timeline} from '../canh/moc';
import {PhanBanGiay} from './ban-giay-phan';

export const idBanGiay = 'V022-v2-ban-giay';

const XemThu = ({hienPhuDe = true}: {hienPhuDe?: boolean}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  return (
    <AbsoluteFill>
      <PhanBanGiay frame={frame} batDau={1245} hienPhuDe={hienPhuDe} />
      <DauThuongHieu t={t} den={timeline.total - 2.45} />
    </AbsoluteFill>
  );
};

const Root = () => <Composition id={idBanGiay} component={XemThu} defaultProps={{hienPhuDe: true}} durationInFrames={Math.ceil(timeline.total * FPS)} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />;
registerRoot(Root);
