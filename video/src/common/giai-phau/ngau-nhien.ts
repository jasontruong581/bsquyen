/* Số ngẫu nhiên xác định (theo hạt giống) và nhiễu giá trị cho bộ dựng giải phẫu. Cấm Math.random/Date.now trong cảnh:
   mọi khung phải ra đúng như nhau khi dựng lại.

   Phỏng theo core/runtime/motion.js của doorlessai/explainer-video
   Copyright (c) 2026 Crazy Mei (@CrazyKaomei / github.com/kaomei)
   MIT License: được dùng, sửa, phân phối miễn giữ dòng bản quyền này và thông báo giấy phép
   (toàn văn: https://opensource.org/license/mit). Phần phần mềm này được cung cấp "nguyên trạng", không kèm bảo đảm nào. */

export const bamHatGiong = (seed: number | string): number => {
  if (typeof seed === 'number') return seed >>> 0;
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

/** Mulberry32: trả về hàm cho số trong [0, 1), cùng hạt giống thì cùng dãy */
export const taoNgauNhien = (seed: number | string = 42) => {
  let a = bamHatGiong(seed) || 1;
  return (): number => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Nhiễu giá trị 3 chiều mượt, trong [-1, 1] */
export const nhieu3 = (x: number, y: number, z: number, seed: number | string = 1337): number => {
  const s = bamHatGiong(seed);
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  const xf = x - xi;
  const yf = y - yi;
  const zf = z - zi;
  const h = (ix: number, iy: number, iz: number) => {
    let v = (Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(iz, 2246822519) + s) | 0;
    v = Math.imul(v ^ (v >>> 13), 1274126177);
    return ((v ^ (v >>> 16)) >>> 0) / 2147483648 - 1;
  };
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const w = zf * zf * (3 - 2 * zf);
  const x00 = lerp(h(xi, yi, zi), h(xi + 1, yi, zi), u);
  const x10 = lerp(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), u);
  const x01 = lerp(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), u);
  const x11 = lerp(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), u);
  return lerp(lerp(x00, x10, v), lerp(x01, x11, v), w);
};

/** Nhiễu nhiều tầng (tần số gấp đôi, biên độ giảm nửa), chuẩn hoá về [-1, 1] */
export const nhieuTang = (x: number, y: number, z: number, seed: number | string = 1337, tang = 3): number => {
  const goc = bamHatGiong(seed);
  let sum = 0;
  let amp = 1;
  let norm = 0;
  let f = 1;
  for (let i = 0; i < tang; i++) {
    sum += amp * nhieu3(x * f, y * f, z * f, (goc + i * 7919) >>> 0);
    norm += amp;
    amp *= 0.5;
    f *= 2;
  }
  return sum / norm;
};
