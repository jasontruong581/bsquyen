/* Entry Remotion riêng của V076. Trong video/:
     npm run render:seek -- V076 --entry "V076 - 2027-01-01 - nhan-tuyen-giap/canh-lai/entry.tsx" */
import '../../src/common/mau-three'; // phải đứng đầu (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {durationInFrames, id, NhanGiapVideo} from './video';

registerRoot(() => <Composition id={id} component={NhanGiapVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
