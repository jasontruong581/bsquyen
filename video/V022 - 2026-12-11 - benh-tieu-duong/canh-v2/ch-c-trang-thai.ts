/* Mốc, máy quay và trạng thái thuần (không React) của Chương 3 "Cơ chế" (khe C). Mọi giây là giây TUYỆT ĐỐI trong video, lấy từ lời đọc (tuKhoa), không đặt tay,
   trừ độ trễ nhỏ so với chữ khoá. Có test: ch-c-trang-thai.test.ts. */
import {bezierAngle, bezierAt, clamp01, lerp, makeCamera, smooth, type Cam, type CamKey, type Pt} from '../../src/dai/the-gioi';
import {popScale} from '../../src/dai/flat-math';
import {BEZ_MANG, KEY_Y, O_KHOA} from './the-gioi-pho';
import {canh, tuKhoa} from './moc-day-du';
import {LO_X, R_KINH, type TrangThaiGian} from './ch-c-vat';
import {TAM_PHO} from './ch-c-ban-do';

const giay = (id: string) => canh.find((c) => c.id === id)!.batDau;
const cuoi = (id: string) => canh.find((c) => c.id === id)!.hetCanh;

/* ---------- mốc ---------- */
export const T3 = {
  dau: giay('c3-1'),
  het: cuoi('c3-8'),
  mienDich: tuKhoa('c3-1', 'miễn'),
  phaHuy: tuKhoa('c3-1', 'phá'),
  beta: tuKhoa('c3-1', 'tế'),
  khongCon: tuKhoa('c3-2', 'còn'),
  c32: giay('c3-2'),
  c33: giay('c3-3'),
  c34: giay('c3-4'),
  c35: giay('c3-5'),
  c36: giay('c3-6'),
  c37: giay('c3-7'),
  c38: giay('c3-8'),
  khang: tuKhoa('c3-3', 'kháng'),
  tuyLamNhieu: tuKhoa('c3-4', 'làm'),
  khongKip: tuKhoa('c3-4', 'không'),
  duongTang: tuKhoa('c3-4', 'đường'),
  nhieuNam: tuKhoa('c3-5', 'nhiều', 0),
  khiCoTrieuChung: tuKhoa('c3-6', 'Khi'),
  tieuNhieu: tuKhoa('c3-6', 'tiểu'),
  khat: tuKhoa('c3-6', 'khát'),
  met: tuKhoa('c3-6', 'mệt'),
  mo: tuKhoa('c3-6', 'mờ'),
  sut: tuKhoa('c3-6', 'sụt'),
  thuong: tuKhoa('c3-6', 'vết'),
  banDo: tuKhoa('c3-7', 'Vì', 1),
  machNho: tuKhoa('c3-7', 'nhỏ'),
  mat: tuKhoa('c3-7', 'mắt,'),
  than: tuKhoa('c3-7', 'thận'),
  chan: tuKhoa('c3-7', 'chân'),
  thaiKy: tuKhoa('c3-8', 'thai'),
  nguyCo: tuKhoa('c3-8', 'nguy'),
  type2: tuKhoa('c3-8', 'type'),
  vaSau: tuKhoa('c3-8', 'về'),
};

/* ---------- gian đúc chìa nhìn qua kính xưởng (toạ độ kính: tâm (0,0), gốc toạ độ thế giới KINH) ---------- */
export const KINH: Pt = {x: 440, y: 250};
const HET_KIEU1 = T3.c33 - 0.2; // từ đây gian chuyển sang trạng thái type 2 (ngoài khung nhìn)
/** các giây dán niêm phong ba lò đầu theo lời "phá huỷ", lò thứ tư khi "không còn insulin" */
export const T_NIEM = [T3.phaHuy + 0.34, T3.phaHuy + 0.78, T3.phaHuy + 1.22, T3.khongCon + 0.15];
const V_BANG = 110; // px/s
const CHU_KY_CHIA = 3.0;
const X_VAO_LINH = 380;
const V_LINH = 250;
/** giây lính i bắt đầu bước vào kính, để tới trước lò i khoảng 0,45 s trước khi dán */
export const T_VAO_LINH = LO_X.map((x, i) => T_NIEM[i] - 0.45 - (X_VAO_LINH - x) / V_LINH);
/** thời gian băng chuyền chạy hiệu dụng: sau khi lò cuối bị niêm phong thì giảm tốc rồi dừng */
const tHieuDung = (t: number) => {
  const a = T_NIEM[3];
  return t < a ? t : a + (1 - Math.exp(-(t - a) * 2.5)) / 2.5;
};

