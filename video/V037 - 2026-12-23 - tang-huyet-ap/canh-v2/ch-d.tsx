/* Khe D: Chương 5 (Đo huyết áp tại nhà). */
import {Chuong5} from './ch5-do-tai-nha';
import {chuongTaiKhung, type KheProps} from './day-du-chung';

export const PhanD = ({frame}: KheProps) => (chuongTaiKhung(frame) === 5 ? <Chuong5 frame={frame} /> : null);