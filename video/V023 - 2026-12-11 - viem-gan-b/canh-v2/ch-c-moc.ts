/* Mốc, máy quay, nhãn và hàm trạng thái thuần của khe C (Chương 3 "Cơ chế" và Chương 7 "Khi nào cần đi khám hoặc cấp cứu").
   Mọi giây là giây TUYỆT ĐỐI trong video, lấy từ lời đọc qua tuKhoa (không đặt tay). Không React: có test (ch-c-moc.test.ts).
   Chương 3: một con phố chiều muộn trải dài theo trục x (toạ độ thế giới, mặt đất y = 700): ba cổng tuổi (người lớn, trẻ 1-5 tuổi, sơ sinh) rồi năm ngôi nhà gan của phố.
   Chương 7: bảng thông tin, máy quay gần đứng (trôi 1-2%). */
import {makeCamera, type CamKey, type Pt} from '../../src/dai/the-gioi/the-gioi-math';
import {smooth} from '../../src/dai/the-gioi/the-gioi-math';
import {canh, tuKhoa} from './moc-day-du';

const canhTheo = (id: string) => {
  const c = canh.find((x) => x.id === id);
  if (!c) throw new Error(`Không có cảnh ${id}`);
  return c;
};
export const GIAY_DAU_CH3 = canhTheo('c3-1').batDau;
export const GIAY_HET_CH3 = canhTheo('c3-8').hetCanh;
export const GIAY_DAU_CH7 = canhTheo('c7-1').batDau;
export const GIAY_HET_CH7 = canhTheo('c7-6').hetCanh;

/* ============================ Chương 3: mốc theo lời ============================ */
export const T3 = {
  dau: GIAY_DAU_CH3,
  het: GIAY_HET_CH3,
  c32: canhTheo('c3-2').batDau,
  c33: canhTheo('c3-3').batDau,
  c34: canhTheo('c3-4').batDau,
  c35: canhTheo('c3-5').batDau,
  c36: canhTheo('c3-6').batDau,
  c37: canhTheo('c3-7').batDau,
  c38: canhTheo('c3-8').batDau,
  // c3-1: virus tới ngã ba, hai biển
  virusDung: tuKhoa('c3-1', 'tiếp'),
  bienLon: tuKhoa('c3-1', 'phụ'),
  bienNho: tuKhoa('c3-1', 'tuổi'),
  // c3-2: người lớn
  luoi: tuKhoa('c3-2', 'người'),
  raCong: tuKhoa('c3-2', 'khoảng'),
  t95: tuKhoa('c3-2', 4),
  hoiPhuc: tuKhoa('c3-2', 'hồi'),
  nguyCo: tuKhoa('c3-2', 'nguy'),
  t5: tuKhoa('c3-2', 18),
  // c3-3: trẻ nhỏ
  treAn: tuKhoa('c3-3', 'trẻ'),
  t1den5: tuKhoa('c3-3', 6),
  t30: tuKhoa('c3-3', '30'),
  man: tuKhoa('c3-3', 'mạn'),
  soSinh: tuKhoa('c3-3', 'sơ'),
  t90: tuKhoa('c3-3', 32),
  // c3-4: không triệu chứng, năm phao
  coThe: tuKhoa('c3-4', 'có thể'),
  khiCo: tuKhoa('c3-4', 'khi'),
  met: tuKhoa('c3-4', 'mệt'),
  chan: tuKhoa('c3-4', 'chán'),
  buon: tuKhoa('c3-4', 'buồn'),
  nuoc: tuKhoa('c3-4', 'nước'),
  vang: tuKhoa('c3-4', 'vàng'),
  // c3-5: nhiều năm
  imLang: tuKhoa('c3-5', 'im'),
  nhieuNam: tuKhoa('c3-5', 'nhiều'),
  hangChuc: tuKhoa('c3-5', 'hàng'),
  choToi: tuKhoa('c3-5', 'cho'),
  // c3-6: xơ gan
  moGan: tuKhoa('c3-6', 'mô'),
  xoGan: tuKhoa('c3-6', 'xơ'),
  cdc: tuKhoa('c3-6', 'CDC'),
  t15: tuKhoa('c3-6', '15'),
  // c3-7: ung thư (chỉ ở phụ đề, không vẽ chữ này)
  ungThu: tuKhoa('c3-7', 'ung'),
  // c3-8: tin tốt
  theoDoi: tuKhoa('c3-8', 'theo'),
  som: tuKhoa('c3-8', 'sớm'),
};

