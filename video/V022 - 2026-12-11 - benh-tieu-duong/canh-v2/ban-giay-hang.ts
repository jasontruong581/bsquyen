/* Hằng số của "Bàn giấy lịch sử" (thế giới B của hướng hình v2): bố cục toạ độ thế giới (lớp chủ thể, px ở độ phóng 1) và các mốc giây.
   Mốc giây lấy từ T (theo lời đọc, ../canh/moc.ts); chỉ cộng độ trễ nhỏ, không đặt tay giây tuyệt đối trừ các điểm nối đã ghi rõ. */
import {T} from '../canh/moc';

/** Khung 1245 (giây 41,5): máy quay đặt đúng HOME thì mọi lớp thị sai trùng nhau, tờ giấy con phố nằm chính giữa */
export const GIAY_BAT_DAU = 41.5;
export const HOME = {x: 960, y: 540};

/* ---------- bố cục (toạ độ thế giới) ---------- */
/** Tờ giấy con phố (điểm nối với "Phố tế bào"): khớp khung cuối của phần phố: 1500x844, góc trái-trên (210,118) */
export const TO_PHO = {x: 960, y: 540, w: 1500, h: 844};
/** Ảnh in Banting và Best: tờ ảnh 470x700, ảnh 420x585 (đúng tỉ lệ 1000x1392) */
export const ANH_IN = {x: 2800, y: 540, w: 470, h: 700, goc: -1.5, le: 25, leTren: 20, aw: 420, ah: 585};
/** Vị trí các điểm trong ảnh (toạ độ thế giới, bỏ qua độ nghiêng 1,5 độ), theo ảnh gốc: mặt trái, mặt phải, chú chó */
const goc = {x: ANH_IN.x - ANH_IN.w / 2 + ANH_IN.le, y: ANH_IN.y - ANH_IN.h / 2 + ANH_IN.leTren};
export const TRONG_ANH = {
  matTrai: {x: goc.x + 0.245 * ANH_IN.aw, y: goc.y + 0.135 * ANH_IN.ah},
  matPhai: {x: goc.x + 0.69 * ANH_IN.aw, y: goc.y + 0.115 * ANH_IN.ah},
  cho: {x: goc.x + 0.5 * ANH_IN.aw, y: goc.y + 0.78 * ANH_IN.ah},
};
export const BIEN_MACLEOD = {x: 3720, y: 300, w: 600, h: 200, goc: 1.2};
export const BO_LOC = {x: 4400, yDay: 905}; // x tâm phễu = x + 30
export const LICH = {x: 6350, y: 400, w: 360, h: 480};
export const BIEU_DO = {x: 7050, y: 520, w: 700, h: 520};
export const GIUONG = {x: 5900, y: 1120, w: 1100, h: 720};
export const KHAY = {x: 6900, y: 1150, w: 520, h: 300};
/** Chỗ lọ trong dừng ở trong khay */
export const LO_TRONG_O_KHAY = {x: 6840, y: 1205};

/* ---------- mốc ---------- */
export const MO = {
  chuong: [GIAY_BAT_DAU + 0.25, GIAY_BAT_DAU + 2.75] as const, // ruy băng "Chương 2 · Lịch sử" ~2,5 s
  macleod: T.giao,
  banting: T.frederick,
  best: T.charles,
  cho: T.dogs,
  collip: T.james,
  boLoc: T.doctor + 0.1, // bắt đầu vẽ bộ bình lọc
  loTruot: [55.0, 56.4] as const, // lọ trong trượt sang phải, máy quay đi theo
  ngay11: T.d11,
  leonard: T.leonard,
  boBe: 57.2, // bắt đầu vẽ hình giường bệnh
  xeLich: [65.95, 66.85] as const, // các tờ lịch bay
  ngay23: T.d23,
  loVaoKhay: [67.3, T.better] as const,
  anCua: T.normal, // ô cửa sổ trong hình vẽ sáng đèn
  ketThuc: T.end8,
};

/** Cửa sổ sống của các nhãn viết tay (dùng để đếm nhãn đồng thời và vẽ) */
export const NHAN = {
  toronto: {tu: T.year21 + 0.8, den: T.year21 + 3.2},
  banting: {tu: T.frederick, den: T.frederick + 3.0},
  best: {tu: T.charles, den: T.charles + 2.4},
  collip: {tu: T.james, den: T.james + 2.6},
  leonard: {tu: T.leonard, den: T.leonard + 3.6},
  loTot: {tu: T.better, den: T.better + 2.4},
  chip1: {tu: T.normal, den: T.end8 + 0.35},
  chip2: {tu: T.ketone - 0.05, den: T.end8 + 0.35},
};
