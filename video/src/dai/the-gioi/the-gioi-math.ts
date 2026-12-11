/* Toán thuần cho "thế giới" 2D của video dài (máy quay ảo, lớp thị sai, đo chuyển động, nhãn, phụ đề nhẹ). Không React, có test.
   Quy ước: toạ độ thế giới tính bằng px ở độ phóng 1 trên khung 1920x1080. Máy quay = {x, y} (tâm nhìn của lớp chủ thể) và z (độ phóng). */
export const W = 1920;
export const H = 1080;

export type Cam = {x: number; y: number; z: number};
/** Mốc máy quay: [giây, tâm x, tâm y, độ phóng, hệ số vận tốc tại mốc]. Hệ số vận tốc mặc định 1; đặt 0 để máy quay dừng hẳn (ease vào/ra) tại mốc, ví dụ đầu và cuối một cú lia nhanh. */
export type CamKey = [number, number, number, number, number?];
export type Pt = {x: number; y: number};

/** Hệ số thị sai chuẩn: trời/tường, xa, giữa, chủ thể, tiền cảnh lướt qua */
export const THI_SAI = {troi: 0.15, xa: 0.4, giua: 0.7, chinh: 1.0, tien: 1.3} as const;

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** smoothstep, tự kẹp 0..1 (đầu vào ngoài khoảng cho 0 hoặc 1, không bao giờ vọt) */
export const smooth = (p: number) => {
  const k = clamp01(p);
  return k * k * (3 - 2 * k);
};
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** Hermite với tiếp tuyến hữu hạn (vận tốc liên tục qua mốc, không khựng): v = giá trị tại các mốc, ts = giờ các mốc, i = đoạn, u = 0..1 trong đoạn */
export const hermite = (v: number[], ts: number[], i: number, u: number, tension = 1, ms?: number[]) => {
  const m = (k: number) => {
    const a = Math.max(0, k - 1);
    const b = Math.min(v.length - 1, k + 1);
    return (tension * (ms?.[k] ?? 1) * (v[b] - v[a])) / (ts[b] - ts[a]);
  };
  const h = ts[i + 1] - ts[i];
  const u2 = u * u;
  const u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * v[i] + (u3 - 2 * u2 + u) * h * m(i) + (-2 * u3 + 3 * u2) * v[i + 1] + (u3 - u2) * h * m(i + 1);
};

export type TuyChonMay = {
  /** trôi nhẹ liên tục cộng thêm: px (tâm) và tỉ lệ (độ phóng). Mặc định ±6 px, ±0,5% */
  troi?: {px: number; zoom: number} | false;
  /** 0..1, nhân tiếp tuyến Hermite (nhỏ hơn thì bớt vọt quá mốc) */
  tension?: number;
};

/** Máy quay từ các mốc: nội suy Hermite (độ phóng nội suy theo log để zoom đều) cộng trôi nhẹ. Ngoài đoạn mốc thì giữ nguyên mốc đầu/cuối. */
export const makeCamera = (keys: CamKey[], opt: TuyChonMay = {}) => {
  if (keys.length < 2) throw new Error('Cần ít nhất 2 mốc máy quay');
  for (let i = 1; i < keys.length; i++) if (!(keys[i][0] > keys[i - 1][0])) throw new Error('Mốc máy quay phải tăng dần theo giờ');
  const ts = keys.map((k) => k[0]);
  const xs = keys.map((k) => k[1]);
  const ys = keys.map((k) => k[2]);
  const zs = keys.map((k) => Math.log(k[3]));
  const ms = keys.map((k) => k[4] ?? 1);
  const troi = opt.troi === false ? null : (opt.troi ?? {px: 6, zoom: 0.005});
  const tension = opt.tension ?? 1;
  return (t: number): Cam => {
    let b: Cam;
    if (t <= ts[0]) b = {x: xs[0], y: ys[0], z: Math.exp(zs[0])};
    else if (t >= ts[ts.length - 1]) b = {x: xs[xs.length - 1], y: ys[ys.length - 1], z: Math.exp(zs[zs.length - 1])};
    else {
      let i = 0;
      while (t >= ts[i + 1]) i++;
      const u = (t - ts[i]) / (ts[i + 1] - ts[i]);
      b = {x: hermite(xs, ts, i, u, tension, ms), y: hermite(ys, ts, i, u, tension, ms), z: Math.exp(hermite(zs, ts, i, u, tension, ms))};
    }
    if (!troi) return b;
    return {x: b.x + troi.px * Math.sin(t * 0.8), y: b.y + troi.px * 0.9 * Math.cos(t * 0.6), z: b.z * (1 + troi.zoom * Math.sin(t * 1.1))};
  };
};

