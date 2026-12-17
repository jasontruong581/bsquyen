/* KHE D của khung ghép toàn video V024: các chương [5, 6]. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanD = ({frame}: KheProps) => <KheGiuCho frame={frame} chuong={[5, 6]} />;
