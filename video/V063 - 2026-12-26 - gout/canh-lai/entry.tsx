/* Entry Remotion riêng của V063: chạy được mà không cần timeline của các video khác (khác src/index.ts đăng ký mọi video).
   Dựng thử: trong video/ chạy
     npm run render:seek -- V063 --entry "V063 - 2026-12-26 - gout/canh-lai/entry.tsx" --comp gout --name gout-facebook-1080p
   Khung tĩnh: npx remotion still "<entry>" gout out.png --frame=N --concurrency=1 --gl=angle */
import '../../src/common/mau-three'; // phải đứng đầu, như src/index.ts (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {durationInFrames, id, GoutVideo} from './video';

registerRoot(() => <Composition id={id} component={GoutVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
