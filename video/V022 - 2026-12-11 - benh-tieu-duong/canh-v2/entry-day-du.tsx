/* Entry Remotion của BẢN THỬ ĐẦY ĐỦ V022 v2 (76,5 giây): hai composition cùng một cảnh, khác nhau ở phụ đề đốt.
   V022-v2-fb: có phụ đề đốt (Facebook) · V022-v2-yt: không phụ đề đốt (YouTube, dùng tệp .srt). 1920x1080, 30 fps, 2295 khung.
   Dựng (trong video/, dưới khoá render): npx remotion render "V022 - 2026-12-11 - benh-tieu-duong/canh-v2/entry-day-du.tsx" V022-v2-fb out.mp4 --concurrency=1 --gl=angle --color-space=bt709
   Prop anChu=true (chỉ để đo diện tích chữ): ẩn mọi chữ, so với khung có chữ.
   Khung tĩnh: npx remotion still <entry> V022-v2-fb out.png --frame=N --gl=angle */
import {Composition, registerRoot} from 'remotion';
import {KHUNG, kichThuoc} from '../../src/khung-hinh.mjs';
import {FPS} from '../../src/timeline';
import {BanThuDayDu, idDayDuFb, idDayDuYt, KHUNG_DAY_DU} from './ban-thu-day-du';

const FbCanh = ({anChu}: {anChu?: boolean}) => <BanThuDayDu hienPhuDe anChu={anChu} />;
const YtCanh = ({anChu}: {anChu?: boolean}) => <BanThuDayDu hienPhuDe={false} anChu={anChu} />;

const Root = () => (
  <>
    <Composition id={idDayDuFb} component={FbCanh} durationInFrames={KHUNG_DAY_DU} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
    <Composition id={idDayDuYt} component={YtCanh} durationInFrames={KHUNG_DAY_DU} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />
  </>
);
registerRoot(Root);
