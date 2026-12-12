/* Bố cục bàn giấy, mốc theo lời đọc và máy quay của khe A trên BÀN GIẤY: Chương 0 "Mở đầu" (tờ bốn hạt đậu mờ nét chì, tờ nháp lá gan phác chì, tờ kết quả siêu âm với chữ "Gan nhiễm mỡ", rồi tờ tranh Phố gan lớn dần tới lấp kín khung, đúng khung đầu Chương 1)
   và Chương 8 "Kết" (tờ trục thời gian 1980 lấp khung, dòng mực chạy tới "ngày nay", tờ bốn yếu tố cần hỏi bác sĩ, tờ ba việc làm được ngay, tờ Phố gan ban đêm lấp khung, lùi ra toàn bàn rồi màn kết).
   Toàn bộ là hàm thuần của giây TUYỆT ĐỐI trong video, để có test. Toạ độ là toạ độ thế giới của lớp chủ thể (px ở độ phóng 1, khung 1920x1080); máy quay {x, y, z} theo the-gioi-math (makeCamera). */
import {hermite, makeCamera, smooth, toScreen, type Cam, type CamKey, type Pt} from '../../src/dai/the-gioi';
import {chuongs, timelineDayDu, tuKhoa} from './moc-day-du';

export const HOME_BAN: Pt = {x: 960, y: 540};
/** tờ giấy tranh (phố gan) cùng tỉ lệ 1920x1080 nên 1500 x 843,75 */
export const TO_TRANH = {w: 1500, h: 843.75};
/** độ phóng làm tờ tranh 1500 px lấp đúng bề ngang khung 1920 */
export const Z_LAP_KHUNG = 1920 / TO_TRANH.w;

/** Khung (và giây) hết Chương 0 = đầu Chương 1. Khung cuối của Chương 0 là khung này trừ 1. */
export const KHUNG_HET_C0 = Math.round(chuongs[1].start * 30);
export const GIAY_KHUNG_CUOI_C0 = (KHUNG_HET_C0 - 1) / 30;

const troiNhe = (t: number, hs: number): Pick<Cam, 'x' | 'y'> & {dz: number} => ({x: 6 * Math.sin(t * 0.8) * hs, y: 5.4 * Math.cos(t * 0.6) * hs, dz: 0.005 * Math.sin(t * 1.1) * hs});
/** máy quay trôi nhẹ có hệ số hs(t) 0..1 (tắt ở đoạn tờ giấy lấp khung để tờ lấp khít) */
const mayHeSoTroi = (keys: CamKey[], hsAt: (t: number) => number) => {
  const goc = makeCamera(keys, {troi: false});
  return (t: number): Cam => {
    const b = goc(t);
    const d = troiNhe(t, hsAt(t));
    return {x: b.x + d.x, y: b.y + d.y, z: b.z * (1 + d.dz)};
  };
};

/** Nội suy Hermite một chiều qua các mốc [giây, giá trị]; ngoài đoạn thì giữ giá trị mốc đầu/cuối (đủ cho vị trí đầu bút) */
export const noiSuy = (keys: [number, number][]) => {
  const ts = keys.map((k) => k[0]);
  const vs = keys.map((k) => k[1]);
  return (t: number) => {
    if (t <= ts[0]) return vs[0];
    if (t >= ts[ts.length - 1]) return vs[vs.length - 1];
    let i = 0;
    while (t >= ts[i + 1]) i++;
    return hermite(vs, ts, i, (t - ts[i]) / (ts[i + 1] - ts[i]));
  };
};

/** Phần của một mốc tăng 0..1 trong [a, b] (làm mượt) */
export const tienMuot = (t: number, a: number, b: number) => smooth((t - a) / Math.max(1e-9, b - a));

/* =========================== Chương 0 =========================== */
export const B0 = {
  /** tờ bốn hạt đậu (1500x800) */
  toDau: {x: 800, y: 540, w: 1500, h: 800},
  /** tờ nháp: lá gan phác chì và chữ "Âm thầm" */
  nhap: {x: 2500, y: 560, w: 760, h: 560, goc: -1.2},
  ongMau: {x: 3070, y: 700, s: 1.5},
  doiGiay: {x: 3470, y: 760, s: 1.25},
  /** tờ kết quả siêu âm (trống tên người) có chữ "Gan nhiễm mỡ" */
  toTen: {x: 4300, y: 540, w: 1300, h: 740, goc: 1.0},
  tranhPho: {x: 6200, y: 540},
};

