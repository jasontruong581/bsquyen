/* Khe C: Chương 3 (Cơ thể phải trả giá) và Chương 6 (Sống cùng huyết áp). */
import {Chuong3} from './ch3-co-the-tra-gia';
import {Chuong6} from './ch6-song-cung';
import {chuongTaiKhung, type KheProps} from './day-du-chung';

export const PhanC = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  if (c === 3) return <Chuong3 frame={frame} />;
  if (c === 6) return <Chuong6 frame={frame} />;
  return null;
};