/** giây chìa ra khỏi lò i ở kiểu 1 (đã bị niêm phong thì thôi) và kiểu 2 (tăng ca rồi thưa dần) */
const emitKieu1 = (i: number) => {
  const r: number[] = [];
  for (let e = 144 + 0.7 * i; e < T_NIEM[i] - 0.15; e += CHU_KY_CHIA) r.push(e);
  return r;
};
const emitKieu2 = (i: number) => {
  const r: number[] = [];
  for (let k = 0; k < 4; k++) r.push(T3.c34 + 0.15 + 0.2 * i + 0.8 * k); // tăng ca
  r.push(T3.khongKip + 0.7 + 0.3 * i, T3.khongKip + 3.0 + 0.4 * i); // thưa dần
  return r;
};
const EMIT1 = LO_X.map((_, i) => emitKieu1(i));
const EMIT2 = LO_X.map((_, i) => emitKieu2(i));

const hoatKieu2 = (t: number) => (t < T3.khongKip ? 1 : 1 - 0.7 * smooth((t - T3.khongKip) / 2.2));
export const trangThaiGian = (t: number): TrangThaiGian => {
  const kieu1 = t < HET_KIEU1;
  const te = kieu1 ? tHieuDung(t) : t;
  const emit = kieu1 ? EMIT1 : EMIT2;
  const lo = LO_X.map((_, i) => {
    if (kieu1) {
      const s = T_NIEM[i];
      return {hoat: t < s ? 1 : 1 - 0.92 * smooth((t - s) / 0.5), niemT: t - s};
    }
    return {hoat: hoatKieu2(t), niemT: -1};
  });
  const chia: {x: number; op: number}[] = [];
  const v = kieu1 ? V_BANG : V_BANG * 1.15;
  LO_X.forEach((x0, i) => {
    for (const e of emit[i]) {
      if (t < e) continue;
      const tt = kieu1 ? te : t;
      const x = x0 + 14 + v * (tt - e);
      if (x > R_KINH + 40) continue;
      chia.push({x, op: smooth((t - e) / 0.3)});
    }
  });
  const linh = LO_X.map((xl, i) => {
    if (!kieu1) return {x: xl, di: false, nhin: {x: 0, y: -0.4}, nham: 0, nghieng: 0, hien: 0};
    const t0 = T_VAO_LINH[i];
    const tToi = T_NIEM[i] - 0.45;
    const di = t >= t0 && t < tToi;
    const x = t < t0 ? X_VAO_LINH : t < tToi ? lerp(X_VAO_LINH, xl, (t - t0) / (tToi - t0)) : xl;
    const sauDan = clamp01((t - T_NIEM[i]) / 0.6);
    return {
      x,
      di,
      nhin: sauDan > 0 ? {x: 0.1, y: -0.8} : {x: -1, y: 0.1},
      nham: 0.25 * sauDan,
      nghieng: 5 * sauDan * Math.sin(t * 1.3 + i),
      hien: t >= t0 ? 1 : 0,
    };
  });
  return {lo, linh, chia, bang: V_BANG * te, bangChay: te < T_NIEM[3] + 0.38};
};
/** mức làm việc của xưởng (0..1+) theo thời gian: dùng cho khói, bánh răng, chìa trong cửa sổ */
export const nhipXuong = (t: number) => {
  if (t < HET_KIEU1) {
    const act = LO_X.reduce((n, _, i) => n + (t < T_NIEM[i] ? 1 : 1 - 0.92 * smooth((t - T_NIEM[i]) / 0.5)), 0) / LO_X.length;
    return 0.06 + 0.94 * act;
  }
  if (t < T3.c34) return 1;
  if (t < T3.khongKip) return 1 + 0.9 * smooth((t - T3.tuyLamNhieu) / 0.9);
  return lerp(1.9, 0.45, smooth((t - T3.khongKip) / 2.4));
};

