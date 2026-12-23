/* Mốc thời gian của V035: tra theo giờ đọc thật của từng chữ (public/be-co-dot-quy/timeline.json).
   Trên cloud dùng timeline ước lượng (npm run voice:uoc -- V035); máy nhà chạy npm run voice -- V035 là mốc tự khớp lại.
   Từ khoá lớn (tu_khoa) khai trong script.json, tra mốc bằng W() như nhãn. */
import data from '../../public/be-co-dot-quy/timeline.json';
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
  // s1: "Rắc!" rồi "đột quỵ"
  rac: W(1, 'Rắc'),
  dotQuy: W(1, 'đột'),
  // s2: chui vào cổ
  chui: W(2, 'chui'),
  // s3: khớp, dịch khớp, khí
  ap: W(3, 'áp'),
  khi: W(3, 'khí'),
  dich: W(3, 'dịch'),
  thinh: W(3, 'Thỉnh'),
  // s4-s5: hai động mạch đốt sống
  hai: W(4, 'hai'),
  dongMach: W(4, 'động'),
  lo: W(5, 'lỗ'),
  phia: W(5, 'phía'),
  // s6: ba lớp thành mạch
  nhieuLop: W(6, 'nhiều'),
  lopTrong: W(6, 'trong'),
  // s7: xoay cổ, rách lớp trong
  xoay: W(7, 'xoay'),
  hiem: W(7, 'hiếm'),
  rach: W(7, 'rách'),
  // s8: máu lách vào, thành phồng, lòng hẹp
  lach: W(8, 'lách'),
  phong: W(8, 'phồng'),
  hep: W(8, 'hẹp'),
  boc: W(8, 'bóc'),
  // s9: cục máu đông
  cuc: W(9, 'Cục'),
  troi: W(9, 'trôi'),
  chan: W(9, 'chặn'),
  dotQuy2: W(9, 'đột'),
  // s10-s11
  khong: W(10, 'Không'),
  lanh: W(11, 'lành'),
  tre: W(11, 'trẻ'),
  // s12: dấu hiệu cảnh báo
  sau: W(12, 'sau'),
  dau: W(12, 'đau'),
  chong: W(12, 'chóng'),
  nhin: W(12, 'nhìn'),
  di: W(12, 'đi', 0),
  noi: W(12, 'nói'),
  goi: W(12, 'gọi'),
  muon: W(12, 'muộn'),
  // s13: lời khuyên
  dung: W(13, 'Đừng'),
  moi: W(13, 'Mỏi'),
  cu: W(13, 'Cứ'),
  ke: W(13, 'kể'),
  // s14: kết
  lan: W(14, 'Lần'),
  follow: W(14, 'Follow'),
  end: E(14),
};

/** Từ khoá lớn từ script.json: [{t, text}] theo thứ tự thời gian */
export const TU_KHOA = (spec.scenes as {tu_khoa?: {at: string; text: string}[]}[])
  .flatMap((s, i) => (s.tu_khoa ?? []).map((k) => ({t: W(i + 1, k.at), text: k.text})))
  .sort((a, b) => a.t - b.t);
