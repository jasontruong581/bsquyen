// Phải đứng đầu: chốt trạng thái màu của three trước khi nạp module video nào (xem common/mau-three.ts)
import './common/mau-three';
import {registerRoot} from 'remotion';
import {Root} from './Root';

registerRoot(Root);