export const M0 = {
  trai: 0.2,
  bon: tuKhoa('c0-1', 'bốn'),
  itNhat: tuKhoa('c0-1', 'ít nhất'),
  danMac: tuKhoa('c0-1', 'đang'),
  nhungThuong: tuKhoa('c0-1', 'nhưng'),
  no: tuKhoa('c0-2', 'Nó'),
  phatHien: tuKhoa('c0-2', 'phát hiện'),
  duocNgay: tuKhoa('c0-2', 'được ngay'),
  tenBenh: tuKhoa('c0-3', 'gan nhiễm'),
  neu: tuKhoa('c0-3', 'Nếu'),
  nhacToi: tuKhoa('c0-3', 'nhắc'),
  haiChu: tuKhoa('c0-3', 'hai chữ'),
  /** cửa sổ trên tờ tranh sáng đèn lúc "để làm bạn sợ" */
  cuaSoSang: tuKhoa('c0-4', 'để làm'),
  /** từ lúc này tờ tranh lớn dần tới lấp kín khung */
  phongTu: tuKhoa('c0-4', 'Chỉ có'),
};

const KHOA_C0: CamKey[] = [
  [0, 800, 540, 1.02],
  [2.8, 1000, 545, 1.1],
  [5.0, 1500, 560, 1.02],
  [6.3, 2250, 570, 1.1],
  [8.6, 2600, 570, 1.05],
  [10.2, 3000, 610, 1.1],
  [11.8, 3320, 620, 1.12],
  [13.0, 3950, 570, 1.1],
  [14.6, 4300, 560, 1.2],
  [16.8, 4350, 570, 1.16],
  [19.0, 4400, 560, 1.05],
  [21.0, 5300, 560, 0.95],
  [M0.phongTu, 5950, 546, 0.94],
  [26.4, 6150, 541, 1.12],
  [GIAY_KHUNG_CUOI_C0, B0.tranhPho.x, B0.tranhPho.y, Z_LAP_KHUNG, 0],
];
export const mayC0 = mayHeSoTroi(KHOA_C0, (t) => 1 - tienMuot(t, GIAY_KHUNG_CUOI_C0 - 2.2, GIAY_KHUNG_CUOI_C0 - 0.3));

/** Góc trái-trên và hệ số co (so với 1920 px) của tờ tranh trên màn hình, theo máy quay (lớp chủ thể): cùng cách PhanPho co cảnh vào tờ giấy */
export const khungTranh = (cam: Cam, tam: Pt) => {
  const goc = toScreen({x: tam.x - TO_TRANH.w / 2, y: tam.y - TO_TRANH.h / 2}, cam, 1, HOME_BAN);
  const dr = toScreen({x: tam.x + TO_TRANH.w / 2, y: tam.y + TO_TRANH.h / 2}, cam, 1, HOME_BAN);
  return {x: goc.x, y: goc.y, he: (dr.x - goc.x) / 1920, w: dr.x - goc.x, h: dr.y - goc.y};
};
/** tờ tranh có cắt vào khung 1920x1080 không (để khỏi dựng khi nằm ngoài) */
export const tranhTrongKhung = (cam: Cam, tam: Pt, le = 0) => {
  const k = khungTranh(cam, tam);
  return k.x < 1920 + le && k.x + k.w > -le && k.y < 1080 + le && k.y + k.h > -le;
};

/* =========================== Chương 8 =========================== */
const T8 = chuongs[8].start;
export const B8 = {
  /** tờ trục thời gian cùng cỡ tờ tranh: máy quay đầu chương ở độ phóng lấp khung nên tờ này lấp kín khung (nối 7→8) */
  to1980: {x: 1700, y: 540, w: TO_TRANH.w, h: TO_TRANH.h},
  /** dòng mực từ mép phải tờ 1980 tới mép tờ tranh; ba đồ nằm trên dòng */
  duong: {x0: 2450, x1: 3800, y: 800},
  dung: {y: 690, lich2023: 2800, mayDo: 3190, lichTheoDoi: 3500},
  tranhPho: {x: 4700, y: 540},
  toBonYeuTo: {x: 4700, y: 1560, w: 1250, h: 780, goc: 0.8},
  toVieclam: {x: 4700, y: -440, w: 1300, h: 760, goc: -0.8},
};

