/* Entry Remotion riêng của V057: chạy được mà không cần timeline của V001–V018 (khác src/index.ts đăng ký mọi video).
   Dựng thử: trong video/ chạy
     npm run render:seek -- V057 --entry "V057 - 2026-12-26 - ngo-doc-thuc-pham/canh-lai/entry.tsx" --comp ngo-doc-thuc-pham --name ngo-doc-thuc-pham-facebook-1080p
   Khung tĩnh: npx remotion still "<entry>" ngo-doc-thuc-pham out.png --frame=N --concurrency=1 --gl=angle */
import '../../src/common/mau-three'; // phải đứng đầu, như src/index.ts (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {durationInFrames, id, NgoDocVideo} from './video';

registerRoot(() => <Composition id={id} component={NgoDocVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
