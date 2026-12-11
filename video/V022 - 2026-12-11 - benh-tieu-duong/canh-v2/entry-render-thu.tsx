/* Entry Remotion riêng để dựng thử cảnh mẫu v2 (không đụng src/Root.tsx và các Reels khác; Root hiện cần timeline của mọi video, worktree này không có đủ).
   Dựng: npx remotion render "V022 - 2026-12-11 - benh-tieu-duong/canh-v2/entry-render-thu.tsx" V022-v2 out.mp4 --frames=357-732 --concurrency=1 --gl=angle (chạy trong video/) */
import {Composition, registerRoot} from 'remotion';
import {KHUNG, kichThuoc} from '../../src/khung-hinh.mjs';
import {FPS} from '../../src/timeline';
import {BenhTieuDuongV2Mau, durationInFramesV2, idV2} from './index';

const Root = () => <Composition id={idV2} component={BenhTieuDuongV2Mau} durationInFrames={durationInFramesV2} fps={FPS} {...kichThuoc({...KHUNG.ngang})} />;
registerRoot(Root);
