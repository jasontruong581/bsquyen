// Entry riêng cho cảnh thử giải phẫu: chỉ có hai composition này, không cần public/<slug>/timeline.json của các video khác.
// Phải đứng đầu: chốt trạng thái màu của three trước khi nạp module nào (xem common/mau-three.ts)
import '../common/mau-three';
import {Composition, registerRoot} from 'remotion';
import {FPS} from '../timeline';
import {GiaiPhauThu, GiaiPhauThuKinh, durationInFrames} from './index';

registerRoot(() => (
  <>
    <Composition id="GiaiPhauThu" component={GiaiPhauThu} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />
    <Composition id="GiaiPhauThuKinh" component={GiaiPhauThuKinh} durationInFrames={durationInFrames} fps={FPS} width={1080} height={1920} />
  </>
));
