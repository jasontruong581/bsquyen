/* Entry Remotion riêng của V044: chạy được mà không cần timeline của V001–V018 (khác src/index.ts đăng ký mọi video).
   Dựng thử: trong video/ chạy
     npm run render:seek -- V044 --entry "V044 - 2026-12-24 - soi-than/canh-lai/entry.tsx"
   Khung tĩnh: npx remotion still "<entry>" soi-than out.png --frame=N --concurrency=1 --gl=angle */
import '../../src/common/mau-three'; // phải đứng đầu, như src/index.ts (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {durationInFrames, id, SoiThanVideo} from './video';

registerRoot(() => <Composition id={id} component={SoiThanVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
