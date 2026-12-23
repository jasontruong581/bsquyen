/* Khe B: Chương 2 (Máy bơm và đường ống) và Chương 4 (Vì sao huyết áp tăng). */
import {Chuong2} from './ch2-may-bom';
import {Chuong4} from './ch4-nguyen-nhan';
import {chuongTaiKhung, type KheProps} from './day-du-chung';

export const PhanB = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  if (c === 2) return <Chuong2 frame={frame} />;
  if (c === 4) return <Chuong4 frame={frame} />;
  return null;
};