/* Entry Remotion để dựng thử phần "Phố tế bào" (giây 0 → 41,5): composition V022-v2-pho (1245 khung) và V022-v2-pho-ket-s5 (ảnh tĩnh cảnh phố ở 38,8 s, để ghép vào tờ giấy).
   Dựng: npx remotion render "V022 - 2026-12-11 - benh-tieu-duong/canh-v2/entry-phan-pho.tsx" V022-v2-pho out.mp4 --concurrency=1 --gl=angle
   Khung tĩnh: npx remotion still <entry> V022-v2-pho out.png --frame=N --gl=angle   (prop hienPhuDe=false để ẩn phụ đề dòng dưới: --props='{"hienPhuDe":false}') */
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {Mix} from '../../src/common/mix';
import {KHUNG, kichThuoc} from '../../src/khung-hinh.mjs';
import {FPS} from '../../src/timeline';
import {timeline} from '../canh/moc';
import {AnhKetS5, KHUNG_PHO, PhanPho, SFX_PHO} from './phan-pho';

const XemThu = ({hienPhuDe = true}: {hienPhuDe?: boolean}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <PhanPho frame={frame} hienPhuDe={hienPhuDe} />
      <Mix tl={timeline} sfx={SFX_PHO} music="hazy-after-hours" />
    </AbsoluteFill>
  );
};

const Root = () => (
  <>
    <Composition id="V022-v2-pho" component={XemThu} durationInFrames={KHUNG_PHO} fps={FPS} defaultProps={{hienPhuDe: true}} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id="V022-v2-pho-ket-s5" component={AnhKetS5} durationInFrames={1} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
  </>
);
registerRoot(Root);
