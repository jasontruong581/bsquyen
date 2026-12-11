/* Chữ và số hiển thị trên hình của khe A (Chương 0 "Mở đầu" và Chương 8 "Kết"), không gồm phụ đề (lấy từ lời đọc).
   scripts/kiem-nguon.test.mjs quét mọi canh-v2/chu-*.ts: mỗi chuỗi số ở đây phải có trong bảng NGUON.md. Chỉ đặt chữ và số ở đây, không đặt chú thích mã.
   Chữ nào đã có ở canh/chu-tren-hinh.ts thì import từ đó (CHU), không chép lại. */
import {CHU} from '../canh/chu-tren-hinh';

/* ---------- Chương 0: bàn giấy trong ánh đèn ---------- */
export const a_giayCoi = 'Giấy cói Ai Cập cổ';
export const a_baNghinNam = 'hơn ba nghìn năm';
export const a_lichThang = CHU.lich.thang;
export const a_lichNgay = CHU.lich.ngay1;
export const a_toronto = CHU.torontoNhan;
export const a_hinhMinhHoa = CHU.hinhMinhHoa;
export const a_tieuDeBenh = 'Bệnh';
export const a_tieuDeTen = 'tiểu đường';
export const a_tieuDePhu = 'đái tháo đường';

/* ---------- Chương 8: kết ---------- */
export const a_aiCapCo = 'Ai Cập cổ';
export const a_nam1922 = '1922';
export const a_ngayNay = 'Ngày nay';
export const a_hon4Tren10 = 'Hơn 4 trên 10';
export const a_chuaBiet = 'chưa biết mình mắc';
/** nguồn của con số "hơn 4 trên 10": cùng cách ghi năm với dòng nguồn ở Chương 1; số liệu năm 2024 theo NGUON.md */
export const a_nguonIdf = 'Theo Liên đoàn Đái tháo đường Quốc tế (IDF), số liệu năm 2024';
export const a_dauHoi = '?';
export const a_ghiChu = {
  yeuTo: 'Yếu tố nguy cơ',
  khat: 'Khát nhiều',
  tieu: 'Đi tiểu nhiều',
  sut: 'Sụt cân không rõ lý do',
  hoiBacSi: 'Hỏi bác sĩ',
  xetNghiem: 'xét nghiệm đường huyết',
};

/* ---------- màn kết ---------- */
export const a_thuongHieu = 'Hiểu Đúng Y Khoa';
export const a_moiFollow = 'Follow để hiểu rõ hơn về cơ thể mình';