/* ---------- toạ độ thế giới Chương 3 ---------- */
export const GY = 700; // mặt đất (chân nhà)
export const HOME3: Pt = {x: 1500, y: 700};
/** Biển ngã ba đứng ở x = X_NGA_BA; virus tới từ bên trái */
export const X_NGA_BA = -520;
export const Y_VIRUS = 832;
export const R_VIRUS = 22;
export const Y_DUONG_DAI = 966; // đường dài ở mép dưới

/** Vị trí virus ở c3-1 (đứng ngoài cảnh sau đó): lăn tới ngã ba, dừng, nhích hai hướng rồi biến mất. goc = góc lăn (độ), co 0..1 */
export const virus1 = (t: number) => {
  const t0 = T3.dau + 0.05;
  const lan = smooth((t - t0) / (T3.virusDung - t0));
  const x0 = -1060;
  const x1 = -610;
  let x = x0 + (x1 - x0) * lan;
  let y = Y_VIRUS;
  // nhích thử hai hướng (lên-phải rồi xuống-phải), mỗi lần đi và về
  const nhich = (ta: number, dy: number) => {
    const u = Math.sin(Math.PI * Math.min(1, Math.max(0, (t - ta) / 0.75)));
    x += 34 * u;
    y += dy * u;
  };
  nhich(T3.bienLon + 0.05, -44);
  nhich(T3.bienNho + 0.05, 44);
  const bien = smooth((t - (T3.c32 - 0.55)) / 0.45);
  return {x, y, goc: (x / R_VIRUS) * (180 / Math.PI), co: 1 - bien, op: 1 - bien};
};

/* ---------- đàn hạt đậu qua ba cổng ---------- */
export type GiaiDoan = {
  id: 'lon' | 'tre' | 'be';
  /** toạ độ thế giới */
  cong: number;
  nha: number;
  /** lưới đứng chờ */
  cot: number;
  hang: number;
  x0: number;
  y0: number;
  buocX: number;
  buocY: number;
  s: number;
  /** tốc độ đi (px/s) */
  v: number;
  /** giây lưới hiện ra */
  tuHien: number;
  /** thứ tự ra khỏi cổng k (0..n-1) → giây bắt đầu đi */
  te: (k: number) => number;
  /** hạt thứ k (theo thứ tự ra) rẽ sang đường dài? */
  dai: (k: number) => boolean;
  /** vị trí đứng trước nhà của hạt về nhà thứ j */
  oNha: (j: number) => Pt;
};
const nNhaLon = 95;
export const GIAI: Record<GiaiDoan['id'], GiaiDoan> = {
  lon: {
    id: 'lon', cong: 330, nha: 700, cot: 10, hang: 10, x0: -60, y0: 735, buocX: 34, buocY: 17, s: 0.62, v: 270,
    tuHien: T3.luoi,
    te: (k) => (k < nNhaLon ? T3.raCong + 0.0225 * k : T3.nguyCo + 0.25 * (k - nNhaLon)),
    dai: (k) => k >= nNhaLon,
    oNha: (j) => ({x: 700 - 135 + (j % 10) * 30, y: 765 + Math.floor(j / 10) * 13}),
  },
  tre: {
    id: 'tre', cong: 1130, nha: 1500, cot: 5, hang: 2, x0: 740, y0: 790, buocX: 40, buocY: 44, s: 0.47, v: 215,
    tuHien: T3.treAn + 0.2,
    te: (k) => T3.t1den5 + 0.35 + 0.28 * k,
    dai: (k) => [1, 4, 6, 8].includes(k), // 4/10 = 40%, trong khoảng 30-50%
    oNha: (j) => ({x: 1500 - 40 + (j % 3) * 40, y: 800 + Math.floor(j / 3) * 40}),
  },
  be: {
    id: 'be', cong: 1930, nha: 2300, cot: 5, hang: 2, x0: 1540, y0: 790, buocX: 40, buocY: 44, s: 0.42, v: 150,
    tuHien: T3.soSinh - 1.0,
    te: (k) => T3.soSinh + 0.6 + 0.26 * k,
    dai: (k) => k !== 3, // 9/10 = 90%
    oNha: () => ({x: 2300, y: 810}),
  },
};
export const SO_HAT: Record<GiaiDoan['id'], number> = {lon: 100, tre: 10, be: 10};