/* ---------- các chìa (toạ độ thế giới phố) ---------- */
export type Pose = {x: number; y: number; goc: number; s: number; op: number};
const HOLE_HOP = {x: 2175, y: 702};
export const BOX = {x: 2000, y: 680};
export const LO_HOP = {x: 2175, y: 702};
export const X_NHAN_LOCK = O_KHOA.x - 90;
/** chìa từ hộp ngoài: ló lên khỏi nắp hộp, bay vòng qua, rơi vào lỗ ở thành mạch, trôi tới ổ khoá, vặn rồi tan. dt = giây từ lúc ló. Trả [pose, giây tới ổ khoá] */
export const poseChiaHop = (dt: number): Pose | null => {
  if (dt < 0) return null;
  const S = 0.8;
  if (dt < 0.4) {
    const e = smooth(dt / 0.4);
    return {x: BOX.x, y: lerp(510, 420, e), goc: lerp(-60, -40, e), s: Math.min(1.05, popScale(dt)) * S, op: 1};
  }
  if (dt < 1.2) {
    const e = smooth((dt - 0.4) / 0.8);
    return {x: lerp(BOX.x, HOLE_HOP.x, e), y: lerp(420, 590, e * e) - 70 * Math.sin(Math.PI * e), goc: lerp(-40, 70, e), s: S, op: 1};
  }
  if (dt < 1.5) {
    const e = smooth((dt - 1.2) / 0.3);
    return {x: HOLE_HOP.x + 6 * e, y: lerp(590, KEY_Y, e), goc: lerp(70, 0, e) + 40 * Math.sin(Math.PI * e), s: S, op: 1};
  }
  if (dt < 2.4) {
    const e = 1 - Math.pow(1 - (dt - 1.5) / 0.9, 1.7);
    return {x: lerp(HOLE_HOP.x + 6, X_NHAN_LOCK, e), y: KEY_Y + 3 * Math.sin(dt * 2.2), goc: 0, s: S, op: 1};
  }
  if (dt < 2.9) {
    const e = smooth((dt - 2.4) / 0.4);
    return {x: X_NHAN_LOCK, y: KEY_Y, goc: 50 * e, s: S, op: 1 - smooth((dt - 2.55) / 0.35)};
  }
  return null;
};
export const T_DEN_O = 2.4;

/** chìa thử ổ rỉ (type 2): tới ổ, đầu răng đẩy vào, rung, không vặn, lùi ra rồi mờ. t0 = giây bắt đầu trôi tới */
export const poseChiaThu = (t: number, t0: number, o: {x: number; y: number; s: number} = {x: X_NHAN_LOCK, y: KEY_Y, s: 0.95}): Pose | null => {
  const dt = t - t0;
  if (dt < 0) return null;
  const x0 = o.x - 330 * o.s;
  if (dt < 1.1) {
    const e = 1 - Math.pow(1 - dt / 1.1, 1.8);
    return {x: lerp(x0, o.x, e), y: o.y + 3 * Math.sin(dt * 2.2), goc: 0, s: o.s, op: smooth(dt / 0.3)};
  }
  const a = dt - 1.1;
  const rung = Math.exp(-a * 0.9);
  const lui = smooth((a - 1.5) / 0.7);
  const op = 1 - smooth((a - 1.9) / 0.6);
  return op <= 0 ? null : {x: o.x - 8 * o.s * Math.abs(Math.sin(a * 7)) * rung - 90 * o.s * lui, y: o.y, goc: 14 * Math.sin(a * 11) * rung, s: o.s, op};
};

/** chìa trượt xuống máng từ hộc xưởng: pop ở miệng hộc, trượt, rơi vào lòng mạch, trôi sang phải rồi mờ. dt = giây từ lúc ló */
export const poseChiaMang = (dt: number): Pose | null => {
  if (dt < 0) return null;
  const A = BEZ_MANG[0];
  const B = BEZ_MANG[3];
  const POP = 0.3;
  const DUR = 1.1;
  const ROI = 0.35;
  if (dt < POP) return {x: A.x, y: A.y + 3 * Math.sin(dt * 3), goc: bezierAngle(BEZ_MANG, 0), s: Math.min(1, popScale(dt)) * 0.8, op: 1};
  const d = dt - POP;
  if (d < DUR) {
    const u = Math.pow(d / DUR, 1.7);
    const p = bezierAt(BEZ_MANG, u);
    return {...p, goc: bezierAngle(BEZ_MANG, u), s: 0.8, op: 1};
  }
  const r = d - DUR;
  if (r < ROI) {
    const e = smooth(r / ROI);
    return {x: B.x + 40 * e, y: B.y + (KEY_Y - B.y) * e, goc: bezierAngle(BEZ_MANG, 1) * (1 - e) + 90 * Math.sin(Math.PI * e), s: 0.8, op: 1};
  }
  const f = r - ROI;
  const x = B.x + 40 + 230 * (1 - Math.pow(1 - clamp01(f / 2.0), 1.6));
  return {x, y: KEY_Y + 3 * Math.sin(f * 2.2), goc: 0, s: 0.8, op: 1 - smooth((f - 1.2) / 0.8)};
};
/** giây ló chìa trên máng ở c3-4 (tăng ca rồi thưa dần) */
export const T_CHIA_MANG = [0, 1, 2, 3, 4].map((k) => T3.c34 + 0.35 + 0.34 * k).concat([T3.khongKip + 0.6, T3.khongKip + 2.2]);

