// Entry riêng cho V042 (bundle thử khi Root.tsx không dựng được trên máy thiếu timeline của các video cũ): chỉ có composition của video này.
// Phải đứng đầu: chốt trạng thái màu của three trước khi nạp module nào (xem src/common/mau-three.ts)
import '../../src/common/mau-three';
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../../src/timeline';
import {MangXoVuaVideo, durationInFrames, id} from './index';

registerRoot(() => <Composition id={id} component={MangXoVuaVideo} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />);
