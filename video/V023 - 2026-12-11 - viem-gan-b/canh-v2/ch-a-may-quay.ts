/* Bố cục bàn giấy, mốc theo lời đọc và máy quay của khe A trên BÀN GIẤY: Chương 0 "Mở đầu" (tờ bản đồ thế giới, tờ nháp lá gan, tờ tiêu đề "Viêm gan B", rồi tờ tranh Phố gan lớn dần tới lấp kín khung, đúng khung đầu Chương 1)
   và Chương 8 "Kết" (tờ tranh Phố gan ban đêm lấp khung, lùi ra thấy dòng mực "1965 → ngày nay", tờ số liệu, tờ ghi chú, trở về tờ phố đêm, lùi ra toàn bàn rồi màn kết).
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
/** máy quay trôi nhẹ có hệ số hs(t) 0..1 (tắt ở đoạn cuối để tờ tranh lấp khít khung) */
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
  /** tờ bản đồ thế giới (1500x800), bản đồ vẽ mực 1400x700 bên trong */
  banDo: {x: 800, y: 540, w: 1500, h: 800},
  /** tờ nháp: lá gan phác chì và chữ "Âm thầm" */
  nhap: {x: 2500, y: 560, w: 760, h: 560, goc: -1.2},
  loVacXin: {x: 3070, y: 700, s: 1.7},
  ongMau: {x: 3410, y: 700, s: 1.5},
  /** tờ tiêu đề "Viêm gan B" */
  toTen: {x: 4250, y: 540, w: 1100, h: 640, goc: 1.0},
  tranhPho: {x: 6100, y: 540},
};

export const M0 = {
  trai: 0.2,
  hangTram: tuKhoa('c0-1', 'hàng trăm'),
  khongHe: tuKhoa('c0-1', 'không hề'),
  amTham: tuKhoa('c0-2', 'âm thầm'),
  nhung: tuKhoa('c0-2', 'Nhưng'),
  phongNgua: tuKhoa('c0-2', 'phòng ngừa'),
  phatHien: tuKhoa('c0-2', 'phát hiện'),
  tenBenh: tuKhoa('c0-3', 'viêm gan B'),
  neu: tuKhoa('c0-3', 'Nếu'),
  /** cửa sổ trên tờ tranh sáng đèn lúc "để làm bạn sợ" */
  cuaSoSang: tuKhoa('c0-4', 'để làm'),
  cuaSoSangDen: tuKhoa('c0-4', 'sợ') + 0.2,
  /** từ lúc này tờ tranh lớn dần tới lấp kín khung */
  phongTu: tuKhoa('c0-4', 'Chỉ có'),
};

/** virus ló sau mép phải tờ tiêu đề rồi lăn sang phải ra khỏi khung (không mắt, không mặt). Vẽ TRƯỚC tờ giấy để chỉ thấy phần đã ló ra. */
export const R_VIRUS_C0 = 36;
export const virusC0 = (t: number) => {
  const to = B0.toTen;
  const a0 = M0.neu - 0.55;
  const b1 = a0 + 3.1;
  if (t < a0 || t > b1) return null;
  const x = to.x + to.w / 2 - 8 + 640 * tienMuot(t, a0, b1);
  return {x, y: to.y + 170, goc: (x / R_VIRUS_C0) * 57.3, co: 1 - tienMuot(t, b1 - 0.4, b1)};
};

const KHOA_C0: CamKey[] = [
  [0, 800, 540, 1.02],
  [2.8, 1050, 545, 1.12],
  [4.9, 1500, 560, 1.02],
  [6.2, 2250, 570, 1.1],
  [8.6, 2600, 570, 1.05],
  [10.2, 3000, 610, 1.1],
  [12.0, 3350, 610, 1.15],
  [13.4, 3900, 570, 1.1],
  [14.6, 4250, 560, 1.2],
  [16.8, 4300, 570, 1.15],
  [19.0, 4400, 560, 1.05],
  [21.0, 5200, 560, 0.95],
  [22.6, 5800, 548, 0.94],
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
  to1965: {x: 2400, y: 600, w: 560, h: 420, goc: -1.5},
  /** dòng mực từ tờ 1965 tới mép tờ tranh; bốn đồ nằm trên dòng */
  duong: {x0: 2760, x1: 3860, y: 800},
  dung: {y: 690, xetNghiem: 3010, vacXin: 3270, thuoc: 3520, lich: 3760},
  tranhPho: {x: 4700, y: 540},
  toSoLieu: {x: 4700, y: 1560, w: 1250, h: 780, goc: 0.8},
  toGhiChu: {x: 4700, y: -440, w: 1100, h: 760, goc: -0.8},
};

