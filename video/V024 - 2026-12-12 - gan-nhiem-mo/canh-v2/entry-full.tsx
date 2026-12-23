/* Entry Remotion riêng của BẢN ĐẦY ĐỦ V024 (471,8 giây, 14.154 khung): các composition cùng một cảnh, khác nhau ở phụ đề đốt.
   V024-full-fb: có phụ đề đốt (Facebook) · V024-full-yt: không phụ đề đốt (YouTube, dùng tệp .srt) · 1920x1080, 30 fps.
   V024-mau-vat: tờ mẫu bộ vật (gan 2D vat-gan-2d.tsx, gan 3D thật bốn mức gan-3d.tsx, cận cảnh mô mo-gan-3d.tsx), mỗi giây một tờ.
   Video có cảnh 3D: dòng import mau-three phải đứng ĐẦU (chốt trạng thái màu của three trước khi nạp module nào); dựng với --gl=angle.
   Hai composition full cũng được đăng ký trong src/Root.tsx (dùng khi render qua src/index.ts); entry này chạy được riêng, không cần timeline của các video khác.
   Khung tĩnh (trong video/): npx remotion still "V024 - 2026-12-12 - gan-nhiem-mo/canh-v2/entry-full.tsx" V024-full-fb out.png --frame=N --concurrency=1 --gl=angle
   Dựng cả video: node scripts/render-seek.mjs V024 --entry "<entry này>" --comp V024-full-fb --name v024-day-du-facebook-1080p (xem docs/video-dai-render.md). */
import '../../src/common/mau-three';
import {Composition, registerRoot} from 'remotion';
import {KHUNG, kichThuoc} from '../../src/khung-hinh.mjs';
import {FPS} from '../../src/timeline';
import {BanDayDu, idFullFb, idFullYt, KHUNG_FULL} from './day-du-tong';
import {idMauVat, MauVat} from './mau-vat-mo';

const Fb = () => <BanDayDu hienPhuDe />;
const Yt = () => <BanDayDu hienPhuDe={false} />;

const Root = () => (
  <>
    <Composition id={idFullFb} component={Fb} durationInFrames={KHUNG_FULL} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idFullYt} component={Yt} durationInFrames={KHUNG_FULL} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idMauVat} component={MauVat} durationInFrames={90} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
  </>
);
registerRoot(Root);
