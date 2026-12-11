/* Chữ và số hiển thị trên hình của khe C (Chương 3 "Cơ chế" và Chương 5 "Chẩn đoán") của V022 bản đầy đủ.
   scripts/kiem-nguon.test.mjs đọc mọi tệp canh-v2/chu-*.ts: mỗi chuỗi số ở đây phải có trong bảng của NGUON.md. Chỉ đặt chữ và số ở đây (không đặt chú thích mã).
   Mọi cụm chữ dưới đây lấy từ lời đọc của cảnh tương ứng (Chương 3: c3-1…c3-8; Chương 5: c5-1…c5-7). */
export const CHU_C = {
  // Chương 3: cơ chế
  heMienDich: 'Hệ miễn dịch',
  teBaoBeta: 'Tế bào beta',
  khangInsulin: 'Kháng insulin',
  machMauNho: 'Mạch máu nhỏ',

  // Chương 5: chẩn đoán (ngưỡng ADA)
  nguonAda: 'Theo Hiệp hội Đái tháo đường Hoa Kỳ (ADA)',
  binhThuong: 'Bình thường',
  tienTieuDuong: 'Tiền tiểu đường',
  tieuDuong: 'Tiểu đường',
  duongHuyetLucDoi: 'Đường huyết lúc đói',
  itNhat8Gio: 'Ít nhất 8 giờ không ăn',
  hbA1c: 'HbA1c',
  duongHuyetSau2Gio: 'Đường huyết sau 2 giờ',
  uong75Gam: '75 gam glucose',
  donViMgDl: 'mg/dL',
  so126: '126',
  so200: '200',
  so65: '6,5%',
  so57: '5,7',
  so64: '6,4%',
  thayDoiLoiSong: 'Thay đổi lối sống',
  haiKetQuaBatThuong: 'Hai kết quả bất thường',
  tu35Tuoi: 'Từ 35 tuổi',
  moi3Nam: 'Lặp lại ít nhất mỗi 3 năm',
  thuaCan: 'Thừa cân',
  yeuToNguyCo: 'có yếu tố nguy cơ',
  nguoiGocA: 'Người gốc Á',
  bmi23: 'BMI từ 23',
  somHon: 'Xét nghiệm sớm hơn',
} as const;
