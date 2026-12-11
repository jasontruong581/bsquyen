/* Mọi chữ và số hiển thị trên hình của V022 (không gồm phụ đề, lấy từ lời đọc trong script.json).
   scripts/kiem-nguon.test.mjs đọc tệp này: mỗi chuỗi số ở đây (và trong script.json) phải có trong bảng của NGUON.md.
   Chỉ đặt chữ và số ở đây, không đặt chú thích mã (chú thích số trong mã không bị kiểm). */
export const CHU = {
  chuong1: 'Tiểu đường là gì',
  theChuong1: 'Chương 1 · Tiểu đường là gì',
  chuong2: 'Lịch sử',

  // Chương 1: hoạt hình chìa khoá insulin
  buaAn: 'Bữa ăn',
  glucose: 'Glucose (đường)',
  machMau: 'Mạch máu',
  nangLuong: 'Năng lượng',
  teBao: 'Tế bào',
  tuy: 'Tuỵ',
  insulin: 'Insulin',
  insulinChiaKhoa: 'Insulin: chìa khoá',
  duongU: 'Đường ứ lại trong máu',
  tieuDuong: 'Tiểu đường: đường huyết quá cao',
  hinhMinhHoa: 'Hình minh họa',

  // ba dạng tiểu đường và thẻ số liệu
  type1: 'Type 1',
  type2: 'Type 2',
  thaiKy: 'Thai kỳ',
  the90: {
    nhan: 'Người mắc tiểu đường là type 2',
    tienTo: 'Hơn ',
    giaTri: 90,
    donVi: '%',
    nguon: 'Theo Liên đoàn Đái tháo đường Quốc tế (IDF), số liệu năm 2024',
  },

  // đoạn lịch sử insulin
  toronto1921: 'Toronto · 1921',
  torontoNhan: 'Toronto',
  macleod: {ten: 'John Macleod', vai: 'giáo sư, phòng thí nghiệm ở Toronto'},
  banting: {ten: 'Frederick Banting', vai: 'thử nghiệm trên chó'},
  best: {ten: 'Charles Best', vai: 'trợ lý nghiên cứu'},
  collip: {ten: 'James Collip', vai: 'nhà hoá sinh, tinh chế chiết xuất'},
  anhBanting: {
    ten: 'Banting và Best',
    phu: 'Toronto · tháng 8/1921',
    ghiCong: 'Ảnh: Thomas Fisher Rare Book Library, Đại học Toronto / Wikimedia Commons (CC BY 2.0)',
    ghiCongDaChinh: 'Ảnh: Thomas Fisher Rare Book Library, Đại học Toronto / Wikimedia Commons (CC BY 2.0), đã chỉnh màu',
  },
  thompson: {ten: 'Leonard Thompson', phu: '14 tuổi'},
  ngay1: {lon: '11/01/1922', nhan: 'mũi insulin đầu tiên'},
  ngay2: {lon: '23/01/1922', nhan: 'chiết xuất tinh chế tốt hơn'},
  bieuDo: {
    tieuDe: 'Đường huyết',
    binhThuong: 'mức bình thường',
    ghiChu: 'Hình minh họa, không phải số đo',
    haNhe: 'hạ nhẹ',
    chip1: 'Đường huyết: về mức bình thường',
    chip2: 'Ceton: biến mất',
  },

  // bàn giấy lịch sử (hướng hình v2): dải chương, cuốn lịch xé, mốc ngày trên biểu đồ
  chuongSo2: 'Chương 2',
  lich: {thang: 'Tháng 1 · 1922', ngay1: '11', ngay2: '23'},
  mocBieuDo: {ngay1: '11/01', ngay2: '23/01'},

  /* ===== BẢN ĐẦY ĐỦ: mỗi khe chương chỉ thêm khoá có tiền tố riêng, TRONG khối của mình (a_ cho khe A, b_ khe B, c_ khe C, d_ khe D); mọi con số phải có trong NGUON.md ===== */
  // ----- khe A (a_) -----
  // ----- hết khe A -----
  // ----- khe B (b_) -----
  // ----- hết khe B -----
  // ----- khe C (c_) -----
  // ----- hết khe C -----
  // ----- khe D (d_) -----
  // ----- hết khe D -----
} as const;
