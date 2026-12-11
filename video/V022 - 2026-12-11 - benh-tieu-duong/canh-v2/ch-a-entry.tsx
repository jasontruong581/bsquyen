/* Entry DỰNG THỬ RIÊNG cho khe A (không âm thanh, không khe B/C/D, nên không vướng lúc các khe khác đang sửa dở): cùng khung ghép với day-du-tong.tsx
   (khe A + dấu thương hiệu + phụ đề một dòng) trên đủ 14.774 khung, để khung nào cũng trùng khung của video đầy đủ.
   Composition: V022-khe-a-fb (có phụ đề) · V022-khe-a-yt (không phụ đề). Khung tĩnh (dưới khoá render): node scripts/chup-khung.mjs "V022 - 2026-12-11 - benh-tieu-duong/canh-v2/ch-a-entry.tsx" V022-khe-a-fb <thư mục> 967,968 */
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {useFonts} from '../../src/common/fonts';
import {DauThuongHieu} from '../../src/dai';
import {PhuDeNhe} from '../../src/dai/the-gioi';
import {KHUNG, kichThuoc} from '../../src/khung-hinh.mjs';
import {FPS} from '../../src/timeline';
import {PhanA} from './ch-a';
import {heSoDauThuongHieu, heSoPhuDe} from './day-du-tong';
import {TONG_KHUNG, timelineDayDu} from './moc-day-du';

const KhungA = ({hienPhuDe}: {hienPhuDe: boolean}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  useFonts();
  const phuDe = hienPhuDe ? heSoPhuDe(t) : 0;
  return (
    <AbsoluteFill>
      <PhanA frame={frame} hienPhuDe={hienPhuDe} />
      <div style={{opacity: heSoDauThuongHieu(t)}}>
        <DauThuongHieu t={t} den={timelineDayDu.total - 2.45} />
      </div>
      {phuDe > 0 && (
        <div style={{opacity: phuDe}}>
          <PhuDeNhe t={t} tl={timelineDayDu} />
        </div>
      )}
    </AbsoluteFill>
  );
};

const Root = () => (
  <>
    <Composition id="V022-khe-a-fb" component={() => <KhungA hienPhuDe />} durationInFrames={TONG_KHUNG} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id="V022-khe-a-yt" component={() => <KhungA hienPhuDe={false} />} durationInFrames={TONG_KHUNG} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
  </>
);
registerRoot(Root);
