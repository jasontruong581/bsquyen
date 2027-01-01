/* Phần dùng chung của các cảnh V045: ruy băng tên chương. */
import {RuyBangChuong} from '../../src/common/khuon-lai';
import {S} from './moc';

/** Tên chương cho ruy băng (chương 0 "Mở đầu" cũng có) */
export const TEN_CHUONG = ['Mở đầu', 'COPD là gì, chuyện gì trong phổi', 'Vì sao có COPD', 'Những dấu hiệu nên để ý', 'Chẩn đoán bằng cách nào', 'Điều trị và sống chung với COPD', 'Khi nào đi khám, khi nào cấp cứu', 'Lời kết'];
export const Chuong = ({t, id, so}: {t: number; id: string; so: number}) => <RuyBangChuong t={t} tu={S(id) + 0.2} text={so === 0 ? TEN_CHUONG[0] : `Chương ${so} · ${TEN_CHUONG[so]}`} />;
