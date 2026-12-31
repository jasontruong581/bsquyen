/* Phần dùng chung của các cảnh V050 (khuôn v3): tên chương, tên tệp 17 ảnh đợt đầu và thẻ tiêu đề đầu khối thẻ.
   Ảnh đợt đầu: 01 hai quả thận (nhìn từ sau lưng), 02 thận cắt dọc, 03 cầu thận, 04 thận khoẻ và thận tổn thương, 05 mao mạch đường huyết cao,
   06 mạch máu huyết áp cao, 07 albumin rò rỉ, 08 phù chân, 09 mẫu xét nghiệm, 10 đo huyết áp, 11 bữa ăn, 12 máy lọc máu, 13 bác sĩ tư vấn,
   14 nước tiểu có bọt, 15 cửa cấp cứu, 16 hai bàn tay nâng quả thận, 17 thuốc và thực phẩm bổ sung. Ảnh vẽ thêm: anh-moi.ts.
   Toạ độ nhãn theo ảnh gốc 1536x1024 (coords="anh", aspect 3/2). */
import {RuyBangChuong} from '../../src/common/khuon-lai';
import {C, S} from './moc';
import {pn, Xep} from './nhip';

export const TEN_CHUONG = ['Mở đầu', 'Thận làm gì, bệnh thận mạn là gì', 'Vì sao thận yếu dần', 'Dấu hiệu và biến chứng', 'Chẩn đoán: hai xét nghiệm', 'Điều trị và sống chung với bệnh', 'Khi nào đi khám, khi nào đi cấp cứu', 'Lời kết'];
export const Chuong = ({t, id, so}: {t: number; id: string; so: number}) => {
  const text = so === 0 ? TEN_CHUONG[0] : `Chương ${so} · ${TEN_CHUONG[so]}`;
  // Chương 0 hiện cùng lời đầu. Từ chương 1: ruy băng hiện cùng lúc hình đổi (trong quãng lặng) và ở lại tới 1 giây sau khi lời bắt đầu.
  if (so === 0) return <RuyBangChuong t={t} tu={S(id) + 0.2} text={text} />;
  const tu = C(id) + 0.2;
  return <RuyBangChuong t={t} tu={tu} dai={S(id) + 1 - tu} text={text} />;
};

/** Tên tệp ảnh đợt đầu (trong public/benh-than-man/anh/) */
export const IMG = {
  haiThan: '01-hai-qua-than.png',
  thanCat: '02-than-cat-doc.png',
  cauThan: '03-cau-than-bo-loc.png',
  thanHaiBen: '04-than-khoe-va-than-yeu.png',
  duongHuyet: '05-duong-huyet-cao.png',
  machMau: '06-mach-mau-ap-luc-cao.png',
  albumin: '07-albumin-ro-ri.png',
  phuChan: '08-phu-chan.png',
  xetNghiem: '09-mau-xet-nghiem.png',
  doHuyetAp: '10-do-huyet-ap.png',
  buaAn: '11-bua-an-can-bang.png',
  mayLoc: '12-may-loc-mau.png',
  bacSi: '13-bac-si-tu-van.png',
  nuocTieuBot: '14-nuoc-tieu-co-bot.png',
  cuaCapCuu: '15-cua-cap-cuu-benh-vien.png',
  banTayThan: '16-ban-tay-nang-than.png',
  thuocBoSung: '17-thuoc-va-thuc-pham-bo-sung.png',
} as const;

/** Thẻ tiêu đề ở đầu khối thẻ một bên */
export const Dau = ({t, b, tu, den, text, phu, icon, y = 170, co = 40, red = false}: {t: number; b: 'l' | 'r'; tu: number; den?: number; text: string; phu?: string; icon?: string; y?: number; co?: number; red?: boolean}) => (
  <Xep t={t} b={b} y={y} co={co} x={pn(b).x} w={pn(b).w} muc={[{tu, den, icon, text, phu, sang: !red, do: red}]} />
);
