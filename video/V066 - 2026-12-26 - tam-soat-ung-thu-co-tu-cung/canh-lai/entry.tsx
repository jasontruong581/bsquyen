/* Entry Remotion riêng của V066: chạy được mà không cần timeline của các video khác (khác src/index.ts đăng ký mọi video).
   Dựng thử: trong video/ chạy
     npm run render:seek -- V066 --entry "V066 - 2026-12-26 - tam-soat-ung-thu-co-tu-cung/canh-lai/entry.tsx" --comp tam-soat-ung-thu-co-tu-cung --name tam-soat-ung-thu-co-tu-cung-facebook-1080p
   Khung tĩnh: npx remotion still "<entry>" tam-soat-ung-thu-co-tu-cung out.png --frame=N --concurrency=1 --gl=angle */
import '../../src/common/mau-three'; // phải đứng đầu, như src/index.ts (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {durationInFrames, id, TamSoatCoTuCungVideo} from './video';

registerRoot(() => <Composition id={id} component={TamSoatCoTuCungVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
