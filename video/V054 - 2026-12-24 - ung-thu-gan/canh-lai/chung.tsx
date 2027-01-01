/* Phần dùng chung của các cảnh V054: ruy băng tên chương và tên các ảnh giải phẫu.
   Toạ độ nhãn theo ảnh gốc 1536x1024 (coords="anh", aspect 3/2). Ảnh: 01 gan khoẻ, 02 gan trong thân, 03 tiểu thuỳ gan, 04 tế bào bất thường, 05 xơ gan,
   06 virus viêm gan, 07 gan nhiễm mỡ, 08 ngũ cốc mốc, 09 siêu âm, 10 xét nghiệm máu, 11 máy MRI, 12 gan có khối u, 13 đội ngũ y tế, 14 tiêm vắc xin, 15 gan trong bóng tối (thùy phải ở nửa TRÁI ảnh), 16 bàn khám + mô hình gan (bên trái), 17 hành lang cấp cứu, 18 trái đất đêm (bên phải). */
import {RuyBangChuong} from '../../src/common/khuon-lai';
import {S} from './moc';

/** Tên chương cho ruy băng (chương 0 "Mở đầu" cũng có) */
export const TEN_CHUONG = ['Mở đầu', 'Gan và ung thư gan là gì', 'Ai có nguy cơ cao hơn', 'Dấu hiệu cần để ý', 'Tầm soát và chẩn đoán', 'Điều trị ở mức tổng quát', 'Giữ gan khoẻ và khi nào đi khám', 'Lời kết'];
export const Chuong = ({t, id, so}: {t: number; id: string; so: number}) => <RuyBangChuong t={t} tu={S(id) + 0.2} text={so === 0 ? TEN_CHUONG[0] : `Chương ${so} · ${TEN_CHUONG[so]}`} />;

/** Tên tệp ảnh theo nội dung (trong public/ung-thu-gan/anh/) */
export const IMG = {
  gan: '01-gan-binh-thuong.png',
  viTri: '02-gan-vi-tri.png',
  tieuThuy: '03-tieu-thuy-gan.png',
  teBao: '04-te-bao-bat-thuong.png',
  xoGan: '05-xo-gan.png',
  virus: '06-virus-viem-gan.png',
  nhiemMo: '07-gan-nhiem-mo.png',
  nguCoc: '08-ngu-coc-moc.png',
  sieuAm: '09-sieu-am-gan.png',
  xetNghiem: '10-xet-nghiem-mau.png',
  mri: '11-may-chup-mri.png',
  khoiU: '12-gan-co-khoi-u.png',
  doiNgu: '13-doi-ngu-y-te.png',
  vacXin: '14-tiem-vac-xin.png',
  ganImLang: '15-gan-im-lang.png',
  banKham: '16-ban-kham-bac-si.png',
  hanhLang: '17-hanh-lang-cap-cuu.png',
  traiDat: '18-trai-dat-dem-ca-moi.png',
} as const;