/** thứ tự ra k của hạt i (i = cột * hang + hàng): cột gần cổng ra trước */
export const thuTuRa = (g: GiaiDoan, i: number) => {
  const c = Math.floor(i / g.hang);
  const r = i % g.hang;
  return (g.cot - 1 - c) * g.hang + r;
};
/** chỉ số hạt i của thứ tự ra k */
export const hatTheoThuTu = (g: GiaiDoan, k: number) => {
  const c = g.cot - 1 - Math.floor(k / g.hang);
  const r = k % g.hang;
  return c * g.hang + r;
};
/** số hạt đi đường dài và về nhà */
export const demHat = (g: GiaiDoan) => {
  const n = g.cot * g.hang;
  let dai = 0;
  for (let k = 0; k < n; k++) if (g.dai(k)) dai++;
  return {dai, nha: n - dai, tong: n};
};
const diemTren = (P: Pt[], d: number): Pt => {
  if (d <= 0) return P[0];
  let con = d;
  for (let i = 1; i < P.length; i++) {
    const dai = Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y);
    if (con <= dai) {
      const u = dai ? con / dai : 0;
      return {x: P[i - 1].x + (P[i].x - P[i - 1].x) * u, y: P[i - 1].y + (P[i].y - P[i - 1].y) * u};
    }
    con -= dai;
  }
  return P[P.length - 1];
};
export type ViTriHat = {x: number; y: number; s: number; k: number; dai: boolean; daDi: boolean};
/** vị trí hạt i của giai đoạn g ở giây t (đứng trong lưới, rồi qua cổng, rồi về nhà hoặc rẽ đường dài) */
export const viTriHat = (g: GiaiDoan, i: number, t: number): ViTriHat => {
  const c = Math.floor(i / g.hang);
  const r = i % g.hang;
  const slot = {x: g.x0 + c * g.buocX, y: g.y0 + r * g.buocY};
  const k = thuTuRa(g, i);
  const dai = g.dai(k);
  const te = g.te(k);
  if (t <= te) return {...slot, s: g.s, k, dai, daDi: false};
  const gy = 790 + (i % 3) * 14;
  let P: Pt[] = [slot, {x: g.cong - 70, y: gy}, {x: g.cong + 70, y: gy}];
  if (dai) {
    P = [...P, {x: g.cong + 150, y: 880}, {x: g.cong + 230, y: Y_DUONG_DAI - 4 + (i % 3) * 6}, {x: g.cong + 4600, y: Y_DUONG_DAI - 4 + (i % 3) * 6}];
  } else {
    // số hạt về nhà đứng trước k: k trừ số hạt đi đường dài có thứ tự nhỏ hơn
    let j = 0;
    for (let q = 0; q < k; q++) if (!g.dai(q)) j++;
    P = [...P, {x: g.nha - 90, y: 830}, g.oNha(j)];
  }
  const p = diemTren(P, g.v * (t - te));
  return {...p, s: g.s, k, dai, daDi: true};
};

/** Nhà đón: sáng dần từ giây `tu` (đèn cửa sổ là "mắt" của nhà) */
export const SANG_NHA_DON: Record<GiaiDoan['id'], {tu: number; toiDa: number}> = {
  lon: {tu: T3.hoiPhuc, toiDa: 1},
  tre: {tu: T3.man, toiDa: 0.85},
  be: {tu: T3.t90, toiDa: 0.5},
};
export const sangNhaDon = (id: GiaiDoan['id'], t: number) => {
  const c = SANG_NHA_DON[id];
  return 0.25 + (c.toiDa - 0.25) * smooth((t - c.tu) / 0.7);
};

