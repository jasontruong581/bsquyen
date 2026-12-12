/* Mốc, máy quay, nhãn và hàm trạng thái thuần của khe C V024 (Chương 3 "Cơ chế" và Chương 7 "Khi nào cần đi khám hoặc cấp cứu").
   Mọi giây là giây TUYỆT ĐỐI trong video, lấy từ lời đọc qua tuKhoa (không đặt tay). Không React: có test (ch-c-moc.test.ts).
   Chương 3: một con phố chiều muộn trải dài theo trục x (toạ độ thế giới, chân nhà y = 700), bốn đoạn từ trái sang phải ứng với bốn mức (mức 1 mỡ, 2 viêm, 3 xơ hoá, 4 xơ gan); máy quay trượt dọc phố theo lời.
   Chương 7: bảng thông tin, máy quay gần đứng (trôi 1-2%). */
import {makeCamera, smooth, type CamKey, type Pt} from '../../src/dai/the-gioi/the-gioi-math';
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
  c38Het: canhTheo('c3-8').ketThuc,
  // c3-1
  bon: tuKhoa('c3-1', 'bốn'),
  nang: tuKhoa('c3-1', 'nặng'),
  // c3-2: mức một
  muc1: tuKhoa('c3-2', 1),
  nhe: tuKhoa('c3-2', 'nhẹ'),
  // c3-3: mức hai
  muc2: tuKhoa('c3-3', 1),
  viem: tuKhoa('c3-3', 'viêm'),
  mash: tuKhoa('c3-3', 'MASH'),
  nash: tuKhoa('c3-3', 'NASH'),
  // c3-4: mức ba
  muc3: tuKhoa('c3-4', 1),
  xoHoa: tuKhoa('c3-4', 'xơ'),
  moGan: tuKhoa('c3-4', 'mô'),
  moSeo: tuKhoa('c3-4', 'mô', 1),
  // c3-5: mức bốn (NGHIÊM)
  muc4: tuKhoa('c3-5', 1),
  xoGan: tuKhoa('c3-5', 'xơ'),
  seoNhieu: tuKhoa('c3-5', 'sẹo'),
  khoLamViec: tuKhoa('c3-5', 'khó'),
  // c3-6: nhiều năm
  nhieuNam: tuKhoa('c3-6', 'nhiều'),
  hangChuc: tuKhoa('c3-6', 'hàng'),
  dungO: tuKhoa('c3-6', 'dừng'),
  // c3-7: tin tốt
  tinTot: tuKhoa('c3-7', 'Tin'),
  giamCan: tuKhoa('c3-7', 'giảm'),
  troVe: tuKhoa('c3-7', 'trở'),
  chiCon: tuKhoa('c3-7', 'chỉ'),
  // c3-8: bốn vấn đề chuyển hoá, chăm sóc cả cơ thể
  duong: tuKhoa('c3-8', 'tiểu'),
  huyetAp: tuKhoa('c3-8', 'huyết'),
  moMau: tuKhoa('c3-8', 20),
  tim: tuKhoa('c3-8', 'tim'),
  cham: tuKhoa('c3-8', 'Chăm'),
  caCoThe: tuKhoa('c3-8', 'cả'),
};

/* ---------- toạ độ thế giới Chương 3 ---------- */
export const GY = 700; // chân nhà
export const HOME3: Pt = {x: 1300, y: 700};
export const W_NHA = 200;
/** Mười nhà của phố: x là giữa nhà (kho mỡ nằm lệch ~0,92 w sang phải); sec = đoạn phố 1..4 (cũng là mức của nhà). Đoạn 1 có nhiều nhà nhất: "phần lớn dừng ở mức nhẹ" (c3-6). */
export const NHA_PHO: {x: number; sec: 1 | 2 | 3 | 4}[] = [
  {x: -860, sec: 1},
  {x: -430, sec: 1},
  {x: 0, sec: 1},
  {x: 430, sec: 1},
  {x: 960, sec: 2},
  {x: 1390, sec: 2},
  {x: 1920, sec: 3},
  {x: 2350, sec: 3},
  {x: 2880, sec: 4},
  {x: 3310, sec: 4},
];

/** Mức (1..4, liên tục) của nhà i ở giây t: mỗi nhà đứng ở mức của đoạn phố mình; ở c3-7 hai nhà đoạn 2 trở về mức 1 (giảm cân). */
export const mucNha = (i: number, t: number) => {
  const sec = NHA_PHO[i].sec;
  if (sec !== 2) return sec;
  return 2 - smooth((t - T3.giamCan) / 2.4);
};

