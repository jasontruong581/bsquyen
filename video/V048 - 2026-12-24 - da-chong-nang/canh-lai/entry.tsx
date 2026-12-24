/* Entry Remotion riêng của V048: chạy được mà không cần timeline của V001–V018. Dựng thử: trong video/ chạy
     npm run render:seek -- V048 --entry "V048 - 2026-12-24 - da-chong-nang/canh-lai/entry.tsx"
   Khung tĩnh: npx remotion still "<entry>" da-chong-nang out.png --frame=N --concurrency=1 --gl=angle */
import '../../src/common/mau-three'; // phải đứng đầu, như src/index.ts (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {DaChongNangVideo, durationInFrames, id} from './video';

registerRoot(() => <Composition id={id} component={DaChongNangVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
