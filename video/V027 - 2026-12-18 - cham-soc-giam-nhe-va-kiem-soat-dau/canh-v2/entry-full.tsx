/* Entry Remotion riêng của BẢN ĐẦY ĐỦ V027: hai composition cùng một cảnh, khác nhau ở phụ đề đốt.
   V027-full-fb: có phụ đề đốt (Facebook) · V027-full-yt: không phụ đề đốt (YouTube, dùng tệp .srt) · 1920x1080, 30 fps.
   Hai composition cũng được đăng ký trong src/Root.tsx; entry này chạy được riêng, không cần timeline của các video khác.
   Khung tĩnh (trong video/): npx remotion still "V027 - 2026-12-18 - cham-soc-giam-nhe-va-kiem-soat-dau/canh-v2/entry-full.tsx" V027-full-fb out.png --frame=N --concurrency=1 --gl=angle
   Trên máy không có giọng thật: npm run voice:uoc -- V027 trước (timeline ước lượng, chỉ để xem thử). */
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