/** Một sợi chỉ xám chằng giữa hai điểm (toạ độ thế giới) và giây bắt đầu chằng, thời gian chằng (s) */
export type SoiPho = {x1: number; y1: number; x2: number; y2: number; tu: number; dai: number; chung: number};
const EAVE = 562; // mép mái
const APEX = 470; // đỉnh mái
export const SOI_PHO: SoiPho[] = [
  // đoạn 3 (mức ba): vài sợi mảnh giữa các nhà, chằng khi nói "xơ hoá", "mô gan dần bị thay bằng mô sẹo"
  {x1: 1508, y1: EAVE, x2: 1802, y2: EAVE, tu: T3.xoHoa, dai: 1.3, chung: 0.12},
  {x1: 2038, y1: EAVE, x2: 2232, y2: EAVE, tu: T3.xoHoa + 0.5, dai: 1.2, chung: 0.12},
  {x1: 1920, y1: APEX, x2: 2350, y2: APEX, tu: T3.moGan, dai: 1.5, chung: 0.1},
  // đoạn 4 (mức bốn): nhiều sợi hơn, chằng dày khi nói "sẹo nhiều"
  {x1: 2468, y1: EAVE, x2: 2762, y2: EAVE, tu: T3.muc4 + 0.2, dai: 1.2, chung: 0.12},
  {x1: 2350, y1: APEX, x2: 2880, y2: APEX, tu: T3.xoGan, dai: 1.6, chung: 0.1},
  {x1: 2998, y1: EAVE, x2: 3192, y2: EAVE, tu: T3.xoGan + 0.6, dai: 1.2, chung: 0.12},
  {x1: 2880, y1: APEX, x2: 3310, y2: APEX, tu: T3.seoNhieu - 0.5, dai: 1.5, chung: 0.1},
  {x1: 3064, y1: 640, x2: 3210, y2: 650, tu: T3.seoNhieu, dai: 1.2, chung: 0.14},
  {x1: 2448, y1: 600, x2: 2782, y2: 612, tu: T3.seoNhieu + 0.5, dai: 1.3, chung: 0.14},
];

/** Gạch xám rời nằm trên mặt đường (toạ độ thế giới): đoạn 3 vài viên, đoạn 4 nhiều */
export const GACH_ROI: {x: number; y: number; sec: 3 | 4; k: number}[] = [
  ...[1860, 1990, 2270, 2420].map((x, i) => ({x, y: 712 + (i % 2) * 16, sec: 3 as const, k: i})),
  ...[2820, 2900, 2970, 3080, 3180, 3250, 3360, 3430, 2700, 3520].map((x, i) => ({x, y: 710 + (i % 3) * 14, sec: 4 as const, k: i + 7})),
];

/** Mức tối đa của thanh bốn mức (số ô sáng) ở giây t; lẻ = ô đang sáng dần */
export const sangThanh = (t: number) => {
  const len = (tu: number) => smooth((t - tu) / 0.7);
  let s = len(T3.muc1) + len(T3.muc2) + len(T3.muc3) + len(T3.muc4);
  // c3-7: ô 4 và 3 nhường, rồi ô 2 mờ về ô 1 (tin tốt)
  const lui = smooth((t - T3.tinTot) / 0.9) * 2 + smooth((t - T3.giamCan) / 1.6) * 1;
  s = Math.max(1, s - lui);
  return s;
};
/** Mũi tên cong ngược 2 → 1 trên thanh (0..1) */
export const nguocThanh = (t: number) => smooth((t - T3.giamCan) / 1.2);
/** Cột mốc nhỏ dưới thanh ở c3-6: nhích rất chậm từ ô 1 (0) tới 0,3; undefined khi không hiện */
export const mocThanh = (t: number): number | undefined => (t >= T3.c36 + 0.5 && t < T3.c37 - 0.1 ? 0.04 + 0.26 * smooth((t - T3.c36) / (T3.c37 - T3.c36)) : undefined);