/** Máy quay hiệu dụng của lớp có hệ số thị sai f (f = 1 là lớp chủ thể): tâm nhích f lần so với điểm nhà `home`, độ phóng đổi f lần */
export const layerCam = (cam: Cam, f: number, home: Pt): Cam => ({x: home.x + (cam.x - home.x) * f, y: home.y + (cam.y - home.y) * f, z: 1 + (cam.z - 1) * f});

/** transform SVG của một lớp (đặt trên <g> trong <svg viewBox="0 0 1920 1080">) */
export const layerTransform = (cam: Cam, f: number, home: Pt) => {
  const c = layerCam(cam, f, home);
  return `translate(${(W / 2 - c.x * c.z).toFixed(2)} ${(H / 2 - c.y * c.z).toFixed(2)}) scale(${c.z.toFixed(5)})`;
};

/** Điểm (toạ độ lớp f) hiện ở đâu trên màn hình 1920x1080 */
export const toScreen = (p: Pt, cam: Cam, f: number, home: Pt): Pt => {
  const c = layerCam(cam, f, home);
  return {x: W / 2 + (p.x - c.x) * c.z, y: H / 2 + (p.y - c.y) * c.z};
};

/** Hình chữ nhật (toạ độ lớp f) đang nằm trong khung nhìn */
export const viewRect = (cam: Cam, f: number, home: Pt, margin = 0) => {
  const c = layerCam(cam, f, home);
  const hw = W / 2 / c.z + margin;
  const hh = H / 2 / c.z + margin;
  return {x0: c.x - hw, y0: c.y - hh, x1: c.x + hw, y1: c.y + hh};
};

export type Box = {x0: number; y0: number; x1: number; y1: number};
/** Hộp (toạ độ lớp f) có giao với khung nhìn không: dùng để khỏi vẽ nhóm nằm ngoài khung */
export const inView = (box: Box, cam: Cam, f: number, home: Pt, margin = 0) => {
  const v = viewRect(cam, f, home, margin);
  return box.x1 >= v.x0 && box.x0 <= v.x1 && box.y1 >= v.y0 && box.y0 <= v.y1;
};

/* ---------- đo chuyển động của máy quay (tiêu chí "máy quay chuyển động ≥ 85% thời lượng") ---------- */
export type NguongChuyenDong = {
  /** độ dài cửa sổ trượt (giây); mặc định 2 */
  cuaSo?: number;
  /** đổi độ phóng tối thiểu trong cửa sổ (tỉ lệ), mặc định 4% */
  zoom?: number;
  /** trượt tối thiểu trong cửa sổ, tỉ lệ bề ngang khung, mặc định 3% */
  truot?: number;
  /** bước lấy mẫu (giây) */
  buoc?: number;
};

/** Máy quay có "chuyển động" trong cửa sổ [t, t+cuaSo] không: độ phóng đổi ≥ zoom hoặc tâm trượt ≥ truot bề ngang khung (tính trên màn hình, theo độ phóng trung bình) */
export const dangChuyenDong = (camAt: (t: number) => Cam, t: number, n: NguongChuyenDong = {}) => {
  const {cuaSo = 2, zoom = 0.04, truot = 0.03} = n;
  const a = camAt(t);
  const b = camAt(t + cuaSo);
  const dz = Math.abs(Math.log(b.z / a.z));
  const pan = (Math.hypot(b.x - a.x, b.y - a.y) * (a.z + b.z)) / 2 / W;
  return dz >= Math.log(1 + zoom) || pan >= truot;
};