export const M8 = {
  dauChuong: T8,
  nam1980: tuKhoa('c8-1', '1980'),
  chuaCoTen: tuKhoa('c8-1', 'chưa'),
  honBon: tuKhoa('c8-1', 'Hơn'),
  daGoi: tuKhoa('c8-1', 'đã'),
  phatHien: tuKhoa('c8-1', 'phát'),
  theoDoi: tuKhoa('c8-1', 'theo dõi'),
  imLang: tuKhoa('c8-2', 'im'),
  tieuDuong: tuKhoa('c8-2', 'tiểu đường'),
  beoBung: tuKhoa('c8-2', 'béo bụng'),
  moMau: tuKhoa('c8-2', 'mỡ máu'),
  huyetAp: tuKhoa('c8-2', 'huyết áp'),
  hayChu: tuKhoa('c8-2', 'hãy'),
  hoi: tuKhoa('c8-2', 'hỏi'),
  anUong: tuKhoa('c8-3', 'ăn uống'),
  vanDong: tuKhoa('c8-3', 'vận động'),
  ruouBia: tuKhoa('c8-3', 'rượu'),
  buoc: tuKhoa('c8-3', 'bước'),
  khongLoi: tuKhoa('c8-4', 'không có lỗi'),
  khongDon: tuKhoa('c8-4', 'không đơn'),
  doc: tuKhoa('c8-4', 'độc'),
  follow: tuKhoa('c8-5', 'Follow'),
};

/** vị trí đầu bút của dòng mực ở Chương 8 (x thế giới), luôn đi trước các đồ trên dòng */
export const dauMucC8 = noiSuy([
  [M8.honBon, B8.duong.x0],
  [M8.daGoi, 2800],
  [M8.phatHien - 0.3, 3150],
  [M8.theoDoi + 0.2, 3500],
  [M8.theoDoi + 0.8, B8.duong.x1],
]);

const KHOA_C8: CamKey[] = [
  [T8, B8.to1980.x, B8.to1980.y, Z_LAP_KHUNG, 0],
  [T8 + 1.9, 1700, 565, 1.1],
  [M8.chuaCoTen + 0.8, 1950, 580, 1.0],
  [M8.honBon + 1.2, 2450, 620, 0.95],
  [M8.daGoi + 0.4, 2800, 640, 0.92],
  [M8.phatHien - 1.1, 3050, 650, 0.92],
  [M8.phatHien + 0.3, 3350, 650, 0.92],
  [M8.theoDoi + 0.5, 3700, 690, 0.95],
  [M8.imLang + 0.2, 4560, 1520, 0.95],
  [M8.huyetAp - 1.0, 4780, 1560, 1.0],
  [M8.hoi, 4560, 1520, 1.04],
  [M8.hoi + 0.8, 4700, 1500, 0.98],
  [M8.hoi + 1.3, 4700, 560, 0.66],
  [M8.anUong - 0.8, 4700, -430, 0.98],
  [M8.ruouBia, 4800, -440, 1.02],
  [M8.buoc + 0.3, 4740, -436, 1.0],
  [M8.khongLoi - 2.2, 4700, 540, Z_LAP_KHUNG, 0],
  [M8.khongLoi - 0.9, 4700, 540, Z_LAP_KHUNG * 1.035],
  [M8.khongLoi + 0.4, 4700, 540, Z_LAP_KHUNG * 1.09],
  [M8.khongDon + 0.6, 4700, 540, Z_LAP_KHUNG * 1.1],
  [M8.khongDon + 2.6, 4700, 540, 0.62],
  [M8.follow, 4700, 540, 0.46],
  [timelineDayDu.total, 4700, 540, 0.42],
];
/** trôi nhẹ bật dần sau đầu chương, tắt hẳn khi tờ phố đêm lấp khung */
const hsC8 = (t: number) => {
  const a = tienMuot(t, T8 + 1, T8 + 2.5);
  const b = 1 - tienMuot(t, M8.khongLoi - 2.6, M8.khongLoi - 2.2) + tienMuot(t, M8.khongDon + 0.8, M8.khongDon + 1.8);
  return a * Math.max(0, Math.min(1, b));
};
export const mayC8 = mayHeSoTroi(KHOA_C8, hsC8);

/** giây bắt đầu hiện màn kết (thẻ thương hiệu) và dòng tham khảo (chỉ sau khi phụ đề tắt) */
export const KET_DUOI = 2.45;
export const KET = {the: M8.follow - 0.1, thamKhao: timelineDayDu.total - KET_DUOI};