/** Độ phủ tông kem trầm be xám (0..1) ở c3-5 (mức bốn): vào ở cuối c3-4, giữ hết lời c3-5, trả lại ở nửa đầu c3-6 */
export const tongTram = (t: number) => smooth((t - (T3.c35 - 0.5)) / 1.4) * (1 - smooth((t - (T3.c36 + 1.4)) / 1.6));
/** Quầng chiều muộn ấm (0..1): đậm nhẹ suốt chương, nhạt đi ở mức bốn (không cam đậm), ấm lại ở c3-7 */
export const doAmChieu = (t: number) => 1 - 0.6 * tongTram(t);
/** Mặt trời chìm dần */
export const yMatTroi = (t: number) => 500 + 2.4 * (t - T3.dau);

/** Lịch ở c3-6 (HUD trên không): số trang đã lật, chậm rồi nhanh hơn khi nói "hàng chục năm" */
export const trangLich = (t: number) => {
  const t0 = T3.nhieuNam - 0.6;
  if (t <= t0) return 0;
  return 0.7 * (Math.min(t, T3.hangChuc) - t0) + 1.9 * Math.max(0, t - T3.hangChuc);
};
export const hienLich = (t: number) => smooth((t - (T3.c36 + 1.0)) / 0.6) * (1 - smooth((t - (T3.c37 - 0.5)) / 0.5));

/** Tấm phủ kem của c3-8 (lá gan ở giữa, bốn biểu tượng): phố mờ đi sau tấm kem */
export const kemC38 = (t: number) => smooth((t - (T3.c38 - 0.45)) / 0.7);

/** Bốn biểu tượng của c3-8: toạ độ màn hình (đáy), giây hiện, giây tắt nhãn */
export const BIEU_TUONG_C38 = [
  {id: 'duong', x: 500, y: 520, tu: T3.duong, nhanDen: T3.huyetAp + 0.8},
  {id: 'huyetAp', x: 1420, y: 440, tu: T3.huyetAp, nhanDen: T3.tim - 0.05},
  {id: 'moMau', x: 500, y: 780, tu: T3.moMau, nhanDen: T3.cham + 0.35},
  {id: 'tim', x: 1420, y: 780, tu: T3.tim, nhanDen: T3.cham + 1.5},
] as const;

/* ---------- máy quay Chương 3 ---------- */
export const KEYS3: CamKey[] = [
  [T3.dau, -620, 520, 1.3],
  [T3.bon, -330, 520, 1.2],
  [T3.c32 - 0.2, -90, 520, 1.15],
  [T3.c32 + 3.4, 240, 520, 1.15],
  [T3.muc2 - 1.2, 330, 520, 1.15],
  [T3.muc2 + 1.4, 1180, 520, 1.15],
  [T3.mash + 0.5, 1400, 520, 1.15],
  [T3.c34 + 0.6, 1490, 520, 1.15],
  [T3.xoHoa + 0.1, 2230, 520, 1.15],
  [T3.moGan + 0.2, 2300, 520, 1.15],
  [T3.c35 - 0.4, 2430, 520, 1.15],
  [T3.c35 + 0.9, 3140, 520, 1.15],
  [T3.c35 + 4.6, 3180, 530, 1.05],
  [T3.c36 - 0.1, 3200, 540, 0.96],
  [T3.c36 + 3.4, 1700, 560, 0.4],
  [T3.c37 - 0.2, 1250, 560, 0.47],
  [T3.giamCan + 1.4, 820, 540, 0.8],
  [T3.c38 - 0.1, 700, 540, 0.9],
  [T3.het, 1300, 540, 0.86],
];
export const cam3 = makeCamera(KEYS3, {troi: {px: 5, zoom: 0.004}});

