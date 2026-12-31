/* Entry Remotion riêng của V073. Trong video/:
     npm run render:seek -- V073 --entry "V073 - 2027-01-01 - rung-nhi/canh-lai/entry.tsx" */
import '../../src/common/mau-three'; // phải đứng đầu (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {durationInFrames, id, RungNhiVideo} from './video';

registerRoot(() => <Composition id={id} component={RungNhiVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
