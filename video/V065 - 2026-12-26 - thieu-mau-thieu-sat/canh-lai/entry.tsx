/* Entry Remotion riêng của V065: chạy được mà không cần timeline của các video khác (khác src/index.ts đăng ký mọi video).
   Dựng thử: trong video/ chạy
     npm run render:seek -- V065 --entry "V065 - 2026-12-26 - thieu-mau-thieu-sat/canh-lai/entry.tsx" --comp thieu-mau-thieu-sat --name thieu-mau-thieu-sat-facebook-1080p
   Khung tĩnh: npx remotion still "<entry>" thieu-mau-thieu-sat out.png --frame=N --concurrency=1 --gl=angle */
import '../../src/common/mau-three'; // phải đứng đầu, như src/index.ts (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {durationInFrames, id, ThieuMauVideo} from './video';

registerRoot(() => <Composition id={id} component={ThieuMauVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