/* ---------- ánh sáng cửa sổ nhà, rỉ, nhịp ---------- */
/** độ sáng đèn nhà tế bào (0..1): type 1 tối, hộp chìa mở ổ thì sáng lên rồi tắt nhanh; type 2 vừa, mờ dần khi đường huyết tăng */
export const T_HOP = [T3.c32 + 2.3, T3.c32 + 3.3]; // giây ló chìa ra khỏi hộp
export const T_MO_O = T_HOP[0] + T_DEN_O;
export const sangNha = (t: number) => {
  const k1 = 0.3 + 0.55 * smooth((t - T_MO_O) / 0.6) - 0.7 * smooth((t - (T_MO_O + 1.0)) / 2.0);
  const k2 = lerp(k1, 0.55, smooth((t - T3.c33) / 0.8));
  return k2 - 0.22 * smooth((t - T3.duongTang) / 1.5) - 0.12 * smooth((t - T3.c36) / 2);
};
export const rietO = (t: number) => (t < T3.c33 ? 0 : 0.7 * smooth((t - T3.c33) / 1.2) + 0.3 * smooth((t - T3.nhieuNam) / 5));

/** độ hiện của hộp chìa ngoài và của tờ lịch (pop vào, chìm ra) */
export const hienHop = (t: number) => smooth((t - (T3.c32 + 1.6)) / 0.4) * (1 - smooth((t - (T3.c33 - 0.4)) / 0.4));
export const T_LICH_C32 = [T_MO_O + 1.2, T3.c33 - 0.4] as const;
export const T_LICH_C35 = [T3.c35 + 0.2, T3.c36 - 0.1] as const;
export const hienLich = (t: number) => {
  const a = smooth((t - T_LICH_C32[0] + 0.3) / 0.4) * (1 - smooth((t - T_LICH_C32[1] + 0.3) / 0.4));
  const b = smooth((t - T_LICH_C35[0]) / 0.5) * (1 - smooth((t - T_LICH_C35[1]) / 0.5));
  return Math.max(a, b);
};

/* ---------- máy quay ---------- */
/** máy quay của phố trong Chương 3 (toạ độ phố; cũng là máy quay BÊN TRONG mảnh phố ở cảnh bản đồ) */
export const KHOA_PHO3: CamKey[] = [
  [T3.dau, 920, 340, 0.92],
  [152.7, 760, 300, 1.15],
  [154.5, 640, 285, 1.3],
  [156.6, 525, 268, 1.38],
  [158.2, 490, 262, 1.6],
  [159.2, 700, 330, 1.3],
  [160.6, 1200, 420, 0.95],
  [162.0, 1900, 600, 0.9],
  [162.9, 2200, 700, 1.05],
  [164.2, 2250, 780, 1.2],
  [T3.c33, 2330, 790, 1.3],
  [168.0, 2380, 870, 1.55],
  [169.4, 2500, 1250, 0.92],
  [171.4, 2540, 1250, 1.04],
  [T3.c34, 2580, 1240, 1.16],
  [175.2, 1800, 720, 0.9],
  [177.2, 1450, 560, 0.8],
  [T3.c35, 1500, 590, 0.74],
  [182.0, 1700, 650, 0.7],
  [T3.c36, 1800, 730, 0.8],
  [188.0, 1950, 780, 0.95],
  [191.0, 2100, 800, 1.0],
  [T3.c37, 2050, 830, 1.12],
  [T3.banDo, 1900, 880, 1.0],
  [T3.c38, 1850, 880, 1.04],
  [T3.het + 0.2, 1800, 880, 1.08],
];
export const camPho3 = makeCamera(KHOA_PHO3);

/** máy quay bản đồ: z = 1 và tâm = tâm mảnh phố thì mảnh phố phủ đúng cả khung (không trôi nhẹ để khớp từng điểm ảnh) */
export const KHOA_BAN_DO: CamKey[] = [
  [T3.banDo, TAM_PHO.x, TAM_PHO.y, 1.0, 0],
  [T3.banDo + 3.3, -300, 0, 0.46],
  [T3.mat + 0.4, -800, -60, 0.5],
  [T3.c38, -250, 40, 0.6],
  [T3.c38 + 1.2, 1300, 60, 0.62],
  [T3.c38 + 2.8, 2150, 50, 0.8],
  [T3.nguyCo + 1.0, 2400, 20, 0.88],
  [T3.het + 0.2, 2520, 10, 0.98],
];
export const camBanDo = makeCamera(KHOA_BAN_DO, {troi: false});
export const dangBanDo = (t: number) => t >= T3.banDo;

/** máy quay hiệu dụng cho phép đo chuyển động: ngoài mảnh phố thì máy quay phố; từ lúc bản đồ, độ phóng nhân cả hai */
export const camHieuDung3 = (t: number): Cam => {
  const p = camPho3(t);
  if (!dangBanDo(t)) return p;
  const b = camBanDo(t);
  return {x: b.x, y: b.y, z: p.z * b.z};
};








