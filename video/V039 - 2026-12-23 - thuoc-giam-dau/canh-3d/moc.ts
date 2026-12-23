/* Mốc thời gian của V039: tra theo giờ đọc thật của từng chữ (public/thuoc-giam-dau/timeline.json, do npm run voice -- V039 tạo).
   Từ khoá lớn (tu_khoa) khai trong script.json, tra mốc bằng W() như nhãn. */
import data from '../../public/thuoc-giam-dau/timeline.json';
import spec from '../script.json';
import {makeTimeline} from '../../src/timeline';

export const {timeline, S, E, W} = makeTimeline(data);

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (p: number) => p * p * (3 - 2 * p);
/** Tiến độ làm mượt 0..1 từ mốc a, kéo dài d giây */
export const sm = (t: number, a: number, d: number) => smooth(clamp01((t - a) / d));
/** Bật rồi tắt: 1 trong [a, b], mờ vào/ra mỗi bên f giây */
export const win = (t: number, a: number, b: number, f = 0.25) => sm(t, a, f) * (1 - sm(t, b - f, f));
/** Nội suy từng đoạn có làm mượt giữa các mốc [t, giá trị] */
export const keyed = (t: number, k: [number, number][]) => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) {
    if (t <= k[i][0]) {
      const p = smooth(clamp01((t - k[i - 1][0]) / (k[i][0] - k[i - 1][0])));
      return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * p;
    }
  }
  return k[k.length - 1][1];
};

/** Nội suy đơn điệu mượt (PCHIP) qua các mốc [t, giá trị] tăng dần: không khựng ở từng mốc như `keyed`, không vọt quá giá trị mốc */
export const pchip = (t: number, k: [number, number][]) => {
  const n = k.length;
  if (t <= k[0][0]) return k[0][1];
  if (t >= k[n - 1][0]) return k[n - 1][1];
  const h = (i: number) => k[i + 1][0] - k[i][0];
  const d = (i: number) => (k[i + 1][1] - k[i][1]) / h(i);
  const slope = (i: number) => {
    if (i === 0 || i === n - 1) return 0;
    const a = d(i - 1);
    const b = d(i);
    if (a * b <= 0) return 0;
    const w1 = 2 * h(i) + h(i - 1);
    const w2 = h(i) + 2 * h(i - 1);
    return (w1 + w2) / (w1 / a + w2 / b);
  };
  let i = 0;
  while (t > k[i + 1][0]) i++;
  const u = (t - k[i][0]) / h(i);
  const u2 = u * u;
  const u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * k[i][1] + (u3 - 2 * u2 + u) * h(i) * slope(i) + (-2 * u3 + 3 * u2) * k[i + 1][1] + (u3 - u2) * h(i) * slope(i + 1);
};

/* ---------- mốc theo lời đọc ---------- */
export const T = {
  // s1: nuốt thuốc
  nuot: W(1, 'nuốt'),
  uc: W(1, 'Ực'),
  di: W(1, 'đi'),
  // s2: thu nhỏ
  thu: W(2, 'Thu'),
  theo: W(2, 'theo'),
  // s3: dạ dày, tan ra
  daday: W(3, 'dạ'),
  tan: W(3, 'tan'),
  hoa: W(3, 'hòa'),
  hapthu: W(3, 'hấp'),
  // s4: ruột non
  ruot: W(4, 'ruột'),
  dien: W(4, 'diện'),
  tham: W(4, 'thấm'),
  // s5: tĩnh mạch cửa
  chua: W(5, 'chưa'),
  tinh: W(5, 'tĩnh'),
  ghe: W(5, 'ghé'),
  // s6: gan, rồi ra dòng máu
  gan6: W(6, 'gan'),
  xu: W(6, 'xử'),
  con: W(6, 'còn'),
  dong: W(6, 'dòng'),
  khap: W(6, 'khắp'),
  // s7: tới chỗ sưng đau, prostaglandin
  theoMau: W(7, 'Theo'),
  sung: W(7, 'sưng'),
  pg: W(7, 'prostaglandin'),
  chat: W(7, 'chất'),
  // s8: thuốc kháng viêm chặn bớt
  khang: W(8, 'kháng'),
  ibu: W(8, 'ibuprofen'),
  it: W(8, 'ít'),
  con8: W(8, 'Cơn'),
  diu: W(8, 'dịu'),
  // s9: paracetamol, chưa thống nhất
  para: W(9, 'paracetamol'),
  chua9: W(9, 'chưa'),
  hoat: W(9, 'hoạt'),
  nhung: W(9, 'Nhưng'),
  ha: W(9, 'hạ'),
  // s10: dọn dẹp
  don: W(10, 'dọn'),
  gan10: W(10, 'Gan'),
  than10: W(10, 'thận'),
  // s11: gan tăng ca
  gan11: W(11, 'Gan'),
  tang: W(11, 'tăng'),
  para11: W(11, 'Paracetamol'),
  ton: W(11, 'tổn'),
  van: W(11, 'vẫn'),
  // s12: thuốc cảm cúm, uống trùng
  meo: W(12, 'Mẹo'),
  an: W(12, 'ẩn'),
  hai: W(12, 'hai'),
  trung: W(12, 'trùng'),
  // s13: dạ dày, thận, liều cao
  loet: W(13, 'loét'),
  chay: W(13, 'chảy'),
  than13: W(13, 'thận'),
  nguy: W(13, 'Nguy'),
  cao: W(13, 'liều'),
  // s14: đúng liều
  dung: W(14, 'đúng'),
  hop: W(14, 'hộp'),
  bs: W(14, 'bác'),
  doc: W(14, 'Đọc'),
  // s15: kết
  lan: W(15, 'Lần'),
  follow: W(15, 'Follow'),
  end: E(15),
};

/** Từ khoá lớn từ script.json: [{t, text}] theo thứ tự thời gian */
export const TU_KHOA = (spec.scenes as {tu_khoa?: {at: string; text: string}[]}[])
  .flatMap((s, i) => (s.tu_khoa ?? []).map((k) => ({t: W(i + 1, k.at), text: k.text})))
  .sort((a, b) => a.t - b.t);
