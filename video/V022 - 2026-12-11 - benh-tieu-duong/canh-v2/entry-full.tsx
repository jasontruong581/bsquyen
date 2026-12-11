/* Entry Remotion của BẢN ĐẦY ĐỦ V022 (492,4 giây, 14.774 khung): hai composition cùng một cảnh, khác nhau ở phụ đề đốt.
   V022-full-fb: có phụ đề đốt (Facebook) · V022-full-yt: không phụ đề đốt (YouTube, dùng tệp .srt). 1920x1080, 30 fps.
   Khung tĩnh (trong video/, dưới khoá render): npx remotion still "V022 - 2026-12-11 - benh-tieu-duong/canh-v2/entry-full.tsx" V022-full-fb out.png --frame=N --gl=angle
   Dựng đoạn: npx remotion render "V022 - 2026-12-11 - benh-tieu-duong/canh-v2/entry-full.tsx" V022-full-fb out.mp4 --frames=A-B --concurrency=1 --gl=angle --color-space=bt709
   (đoạn một chương: khung đầu và khung hết ở bảng mốc quy-uoc-builder-day-du.md hoặc khungBatDauChuong/khungCanh trong day-du-chung.tsx). */
import {Composition, registerRoot} from 'remotion';
import {KHUNG, kichThuoc} from '../../src/khung-hinh.mjs';
import {FPS} from '../../src/timeline';
import {BanDayDu, idFullFb, idFullYt, KHUNG_FULL} from './day-du-tong';

const Fb = () => <BanDayDu hienPhuDe />;
const Yt = () => <BanDayDu hienPhuDe={false} />;

const Root = () => (
  <>
    <Composition id={idFullFb} component={Fb} durationInFrames={KHUNG_FULL} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idFullYt} component={Yt} durationInFrames={KHUNG_FULL} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
  </>
);
registerRoot(Root);
