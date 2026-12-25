/* Phần dùng chung của các cảnh V045: <Phan> = một cảnh ảnh AI (CanhAnh theo mốc cắt của cảnh) kèm lớp phủ 2D, <Doan> = một đoạn nhiều cảnh liền
   (ảnh nền + thẻ 2D chạy xuyên qua), và các chữ ký ruy băng chương. Toạ độ nhãn theo ảnh gốc 1536x1024 (coords="anh", aspect 3/2). */
import type {ReactNode} from 'react';
import {CanhAnh, type CanhAnhProps} from '../../src/common/canh-anh';
import {Cat, RuyBangChuong} from '../../src/common/khuon-lai';
import {anh, C, CE, S} from './moc';

export type PhanProps = Partial<Omit<CanhAnhProps, 'src' | 't'>> & {t: number; id: string; src: string; /** đến hết cảnh `denId` (mặc định cùng cảnh `id`) */ denId?: string; children?: ReactNode};

/** Một cảnh ảnh AI: dựng trong [C(id), CE(denId ?? id)), máy chạy suốt khoảng đó, `children` là lớp phủ 2D vẽ trên ảnh
    (nằm trong CanhAnh nên tự mờ hết trước khi cảnh cắt, không dính sang cảnh sau) */
export const Phan = ({t, id, src, denId, children, ...p}: PhanProps) => {
  const den = CE(denId ?? id);
  return (
    <Cat t={t} tu={C(id)} den={den}>
      <CanhAnh t={t} src={anh(src)} coords="anh" aspect={3 / 2} start={C(id)} end={den} {...p}>
        {children}
      </CanhAnh>
    </Cat>
  );
};

/** Tên chương cho ruy băng (chương 0 "Mở đầu" cũng có) */
export const TEN_CHUONG = ['Mở đầu', 'COPD là gì, chuyện gì trong phổi', 'Vì sao có COPD', 'Những dấu hiệu nên để ý', 'Chẩn đoán bằng cách nào', 'Điều trị và sống chung với COPD', 'Khi nào đi khám, khi nào cấp cứu', 'Lời kết'];
export const Chuong = ({t, id, so}: {t: number; id: string; so: number}) => <RuyBangChuong t={t} tu={S(id) + 0.2} text={so === 0 ? TEN_CHUONG[0] : `Chương ${so} · ${TEN_CHUONG[so]}`} />;
