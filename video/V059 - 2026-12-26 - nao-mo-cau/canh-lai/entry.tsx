/* Entry Remotion riêng của V059: chạy được mà không cần timeline của V001–V018 (khác src/index.ts đăng ký mọi video).
   Dựng thử: trong video/ chạy
     npm run render:seek -- V059 --entry "V059 - 2026-12-26 - nao-mo-cau/canh-lai/entry.tsx" --comp nao-mo-cau --name nao-mo-cau-facebook-1080p
   Khung tĩnh: npx remotion still "<entry>" nao-mo-cau out.png --frame=N --concurrency=1 --gl=angle */
import '../../src/common/mau-three'; // phải đứng đầu, như src/index.ts (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {durationInFrames, id, NaoMoCauVideo} from './video';

registerRoot(() => <Composition id={id} component={NaoMoCauVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
