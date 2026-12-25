/* Entry Remotion riêng của V060: chạy được mà không cần timeline của V001–V018 (khác src/index.ts đăng ký mọi video).
   Dựng thử: trong video/ chạy
     npm run render:seek -- V060 --entry "V060 - 2026-12-26 - rsv-o-tre/canh-lai/entry.tsx" --comp rsv-o-tre --name rsv-o-tre-facebook-1080p
   Khung tĩnh: npx remotion still "<entry>" rsv-o-tre out.png --frame=N --concurrency=1 --gl=angle */
import '../../src/common/mau-three'; // phải đứng đầu, như src/index.ts (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {durationInFrames, id, RsvVideo} from './video';

registerRoot(() => <Composition id={id} component={RsvVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
