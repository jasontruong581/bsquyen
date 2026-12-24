/* Entry Remotion riêng của V049: chạy được mà không cần timeline của V001–V018. Dựng thử: trong video/ chạy
     npm run render:seek -- V049 --entry "V049 - 2026-12-24 - viem-ruot-thua/canh-lai/entry.tsx"
   Khung tĩnh: npx remotion still "<entry>" loang-xuong out.png --frame=N --concurrency=1 --gl=angle */
import '../../src/common/mau-three'; // phải đứng đầu, như src/index.ts (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {ViemRuotThuaVideo, durationInFrames, id} from './video';

registerRoot(() => <Composition id={id} component={ViemRuotThuaVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);

