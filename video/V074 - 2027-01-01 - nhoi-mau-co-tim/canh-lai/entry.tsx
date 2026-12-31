/* Entry Remotion riêng của V074. Trong video/:
     npm run render:seek -- V074 --entry "V074 - 2027-01-01 - nhoi-mau-co-tim/canh-lai/entry.tsx" */
import '../../src/common/mau-three'; // phải đứng đầu (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {durationInFrames, id, NhoiMauVideo} from './video';

registerRoot(() => <Composition id={id} component={NhoiMauVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
