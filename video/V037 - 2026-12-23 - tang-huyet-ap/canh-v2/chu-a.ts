/* Chữ hiện trên hình của khe A (Chương 0, 1, 7). Mọi con số ở đây phải có trong bảng của NGUON.md (kiem-nguon.test.mjs quét tệp này).
   Chữ trong ngoặc kép là chữ đọc được trên màn hình; phụ đề đã do khung ghép vẽ nên đây chỉ là nhãn/biển. */

/* ---------- Chương 0: Mở đầu ---------- */
export const CH0 = {
  tenKe: 'Kẻ giết người thầm lặng',
  nhanBom: 'Máy bơm',
  nhanOng: 'Đường ống',
  nhanApLuc: 'Áp lực',
  yenLang: 'Không có tiếng báo động',
  binhThuong: 'Mọi thứ vẫn bình thường',
  bangNguon: ['Tổ chức Y tế Thế giới', '2024'],
  bang1: '1,4 tỉ người',
  bang1b: 'từ 30 đến 79 tuổi, bị tăng huyết áp',
  bang2: '600 triệu',
  bang2b: '44% không biết mình đang mắc',
  chuThichLuoi: 'Hình minh họa tỉ lệ',
  hoi: '?',
  bienDuong: ['Đo: nhanh, không đau', 'Huyết áp là gì?', 'Máy bơm và đường ống', 'Cơ thể phải trả giá', 'Vì sao bị?', 'Cách đo tại nhà', 'Khi nào gặp bác sĩ'],
} as const;

/* ---------- Chương 1: Hai con số ---------- */
export const CH1 = {
  tamThu: 'Tâm thu',
  tamTruong: 'Tâm trương',
  soTren: 'Số trên',
  soDuoi: 'Số dưới',
  vd: '120 trên 80',
  donVi: 'mmHg',
  luc: 'Tim co bóp',
  nghi: 'Tim nghỉ giữa hai nhịp',
  nguon1: 'Hội Tim mạch Hoa Kỳ · Trường môn Tim mạch Hoa Kỳ · 2025',
  bac: [
    {ten: 'Bình thường', so: 'dưới 120 / 80'},
    {ten: 'Cao hơn bình thường', so: '120–129 và dưới 80'},
    {ten: 'Giai đoạn 1', so: '130–139 hoặc 80–89'},
    {ten: 'Giai đoạn 2', so: '140 trở lên hoặc 90 trở lên'},
  ],
  motTrongHai: 'Một trong hai số vượt ngưỡng là đủ',
  whoTen: 'Tổ chức Y tế Thế giới',
  whoSo: '140 / 90',
  whoNgay: 'đo ở hai ngày khác nhau',
  ahaTen: 'Hoa Kỳ 2025',
  nguongKhac: 'Mỗi nơi một ngưỡng hơi khác',
  bacSi: 'Ngưỡng cho bạn: việc của bác sĩ',
  mocSang: 'Sáng',
  mocTrua: 'Trưa',
  mocToi: 'Tối',
  khongChacLaBenh: 'Một lần đo cao chưa chắc là bệnh',
  nhieuLan: 'Bác sĩ thường đo nhiều lần',
} as const;

/* ---------- Chương 7: Khi nào gặp bác sĩ ---------- */
export const CH7 = {
  moiNam: 'Mỗi năm một lần',
  keCaKhoe: 'kể cả khi thấy hoàn toàn khỏe',
  nguonNhlbi: 'Viện Tim, Phổi và Máu Hoa Kỳ',
  gapBacSi: 'Nghĩ mình có thể bị cao, hoặc đã được báo cao mà chưa kiểm soát',
  capCuu: 'Không được chờ',
  capCuuSo: '180 / 120 trở lên',
  trieuChung: ['Đau đầu dữ dội', 'Đau ngực', 'Khó thở', 'Nhìn mờ', 'Tê hay yếu người', 'Nói khó'],
  capCuuLoi: 'Đến cơ sở cấp cứu ngay',
  khongTrieuChung: 'Số đo rất cao, không có triệu chứng',
  cho5: 'Chờ 5 phút',
  doLai: 'Đo lại',
  vanCao: 'Vẫn cao: gọi bác sĩ',
  ba: ['Đo', 'Ghi lại', 'Hỏi bác sĩ'],
  noiTiep: 'Đột quỵ',
  videoTruoc: 'Cục máu đông',
  videoSau: 'Video sau: Đột quỵ',
  loiKet: 'Hiểu đúng để sống chung',
} as const;
