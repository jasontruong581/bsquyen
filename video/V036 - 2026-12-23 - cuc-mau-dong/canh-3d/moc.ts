/* Mốc thời gian của V036: tra theo giờ đọc thật của từng chữ (public/cuc-mau-dong/timeline.json).
   Trên cloud dùng timeline ước lượng (npm run voice:uoc -- V036); máy nhà chạy npm run voice -- V036 là mốc tự khớp lại.
   Từ khoá lớn (tu_khoa) khai trong script.json, tra mốc bằng W() như nhãn. */
import data from '../../public/cuc-mau-dong/timeline.json';
import spec from '../script.json';
import {makeTimeline} from '../../src/timeline';

export const {timeline, S, E, W} = makeTimeline(data);

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (p: number) => p * p * (3 - 2 * p);
/** Tiến độ làm mượt 0..1 từ mốc a, kéo dài d giây */
export const sm = (t: number, a: number, d: number) => smooth(clamp01((t - a) / d));
/** Bật rồi tắt: 1 trong [a, b], mờ vào/ra mỗi bên f giây */
export const win = (t: number, a: number, b: number, f = 0.25) => sm(t, a, f) * (1 - sm(t, b - f, f));
/** Nội suy mượt qua các mốc [t, giá trị] */
export const keyed = (t: number, pts: [number, number][]) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (t <= pts[i][0]) {
      const [t0, v0] = pts[i - 1];
      const [t1, v1] = pts[i];
      return v0 + (v1 - v0) * smooth((t - t0) / Math.max(1e-6, t1 - t0));
    }
  }
  return pts[pts.length - 1][1];
};

/* ---------- mốc theo lời đọc ---------- */
export const T = {
  // s1: bàn tay đứt, rồi lóe sang não
  cam: W(1, 'cầm'),
  cuc1: W(1, 'cục'),
  sai: W(1, 'sai'),
  dotQuy: W(1, 'đột'),
  // s2: chui vào vết đứt
  chui: W(2, 'chui'),
  vet: W(2, 'vết'),
  // s3: co mạch
  mach3: W(3, 'mạch'),
  co: W(3, 'co'),
  // s4: nút tiểu cầu
  tieu: W(4, 'tiểu'),
  doi: W(4, 'đổi'),
  dinh: W(4, 'dính'),
  bam: W(4, 'bám'),
  ket: W(4, 'kết'),
  nut: W(4, 'nút'),
  // s5: lưới fibrin
  soi: W(5, 'sợi'),
  fibrin: W(5, 'fibrin'),
  luoi: W(5, 'lưới'),
  giu: W(5, 'giữ'),
  bay: W(5, 'bẫy'),
  hong: W(5, 'hồng'),
  the: W(5, 'Thế'),
  // s6: lành và tan
  lanh: W(6, 'lành'),
  tan: W(6, 'tan'),
  don: W(6, 'dọn'),
  // s7: sai chỗ
  cuc7: W(7, 'cục'),
  trong7: W(7, 'trong'),
  vet7: W(7, 'vết'),
  // s8: mảng bám nứt
  mang: W(8, 'mảng'),
  nut8: W(8, 'nứt'),
  tieu8: W(8, 'Tiểu'),
  cuc8: W(8, 'cục'),
  // s9: ngồi lâu, tĩnh mạch sâu
  ngoi: W(9, 'ngồi'),
  bay9: W(9, 'bay'),
  mau9: W(9, 'Máu'),
  tinh: W(9, 'tĩnh'),
  cham: W(9, 'chậm'),
  dong9: W(9, 'đông'),
  // s10: rung nhĩ
  tim: W(10, 'tim'),
  u: W(10, 'ứ'),
  tao: W(10, 'tạo'),
  // s11: mảnh vỡ ra và đi ba đường
  moc8: W(8, 'mọc'),
  vo: W(11, 'vỡ'),
  troi: W(11, 'trôi'),
  phoi: W(11, 'phổi'),
  dong11: W(11, 'động'),
  nao: W(11, 'não'),
  // s12: gần chín trong mười
  gan: W(12, 'gần'),
  chin: W(12, 'chín'),
  // s13: phòng ngừa
  ngoi13: W(13, 'Ngồi'),
  dung: W(13, 'đứng'),
  di: W(13, 'đi'),
  khiNgoi: W(13, 'khi'),
  co13: W(13, 'co'),
  giu13: W(13, 'Giữ'),
  huyet: W(13, 'huyết'),
  bo: W(13, 'bỏ'),
  // s14: dấu hiệu
  chan: W(14, 'chân'),
  kham: W(14, 'khám'),
  kem: W(14, 'Kèm'),
  kho: W(14, 'khó'),
  dau: W(14, 'đau', 1),
  meo: W(14, 'méo'),
  yeu: W(14, 'yếu'),
  noi: W(14, 'nói'),
  goi: W(14, 'gọi'),
  n115: W(14, '115'),
  // s15: người hùng, kết
  hung: W(15, 'hùng'),
  sai15: W(15, 'sai'),
  follow: W(15, 'Follow'),
};

/** Từ khoá lớn từ script.json: [{t, text, canh}] theo thứ tự thời gian; `canh` = số cảnh (từ 1) */
export const TU_KHOA = (spec.scenes as {tu_khoa?: {at: string; text: string}[]}[])
  .flatMap((s, i) => (s.tu_khoa ?? []).map((k) => ({t: W(i + 1, k.at), text: k.text, canh: i + 1})))
  .sort((a, b) => a.t - b.t);

/* ---------- thế giới 3D đang hiện theo thời gian (mỗi lúc chỉ dựng một thế giới) ---------- */
export type TheGioi = 'tay' | 'nao-loe' | 'mach' | 'nguoi-may-bay' | 'chan' | 'tim' | 'than' | 'luoi-nao' | 'di-bo' | 'canh-bao';
export type Mach = 'vet' | 'tu-do' | 'mang-bam' | 'vo';
/** Các lần chuyển thế giới: [t bắt đầu, thế giới]; mỗi lần chuyển có lớp lóe 2D che chỗ nối */
export const CUTS: [number, TheGioi][] = [
  [0, 'tay'],
  [T.dotQuy - 0.04, 'nao-loe'],
  [S(2) - 0.12, 'tay'],
  [S(3), 'mach'],
  [S(7), 'mach'],
  [S(8), 'mach'],
  [S(9), 'nguoi-may-bay'],
  [T.mau9 - 0.05, 'chan'],
  [S(10), 'tim'],
  [S(11), 'mach'],
  [T.phoi - 0.5, 'than'],
  [S(12), 'luoi-nao'],
  [S(13), 'di-bo'],
  [S(14), 'canh-bao'],
  [S(15), 'tay'],
];
export const theGioiAt = (t: number): TheGioi => {
  let w: TheGioi = CUTS[0][1];
  for (const [t0, g] of CUTS) if (t >= t0) w = g;
  return w;
};
/** Dạng nội dung trong thế giới 'mach' */
export const machAt = (t: number): Mach => (t < S(7) ? 'vet' : t < S(8) ? 'tu-do' : t < S(9) ? 'mang-bam' : 'vo');
