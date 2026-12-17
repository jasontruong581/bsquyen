/* KHE C của khung ghép toàn video V024: các chương [3, 7]. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanC = ({frame}: KheProps) => <KheGiuCho frame={frame} chuong={[3, 7]} />;
