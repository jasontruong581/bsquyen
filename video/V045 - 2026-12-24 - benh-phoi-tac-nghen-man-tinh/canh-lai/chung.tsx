/* Phần dùng chung của các cảnh V045: <Phan> = một cảnh ảnh AI (CanhAnh theo mốc cắt của cảnh) kèm lớp phủ 2D, <Doan> = một đoạn nhiều cảnh liền
   (ảnh nền + thẻ 2D chạy xuyên qua), và các chữ ký ruy băng chương. Toạ độ nhãn theo ảnh gốc 1536x1024 (coords="anh", aspect 3/2). */
import type {ReactNode} from 'react';
import {CanhAnh, type CanhAnhProps} from '../../src/common/canh-anh';
import {Cat, RuyBangChuong} from '../../src/common/khuon-lai';
import {anh, C, CE, S} from './moc';

export type PhanProps = Partial<Omit<CanhAnhProps, 'src' | 't'>> & {t: number; id: string; src: string; /** đến hết cảnh `denId` (mặc định cùng cảnh `id`) */ denId?: string; children?: ReactNode};

/** Kéo dãn đường chạy của máy quay quanh điểm giữa (hệ số `k`) cho cảnh có chuyển động chậm: khung giữa cảnh giữ nguyên, hai đầu rộng ra */
const nangMay = (from: PhanProps['from'], to: PhanProps['to'], k: number) => {
  if (!from || !to) return {from, to};
  const keo = (a: number, b: number, lo: number, hi: number) => {
    const m = (a + b) / 2;
    const c = (v: number) => Math.min(hi, Math.max(lo, v));
    return [c(m + (a - m) * k), c(m + (b - m) * k)] as const;
  };
  const [s0, s1] = keo(from.scale ?? 1, to.scale ?? 1, 1, 2);
  if (!from.at || !to.at) return {from: {...from, scale: s0}, to: {...to, scale: s1}};
  const [x0, x1] = keo(from.at.x, to.at.x, 0.1, 0.9);
  const [y0, y1] = keo(from.at.y, to.at.y, 0.1, 0.9);
  return {from: {...from, scale: s0, at: {x: x0, y: y0}}, to: {...to, scale: s1, at: {x: x1, y: y1}}};
};
/** Một cảnh ảnh AI: dựng trong [C(id), CE(denId ?? id)), máy chạy suốt khoảng đó, `children` là lớp phủ 2D vẽ trên ảnh
    (nằm trong CanhAnh nên tự mờ hết trước khi cảnh cắt, không dính sang cảnh sau) */
export const Phan = ({t, id, src, denId, children, from, to, ...p}: PhanProps) => {
  const den = CE(denId ?? id);
  const may = p.moDau ? {from, to} : nangMay(from, to, 1.7);
  return (
    <Cat t={t} tu={C(id)} den={den}>
      <CanhAnh t={t} src={anh(src)} coords="anh" aspect={3 / 2} start={C(id)} end={den} from={may.from} to={may.to} {...p}>
        {children}
      </CanhAnh>
    </Cat>
  );
};

/** Tên chương cho ruy băng (chương 0 "Mở đầu" cũng có) */
export const TEN_CHUONG = ['Mở đầu', 'COPD là gì, chuyện gì trong phổi', 'Vì sao có COPD', 'Những dấu hiệu nên để ý', 'Chẩn đoán bằng cách nào', 'Điều trị và sống chung với COPD', 'Khi nào đi khám, khi nào cấp cứu', 'Lời kết'];
export const Chuong = ({t, id, so}: {t: number; id: string; so: number}) => <RuyBangChuong t={t} tu={S(id) + 0.2} text={so === 0 ? TEN_CHUONG[0] : `Chương ${so} · ${TEN_CHUONG[so]}`} />;