/* ---------- phố (c3-4 … c3-8) ---------- */
export const NHA_PHO = [2700, 3080, 3460, 3840, 4220];
export const W_NHA = 220;
/** độ xám tối đa của gạch từng nhà (xơ gan ở MỘT SỐ nhà) và giây bắt đầu loang */
const XAM_TOI_DA = [0.88, 0.3, 0.72, 0, 0];
const XAM_TRE = [0, 2.2, 1.2, 0, 0];
export const xamNha = (i: number, t: number) => XAM_TOI_DA[i] * smooth((t - (T3.moGan + XAM_TRE[i])) / 3.4);

/** đèn tiểu của "kính lúp-đèn" ở c3-8: trượt dọc phố */
export const LAMP = {t0: T3.c38 + 0.65, t1: T3.c38 + 5.2, x0: 2330, x1: 4290};
export const xLamp = (t: number) => LAMP.x0 + (LAMP.x1 - LAMP.x0) * smooth((t - LAMP.t0) / (LAMP.t1 - LAMP.t0));
/** giây đèn đi tới x (tìm nhị phân vì xLamp tăng đơn điệu) */
export const tLampToi = (x: number) => {
  let a = LAMP.t0;
  let b = LAMP.t1;
  for (let i = 0; i < 40; i++) {
    const m = (a + b) / 2;
    if (xLamp(m) < x) a = m;
    else b = m;
  }
  return b;
};
/** hiện đèn của nhà i: cả hai cửa sổ; nhà cuối (rìa phố) có một ô cửa tối từ lúc nói "ung thư" cho tới khi đèn kính lúp tới */
export const sangPho = (i: number, t: number) => {
  const nen = 1 - 0.5 * xamNha(i, t); // nhà xám dần thì đèn mờ dần
  const tl = tLampToi(NHA_PHO[i] - 90);
  const len = smooth((t - tl) / 0.5);
  const lamLen = (v: number) => v + (1 - v) * len;
  let sang1 = nen;
  if (i === NHA_PHO.length - 1) sang1 = Math.max(0.06, nen - 0.94 * smooth((t - (T3.ungThu + 0.1)) / 0.9));
  return {sang1: lamLen(sang1), sang2: lamLen(nen)};
};

/** số trang lịch đã lật (c3-5): chậm rồi nhanh khi nói "hàng chục năm" */
export const trangLich = (t: number) => {
  const t0 = T3.imLang;
  if (t <= t0) return 0;
  return 0.75 * (Math.min(t, T3.hangChuc) - t0) + 2.3 * Math.max(0, t - T3.hangChuc);
};
export const hienLich = (t: number) => smooth((t - (T3.imLang - 1.2)) / 0.7) * (1 - smooth((t - (T3.c36 - 0.7)) / 0.6));
export const X_LICH = 3330;

/** Năm phao triệu chứng ở c3-4: giây hiện và toạ độ ngang */
export const PHAO = [
  {loai: 'met', tu: T3.met, x: 2870},
  {loai: 'chan', tu: T3.chan, x: 3060},
  {loai: 'non', tu: T3.buon, x: 3250},
  {loai: 'nuoc', tu: T3.nuoc, x: 3440},
  {loai: 'vang', tu: T3.vang, x: 3630},
] as const;
export const T_PHAO_CHIM = T3.c35 + 0.05;

/** màu chiều muộn phủ lên cảnh (đậm hơn lúc "nhiều năm" và xơ gan, ấm trở lại ở c3-8) */
export const doDamChieu = (t: number) => 0.2 + 0.12 * smooth((t - T3.c35) / 4) - 0.1 * smooth((t - T3.c38) / 1.5);
export const yMatTroi = (t: number) => 330 + 3.2 * (t - T3.dau);

