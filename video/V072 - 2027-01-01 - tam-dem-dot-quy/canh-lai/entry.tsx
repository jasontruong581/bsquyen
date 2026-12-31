/* Entry Remotion riêng của V072. Trong video/:
     npm run render:seek -- V072 --entry "V072 - 2027-01-01 - tam-dem-dot-quy/canh-lai/entry.tsx" */
import '../../src/common/mau-three'; // phải đứng đầu (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {durationInFrames, id, TamDemVideo} from './video';

registerRoot(() => <Composition id={id} component={TamDemVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
