/* KHE C của V038: chỗ giữ cho Chương 3, 4, builder thay bằng cảnh thật. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanC = ({frame}: KheProps) => <KheGiuCho frame={frame} chuong={[3, 4]} />;