/* ---------- máy quay Chương 3 ---------- */
export const KEYS3: CamKey[] = [
  [T3.dau, -700, 730, 1.45],
  [T3.bienLon, -560, 730, 1.5],
  [T3.c32 - 0.9, -540, 735, 1.45],
  [T3.c32 + 0.9, 560, 712, 1.12],
  [T3.nguyCo + 0.5, 720, 740, 1.12],
  [T3.c33 + 0.9, 860, 765, 1.15],
  [T3.t1den5 - 0.6, 1020, 760, 1.25],
  [T3.t30 + 1.8, 1290, 762, 1.2],
  [T3.soSinh - 0.2, 1790, 760, 1.25],
  [T3.t90 - 0.8, 2060, 760, 1.2],
  [T3.c34 - 0.3, 2640, 690, 1.3],
  [T3.c34 + 3.1, 2950, 700, 1.25],
  [T3.vang + 0.5, 3300, 700, 1.1],
  [T3.nhieuNam + 0.6, 3390, 690, 1.18],
  [T3.c36 - 0.1, 3430, 680, 1.36],
  [T3.moGan + 3, 3440, 664, 1.2],
  [T3.cdc, 3450, 650, 1.1],
  [T3.c37 - 0.2, 3470, 648, 0.97],
  [T3.c38 - 0.1, 3490, 650, 0.86],
  [T3.c38 + 1.25, 3320, 660, 1.03],
  [T3.c38 + 5.25, 3650, 660, 1.0],
  [T3.het, 3750, 660, 0.97],
];
export const cam3 = makeCamera(KEYS3, {troi: {px: 5, zoom: 0.004}});

/* ---------- nhãn Chương 3 (cùng nguồn cho cảnh và test; mỗi nhãn sống tối đa ~3 giây, tối đa 2 cùng lúc) ---------- */
export type KhoangChu = {id: string; tu: number; den: number};
export const NHAN3: KhoangChu[] = [
  {id: 'nguoiLon', tu: T3.bienLon, den: T3.c32 + 0.4},
  {id: 'treNho', tu: T3.bienNho, den: T3.c32 + 0.4},
  {id: 'hinhMinhHoa', tu: T3.luoi + 0.1, den: T3.soSinh + 3.2},
  {id: 'p95', tu: T3.t95, den: T3.t95 + 3.55},
  {id: 'p5', tu: T3.t5, den: T3.t5 + 1.9},
  {id: 'tre', tu: T3.t1den5, den: T3.t1den5 + 2.9},
  {id: 'soSinh', tu: T3.soSinh + 0.1, den: T3.soSinh + 3.05},
  {id: 'khongTrieuChung', tu: T3.coThe, den: T3.khiCo - 0.1},
  {id: 'nhieuNam', tu: T3.nhieuNam - 0.1, den: T3.nhieuNam + 1.8},
  {id: 'xoGan', tu: T3.xoGan - 0.1, den: T3.xoGan + 3.2},
  {id: 'tiLe', tu: T3.t15 - 0.1, den: T3.t15 + 4.1},
  {id: 'theoDoi', tu: T3.theoDoi - 0.1, den: T3.theoDoi + 2.4},
];
/** dòng nguồn CDC cố định phía trên phụ đề (28 px trở lên), không tính là nhãn */
export const NGUON_CDC = {tu: T3.cdc - 0.2, den: T3.c37 - 0.2};

