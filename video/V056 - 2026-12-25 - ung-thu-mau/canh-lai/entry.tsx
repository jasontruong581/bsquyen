/* Entry Remotion riêng của V056 (chạy được mà không cần timeline của V001–V018).
   Dựng bản Facebook 1080p: trong video/
     npm run render:seek -- V056 --entry "V056 - 2026-12-25 - ung-thu-mau/canh-lai/entry.tsx" --comp V056-full-fb --name v056-day-du-facebook-1080p
   Bản YouTube (không phụ đề đốt): --comp V056-full-yt --name v056-day-du-youtube-1440p --scale 1.3333333333333333 --qp 20
   Khung tĩnh: npx remotion still "<entry>" V056-full-fb out.png --frame=N --concurrency=1 --gl=angle */
import '../../src/common/mau-three'; // phải đứng đầu, như src/index.ts (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {BanDayDu, durationInFrames, idFb, idYt} from './video';

const Fb = () => <BanDayDu hienPhuDe />;
const Yt = () => <BanDayDu hienPhuDe={false} />;

registerRoot(() => (
  <>
    <Composition id={idFb} component={Fb} durationInFrames={durationInFrames} fps={FPS} width={1920} height={1080} />
    <Composition id={idYt} component={Yt} durationInFrames={durationInFrames} fps={FPS} width={1920} height={1080} />
  </>
));
