/* Entry Remotion riêng của V075. Trong video/:
     npm run render:seek -- V075 --entry "V075 - 2027-01-01 - tieu-dem-tuyen-tien-liet/canh-lai/entry.tsx" */
import '../../src/common/mau-three'; // phải đứng đầu (docs/video-dai-render.md, "Màu lệch giữa hai bản")
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {durationInFrames, id, TieuDemVideo} from './video';

registerRoot(() => <Composition id={id} component={TieuDemVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
