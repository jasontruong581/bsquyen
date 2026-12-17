/* KHE B của khung ghép toàn video V024: các chương [2, 4]. Vẽ theo khung tuyệt đối `frame`, trả null ngoài chương của mình. */
import {KheGiuCho, type KheProps} from './day-du-chung';

export const PhanB = ({frame}: KheProps) => <KheGiuCho frame={frame} chuong={[2, 4]} />;