/* ---------- nhãn Chương 3 (cùng nguồn cho cảnh và test; tối đa 2 cùng lúc) ---------- */
export type KhoangChu = {id: string; tu: number; den: number};
export const NHAN3: KhoangChu[] = [
  {id: 'muc1', tu: T3.muc1, den: T3.c33 - 0.5},
  {id: 'muc2', tu: T3.muc2, den: T3.mash - 0.3},
  {id: 'mash', tu: T3.mash, den: T3.c34 - 0.2},
  {id: 'muc3', tu: T3.muc3, den: T3.c35 - 0.3},
  {id: 'muc4', tu: T3.xoGan - 0.1, den: T3.c36 - 0.3},
  {id: 'nhieuNam', tu: T3.nhieuNam - 0.1, den: T3.c37 - 0.25},
  {id: 'giamCan', tu: T3.giamCan - 0.1, den: T3.c38 - 0.45},
  {id: 'duong', tu: T3.duong - 0.05, den: T3.huyetAp + 0.8},
  {id: 'huyetAp', tu: T3.huyetAp - 0.05, den: T3.tim - 0.05},
  {id: 'moMau', tu: T3.moMau - 0.05, den: T3.cham + 0.35},
  {id: 'tim', tu: T3.tim - 0.05, den: T3.cham + 1.5},
];
/** dòng nguồn NIDDK cố định phía trên phụ đề (28 px trở lên), không tính là nhãn */
export const NGUON_NIDDK = {tu: T3.giamCan - 0.1, den: T3.c38 - 0.5};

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
  // c7-2: đã chẩn đoán xơ gan
  thuNhat: tuKhoa('c7-2', 'thứ'),
  xoGan: tuKhoa('c7-2', 'xơ'),
  theoDoi: tuKhoa('c7-2', 'theo'),
  dinhKy: tuKhoa('c7-2', 'định'),
  tamSoat: tuKhoa('c7-2', 'tầm'),
  phatHien: tuKhoa('c7-2', 'phát'),
  som: tuKhoa('c7-2', 'sớm'),
  // c7-3: bốn dấu hiệu cấp cứu
  neu: tuKhoa('c7-3', 'Nếu'),
  vangDa: tuKhoa('c7-3', 'vàng'),
  bung: tuKhoa('c7-3', 'bụng'),
  lu: tuKhoa('c7-3', 'lú'),
  non: tuKhoa('c7-3', 'nôn'),
  phanDen: tuKhoa('c7-3', 'phân'),
  dung: tuKhoa('c7-3', 'đừng'),
  // c7-4: đến cơ sở y tế, 115
  den: tuKhoa('c7-4', 'đến'),
  neuNang: tuKhoa('c7-4', 'nếu'),
  goi: tuKhoa('c7-4', 'gọi'),
  so115: tuKhoa('c7-4', '115'),
  // c7-5: chưa từng kiểm tra gan
  thuHai: tuKhoa('c7-5', 'thứ'),
  tieuDuong: tuKhoa('c7-5', 'tiểu'),
  beoBung: tuKhoa('c7-5', 'béo'),
  moMau: tuKhoa('c7-5', 'mỡ'),
  huyetAp: tuKhoa('c7-5', 'huyết'),
  menGan: tuKhoa('c7-5', 'men'),
  hoi5: tuKhoa('c7-5', 'hỏi'),
  // c7-6: mệt, tức bụng, hỏi bác sĩ
  met: tuKhoa('c7-6', 'mệt'),
  tuc: tuKhoa('c7-6', 'tức'),
  hay: tuKhoa('c7-6', 'hãy'),
  hoi6: tuKhoa('c7-6', 'hỏi'),
  dauHieu: tuKhoa('c7-6', 'Dấu'),
};

/** Nhãn Chương 7: bốn dấu hiệu nặng ở c7-3 hiện RIÊNG TỪNG CÁI (mỗi cái nhường chỗ ngay khi cái kế bắt đầu) */
export const NHAN7: KhoangChu[] = [
  {id: 'haiTinhHuong', tu: T7.hai - 0.1, den: T7.c72 - 0.15},
  {id: 'chip1', tu: T7.thuNhat, den: T7.c74 - 0.15},
  {id: 'theoDoi', tu: T7.theoDoi - 0.05, den: T7.tamSoat - 0.1},
  {id: 'tamSoat', tu: T7.tamSoat - 0.05, den: T7.phatHien + 1.6},
  {id: 'vangDa', tu: T7.vangDa - 0.05, den: T7.bung - 0.05},
  {id: 'bungChuong', tu: T7.bung - 0.05, den: T7.lu - 0.05},
  {id: 'luLan', tu: T7.lu - 0.05, den: T7.non - 0.05},
  {id: 'raMau', tu: T7.non - 0.05, den: T7.dung + 0.1},
  {id: 'so115', tu: T7.goi - 0.05, den: T7.c75 - 0.12},
  {id: 'chip2', tu: T7.thuHai, den: T7.c76 - 0.3},
  {id: 'hoiBacSi5', tu: T7.hoi5 - 0.05, den: T7.c76 - 0.2},
  {id: 'hoiBacSi', tu: T7.hoi6 - 0.05, den: T7.het},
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
