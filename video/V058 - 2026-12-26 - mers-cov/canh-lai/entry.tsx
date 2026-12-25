/* Entry Remotion riêng của V058: chạy được mà không cần timeline của V001–V018 (khác src/index.ts đăng ký mọi video).
   Dựng thử: trong video/ chạy
     npm run render:seek -- V058 --entry "V058 - 2026-12-26 - mers-cov/canh-lai/entry.tsx" --comp mers-cov --name mers-cov-facebook-1080p
   Khung tĩnh: npx remotion still "<entry>" mers-cov out.png --frame=N --concurrency=1 --gl=angle */
import '../../src/common/mau-three'; // phải đứng đầu, như src/index.ts (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {durationInFrames, id, MersCovVideo} from './video';

registerRoot(() => <Composition id={id} component={MersCovVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
