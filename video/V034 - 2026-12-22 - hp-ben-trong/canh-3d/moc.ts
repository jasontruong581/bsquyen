/* Mốc thời gian của V034: tra theo giờ đọc thật của từng chữ (public/hp-ben-trong/timeline.json).
   Trên cloud dùng timeline ước lượng (npm run voice:uoc -- V034); máy nhà chạy npm run voice -- V034 là mốc tự khớp lại.
   Từ khoá lớn (tu_khoa) khai trong script.json, tra mốc bằng W() như nhãn. */
import data from '../../public/hp-ben-trong/timeline.json';
import spec from '../script.json';
import {makeTimeline} from '../../src/timeline';

export const {timeline, S, E, W} = makeTimeline(data);

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (p: number) => p * p * (3 - 2 * p);
/** Tiến độ làm mượt 0..1 từ mốc a, kéo dài d giây */
export const sm = (t: number, a: number, d: number) => smooth(clamp01((t - a) / d));
/** Bật rồi tắt: 1 trong [a, b], mờ vào/ra mỗi bên f giây */
export const win = (t: number, a: number, b: number, f = 0.25) => sm(t, a, f) * (1 - sm(t, b - f, f));

/* ---------- mốc theo lời đọc ---------- */
export const T = {
  // s1-s2: mở đầu, cận cảnh HP giữa axit
  hp: W(1, 'HP'),
  axit: W(2, 'axit'),
  // s3: tua lại
  tua: S(3),
  // s4: mâm cơm
  mam: W(4, 'mâm'),
  cham: W(4, 'chấm'),
  dua: W(4, 'Đũa'),
  // s5: theo nước bọt xuống thực quản
  nuocBot: W(5, 'nước'),
  troi: W(5, 'trôi'),
  // s6: trong lòng dạ dày
  oDay: S(6),
  nhung: W(6, 'Nhưng'),
  biKip: W(6, 'bí'),
  // s7: hai bí kíp
  trungHoa: W(7, 'trung'),
  hai: W(7, 'Hai'),
  khoan: W(7, 'khoan'),
  nhay: W(7, 'nhầy'),
  // s8: bám và ở lì
  bam: W(8, 'bám'),
  nhieuNam: W(8, 'nhiều'),
  // s9: viêm âm ỉ
  viem: W(9, 'viêm'),
  // s10-s11: hiểu lầm
  myth: S(10),
  khong: W(10, 'Không'),
  daSo: W(10, 'Đa'),
  hangDau: W(11, 'hàng'),
  // s12-s13: tin vui
  tinVui: W(12, 'Tin'),
  thoi: W(12, 'thổi'),
  dieuTri: W(12, 'Điều'),
  kiemTra: W(12, 'kiểm'),
  giam: W(13, 'giảm'),
  // s14: khi nào đi khám
  diKham: S(14),
  dau: W(14, 'đau'),
  nuot: W(14, 'nuốt'),
  sut: W(14, 'sụt'),
  non: W(14, 'Nôn'),
  phan: W(14, 'phân'),
  // s15: cú lật và vòng lặp
  theGioi: W(15, 'thế'),
  coThe: W(15, 'Có'),
  follow: W(15, 'Follow'),
  end: E(15),
};

/** Từ khoá lớn từ script.json: [{t, text}] theo thứ tự thời gian */
export const TU_KHOA = (spec.scenes as {tu_khoa?: {at: string; text: string}[]}[])
  .flatMap((s, i) => (s.tu_khoa ?? []).map((k) => ({t: W(i + 1, k.at), text: k.text})))
  .sort((a, b) => a.t - b.t);