/** Tỉ lệ thời gian máy quay chuyển động trong [t0, t1] và đoạn đứng yên liên tục dài nhất (giây, đã cộng độ dài cửa sổ) */
export const doChuyenDong = (camAt: (t: number) => Cam, t0: number, t1: number, n: NguongChuyenDong = {}) => {
  const {cuaSo = 2, buoc = 1 / 30} = n;
  let total = 0;
  let moving = 0;
  let run = 0;
  let longest = 0;
  for (let t = t0; t + cuaSo <= t1 + 1e-9; t += buoc) {
    total++;
    if (dangChuyenDong(camAt, t, n)) {
      moving++;
      run = 0;
    } else {
      run++;
      longest = Math.max(longest, run * buoc + cuaSo);
    }
  }
  return {phanTram: total ? moving / total : 0, daiNhatDungYen: longest, mau: total};
};

/* ---------- nhãn ---------- */
export type KhoangNhan = {tu: number; den: number};
/** Số nhãn nhiều nhất hiện cùng lúc */
export const nhanDongThoiToiDa = (ks: KhoangNhan[]) => {
  const ev = ks.flatMap((k) => [
    {t: k.tu, d: 1},
    {t: k.den, d: -1},
  ]);
  ev.sort((a, b) => a.t - b.t || a.d - b.d); // đóng trước mở khi trùng giờ
  let cur = 0;
  let max = 0;
  for (const e of ev) {
    cur += e.d;
    max = Math.max(max, cur);
  }
  return max;
};

/* ---------- đường cong Bézier bậc ba (ống dẫn chìa) ---------- */
export type Bez = [Pt, Pt, Pt, Pt];
export const bezierAt = ([p0, p1, p2, p3]: Bez, u: number): Pt => {
  const v = 1 - u;
  return {
    x: v * v * v * p0.x + 3 * v * v * u * p1.x + 3 * v * u * u * p2.x + u * u * u * p3.x,
    y: v * v * v * p0.y + 3 * v * v * u * p1.y + 3 * v * u * u * p2.y + u * u * u * p3.y,
  };
};
/** Góc (độ) của tiếp tuyến tại u */
export const bezierAngle = ([p0, p1, p2, p3]: Bez, u: number) => {
  const v = 1 - u;
  const dx = 3 * v * v * (p1.x - p0.x) + 6 * v * u * (p2.x - p1.x) + 3 * u * u * (p3.x - p2.x);
  const dy = 3 * v * v * (p1.y - p0.y) + 6 * v * u * (p2.y - p1.y) + 3 * u * u * (p3.y - p2.y);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
};

/* ---------- phụ đề nhẹ: chỉ tô cam thuật ngữ ở lần đầu xuất hiện ---------- */
const bo = (s: string) => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '');
/** Giờ bắt đầu (t0) của chữ đầu tiên khớp từng thuật ngữ trong toàn bộ lời đọc; thuật ngữ chưa xuất hiện thì bỏ qua */
export const thuatNguLanDau = (words: {text: string; t0: number}[], terms: string[]) => {
  const out = new Set<number>();
  for (const term of terms) {
    const k = bo(term);
    const w = words.find((x) => bo(x.text) === k);
    if (w) out.add(w.t0);
  }
  return out;
};

/* ---------- chuyển động hình thang và co cảnh thành hình vẽ trên giấy ---------- */
/** Quãng đã đi (0..1) khi p đi 0..1: tăng tốc đều trong `a` đầu, đi đều, giảm tốc đều trong `b` cuối (a + b < 1). Vận tốc liên tục, vận tốc cuối = 0. */
export const hinhThang = (p: number, a = 0.05, b = 0.2) => {
  const k = clamp01(p);
  const v = 1 / (1 - (a + b) / 2); // vận tốc chuẩn hoá để tổng quãng bằng 1
  if (a > 0 && k < a) return (v * k * k) / (2 * a);
  if (k <= 1 - b) return v * (a / 2 + (k - a));
  return 1 - (b > 0 ? (v * (1 - k) * (1 - k)) / (2 * b) : 0);
};

/** Tờ giấy ở điểm nối với cảnh bàn giấy: 1500x844 căn giữa khung 1920x1080 (góc trái trên (210, 118)) */
export const GIAY = {x: 210, y: 118, w: 1500, h: 844, tiLe: 1500 / 1920} as const;
/** Tỉ lệ co của cả nhóm cảnh phố trong khoảng nghỉ [t0, t1]: 1 → 1500/1920 theo smoothstep */
export const tiLeCo = (t: number, t0: number, t1: number) => lerp(1, GIAY.tiLe, smooth((t - t0) / (t1 - t0)));
