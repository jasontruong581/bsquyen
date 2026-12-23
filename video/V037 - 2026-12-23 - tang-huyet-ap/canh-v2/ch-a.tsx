/* Khe A: Chương 0 (Mở đầu), 1 (Hai con số), 7 (Khi nào gặp bác sĩ + màn kết). Mỗi chương là một thế giới riêng (ch0-mo-dau.tsx, ch1-hai-con-so.tsx, ch7-gap-bac-si.tsx). */
import {Chuong0} from './ch0-mo-dau';
import {Chuong1} from './ch1-hai-con-so';
import {Chuong7} from './ch7-gap-bac-si';
import {chuongTaiKhung, type KheProps} from './day-du-chung';

export const PhanA = ({frame}: KheProps) => {
  const c = chuongTaiKhung(frame);
  if (c === 0) return <Chuong0 frame={frame} />;
  if (c === 1) return <Chuong1 frame={frame} />;
  if (c === 7) return <Chuong7 frame={frame} />;
  return null;
};