/* Entry Remotion riêng của V061: chạy được mà không cần timeline của V001–V018 (khác src/index.ts đăng ký mọi video).
   Dựng thử: trong video/ chạy
     npm run render:seek -- V061 --entry "V061 - 2026-12-26 - cum-hay-cam-lanh/canh-lai/entry.tsx" --comp cum-hay-cam-lanh --name cum-hay-cam-lanh-facebook-1080p
   Khung tĩnh: npx remotion still "<entry>" cum-hay-cam-lanh out.png --frame=N --concurrency=1 --gl=angle */
import '../../src/common/mau-three'; // phải đứng đầu, như src/index.ts (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {durationInFrames, id, CumVideo} from './video';

registerRoot(() => <Composition id={id} component={CumVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
