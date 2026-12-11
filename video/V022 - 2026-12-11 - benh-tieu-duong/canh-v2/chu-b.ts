/* Chữ và số hiển thị trên hình của KHE B (Chương 2 phần mới trước/sau bàn giấy 1921, và Chương 4 "Nguyên nhân").
   scripts/kiem-nguon.test.mjs quét mọi tệp canh-v2/chu-*.ts: mỗi chuỗi số ở đây phải có trong bảng của NGUON.md (chỉ dùng chữ/số có trong lời đọc hoặc trong NGUON.md).
   Chỉ đặt chữ và số ở đây (không đặt chú thích mã có số). */
export const CHU_B = {
  // Chương 2, trước bàn giấy 1921
  minkowski: 'Minkowski và von Mering · 1889',
  manhMoi: 'Manh mối',
  anKieng: '1915–1922',
  chuaKhoi: 'chữa khỏi',
  giamTrieuChung: 'giảm triệu chứng',

  // Chương 2, sau bàn giấy 1921
  banAn: 'bản án',
  songChung: 'sống chung',
  nobel: 'Nobel · 1923',
  banting: 'Banting',
  macleod: 'Macleod',
  best: 'Best',
  collip: 'Collip',
  daiHocToronto: 'Đại học Toronto',
  motDoLa: '1 đô la',

  // Chương 4, phòng khám
  type1: 'Type 1',
  tuMien: 'Phản ứng tự miễn',
  type2: 'Type 2',
  thuaCan: 'Thừa cân, béo phì',
  itVanDong: 'Ít vận động',
  nguoiThan: 'Người thân bị tiểu đường',
  tienTieuDuong: 'Tiền tiểu đường · thai kỳ',
  tuoi: 'Tuổi từ 35 trở lên',
  tuoiQua: '35+',
  khongTrucTiep: 'Không trực tiếp gây bệnh',
  coLienQuan: 'Có liên quan',
  khongBiBenh: 'Không bị bệnh',
  hoi: '?',
} as const;