/* ============================ Chương 7 ============================ */
const S7 = {
  c71: canhTheo('c7-1').batDau,
  c72: canhTheo('c7-2').batDau,
  c73: canhTheo('c7-3').batDau,
  c74: canhTheo('c7-4').batDau,
  c75: canhTheo('c7-5').batDau,
  c76: canhTheo('c7-6').batDau,
};
export const T7 = {
  ...S7,
  het: GIAY_HET_CH7,
  hai: tuKhoa('c7-1', 'hai'),
  tinhHuong: tuKhoa('c7-1', 'tình'),
  // c7-2
  thuNhat: tuKhoa('c7-2', 'thứ'),
  mau: tuKhoa('c7-2', 'máu'),
  kim: tuKhoa('c7-2', 'kim'),
  quanHe: tuKhoa('c7-2', 'quan'),
  chuaTiem: tuKhoa('c7-2', 'chưa'),
  // c7-3
  kham: tuKhoa('c7-3', 'khám'),
  gio24: tuKhoa('c7-3', '24'),
  tiem: tuKhoa('c7-3', 'tiêm'),
  khangThe: tuKhoa('c7-3', 'kháng'),
  ngan: tuKhoa('c7-3', 'ngăn'),
  // c7-4
  thuHai: tuKhoa('c7-4', 'thứ'),
  daMang: tuKhoa('c7-4', 'khi'),
  neu: tuKhoa('c7-4', 'nếu'),
  vang: tuKhoa('c7-4', 'vàng'),
  bung: tuKhoa('c7-4', 'bụng'),
  lu: tuKhoa('c7-4', 'lú'),
  non: tuKhoa('c7-4', 'nôn'),
  dung: tuKhoa('c7-4', 'đừng'),
  // c7-5
  den: tuKhoa('c7-5', 'đến'),
  coSo: tuKhoa('c7-5', 'cơ'),
  goi: tuKhoa('c7-5', 'gọi'),
  so115: tuKhoa('c7-5', '115'),
  // c7-6
  xetNghiem: tuKhoa('c7-6', 'xét'),
  tiem6: tuKhoa('c7-6', 'tiêm'),
  met: tuKhoa('c7-6', 'mệt'),
  chan: tuKhoa('c7-6', 'chán'),
  vang6: tuKhoa('c7-6', 'vàng'),
  nuoc: tuKhoa('c7-6', 'nước'),
  hay: tuKhoa('c7-6', 'hãy'),
  hoi: tuKhoa('c7-6', 'hỏi'),
};

/** Nhãn Chương 7: bốn nhãn dấu hiệu nặng ở c7-4 hiện RIÊNG TỪNG CÁI (mỗi cái nhường chỗ ngay khi cái kế bắt đầu) */
export const NHAN7: KhoangChu[] = [
  {id: 'haiTinhHuong', tu: T7.hai - 0.1, den: T7.c72 - 0.15},
  {id: 'chip1', tu: T7.thuNhat, den: T7.c74 - 0.15},
  {id: 'gio24', tu: T7.gio24 - 0.05, den: T7.c74 - 0.15},
  {id: 'chip2', tu: T7.daMang - 0.05, den: T7.c75 - 0.3},
  {id: 'vangDa', tu: T7.vang - 0.05, den: T7.bung - 0.05},
  {id: 'bungChuong', tu: T7.bung - 0.05, den: T7.lu - 0.05},
  {id: 'luLan', tu: T7.lu - 0.05, den: T7.non - 0.05},
  {id: 'raMau', tu: T7.non - 0.05, den: T7.c75 - 0.3},
  {id: 'denCoSo', tu: T7.den, den: T7.goi + 0.4},
  {id: 'so115', tu: T7.so115 - 0.1, den: T7.c76 - 0.15},
  {id: 'hoiBacSi', tu: T7.hoi - 0.05, den: T7.het},
];

/** Máy quay Chương 7: gần như đứng, trôi 1-2% */
export const HOME7: Pt = {x: 960, y: 540};
export const KEYS7: CamKey[] = [
  [GIAY_DAU_CH7, 960, 540, 1.0],
  [T7.c73, 968, 538, 1.007],
  [T7.c74, 974, 534, 1.013],
  [T7.c75, 966, 538, 1.016],
  [T7.c76, 954, 542, 1.011],
  [GIAY_HET_CH7, 948, 544, 1.018],
];
export const cam7 = makeCamera(KEYS7, {troi: {px: 2.5, zoom: 0.002}});

/** độ hiện của một vật trong [tu, den] (vào nảy do cảnh lo, ra mờ 0,4 s); den = Infinity thì ở lại */
export const gianHien = (t: number, tu: number, den = Infinity) => (t < tu ? 0 : 1 - smooth((t - (den - 0.4)) / 0.4));
/** nhịp đèn cảnh báo nhấp nháy mềm 0..1 */
export const nhipDen = (t: number) => 0.5 + 0.5 * Math.sin(t * 5.2);
