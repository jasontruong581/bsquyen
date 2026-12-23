/* KHE A của V038: chỗ giữ cho Chương 0, 1, 7, builder thay bằng cảnh thật. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanA = ({frame}: KheProps) => <KheGiuCho frame={frame} chuong={[0, 1, 7]} />;
