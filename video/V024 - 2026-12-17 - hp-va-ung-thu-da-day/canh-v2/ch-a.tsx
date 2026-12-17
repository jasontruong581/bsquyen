/* KHE A của khung ghép toàn video V024: các chương [0, 1, 8]. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanA = ({frame}: KheProps) => <KheGiuCho frame={frame} chuong={[0, 1, 8]} />;