export const M8 = {
  dauChuong: T8,
  nam1965: tuKhoa('c8-1', '1965'),
  nguoiTa: tuKhoa('c8-1', 'người ta'),
  phat: tuKhoa('c8-1', 'phát'),
  ngayNay: tuKhoa('c8-1', 'Ngày nay'),
  xetNghiem: tuKhoa('c8-1', 'xét'),
  vacXin: tuKhoa('c8-1', 'vắc-xin'),
  thuoc: tuKhoa('c8-1', 'thuốc'),
  theoDoi: tuKhoa('c8-1', 'theo dõi'),
  virus: tuKhoa('c8-2', 'virus'),
  luoi: tuKhoa('c8-2', 0),
  nguon: tuKhoa('c8-2', 'Theo'),
  s240: tuKhoa('c8-2', '240'),
  s2024: tuKhoa('c8-2', '2024'),
  s27: tuKhoa('c8-2', '27%'),
  chiDa: tuKhoa('c8-2', 'đã'),
  hoi: tuKhoa('c8-3', 'hỏi'),
  motLan: tuKhoa('c8-3', 'Một'),
  buoc: tuKhoa('c8-3', 'bước'),
  khongLoi: tuKhoa('c8-4', 'không có lỗi'),
  khongDon: tuKhoa('c8-4', 'không đơn'),
  doc: tuKhoa('c8-4', 'độc'),
  follow: tuKhoa('c8-5', 'Follow'),
};

/** vị trí đầu bút của dòng mực ở Chương 8 (x thế giới), luôn đi trước các đồ trên dòng */
export const dauMucC8 = noiSuy([
  [M8.nguoiTa, B8.duong.x0],
  [M8.nguoiTa + 1.4, 2960],
  [M8.xetNghiem + 0.3, 3320],
  [M8.thuoc + 0.3, 3640],
  [M8.theoDoi + 0.2, B8.duong.x1],
]);

const u8 = (u: number) => T8 + u;
const KHOA_C8: CamKey[] = [
  [u8(0), B8.tranhPho.x, B8.tranhPho.y, Z_LAP_KHUNG, 0],
  [u8(1.3), 3750, 600, 1.0],
  [u8(2.6), 3050, 660, 0.88],
  [u8(6.0), 3330, 650, 0.9],
  [u8(8.5), 3520, 660, 0.95],
  [u8(10.4), 4050, 620, 1.0],
  [u8(12.6), 4700, 1560, 0.95],
  [u8(16.0), 4900, 1530, 1.0],
  [u8(19.0), 4600, 1560, 1.06],
  [u8(21.3), 4850, 1540, 1.1],
  [u8(23.0), 4720, 1480, 1.0],
  [u8(24.2), 4700, 560, 0.68],
  [u8(25.5), 4700, -430, 0.98],
  [u8(29.0), 4840, -440, 1.02],
  [u8(31.0), 4700, 540, Z_LAP_KHUNG, 0],
  [u8(32.5), 4700, 540, Z_LAP_KHUNG * 1.035],
  [u8(34.6), 4700, 540, Z_LAP_KHUNG * 1.09],
  [u8(38.9), 4700, 540, 0.62],
  [u8(41.2), 4700, 540, 0.46],
  [u8(43.4), 4700, 540, 0.42],
];
/** trôi nhẹ bật dần sau đầu chương, tắt hẳn khi tờ phố đêm lấp khung ở giữa chương */
const hsC8 = (t: number) => {
  const u = t - T8;
  const a = tienMuot(u, 1, 2.5);
  const b = 1 - tienMuot(u, 29.8, 30.6) + tienMuot(u, 35, 36.2);
  return a * Math.max(0, Math.min(1, b));
};
export const mayC8 = mayHeSoTroi(KHOA_C8, hsC8);

/** giây bắt đầu hiện màn kết (thẻ thương hiệu) và dòng tham khảo (chỉ sau khi phụ đề tắt) */
export const KET_DUOI = 2.45;
export const KET = {the: M8.follow - 0.1, thamKhao: timelineDayDu.total - KET_DUOI};
