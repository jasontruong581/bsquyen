import assert from 'node:assert/strict';
import {test} from 'node:test';
import {doKhung, phanVi, tomTat, vungNoiDung} from './kiem-khung-trong.mjs';

// PRNG xác định để khung "nhiễu" không đổi giữa các lần chạy
const rng = (seed) => () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);

const khung = (w, h, fill) => {
  const g = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) g[y * w + x] = fill(x, y);
  return g;
};

test('vùng nội dung: dọc lấy y 250–1150, ngang bỏ lề 8%', () => {
  assert.deepEqual(vungNoiDung(1080, 1920), {x0: 0, y0: 250, x1: 1080, y1: 1150});
  assert.deepEqual(vungNoiDung(1920, 1080), {x0: 154, y0: 86, x1: 1766, y1: 994});
});

test('khung phẳng một màu: 100% ô trống', () => {
  const g = khung(1080, 1920, () => 90);
  assert.equal(doKhung(g, 1080, 1920).trong, 1);
});

test('nền chuyển sắc mượt (vignette) vẫn là nền trống', () => {
  const g = khung(1080, 1920, (x, y) => 40 + (y / 1920) * 30);
  assert.equal(doKhung(g, 1080, 1920).trong, 1);
});

test('hạt phim và nhiễu nén nhẹ trên nền phẳng không biến nó thành có chi tiết', () => {
  const r = rng(5);
  const g = khung(1080, 1920, () => 90 + Math.floor((r() - 0.5) * 6));
  assert.equal(doKhung(g, 1080, 1920).trong, 1);
});

test('khung đầy chi tiết (nhiễu mạnh): 0% ô trống', () => {
  const r = rng(7);
  const g = khung(1080, 1920, () => 128 + Math.floor((r() - 0.5) * 120));
  assert.equal(doKhung(g, 1080, 1920).trong, 0);
});

test('nửa trên chi tiết, nửa dưới phẳng của vùng nội dung: khoảng 50%', () => {
  const r = rng(11);
  const g = khung(1080, 1920, (x, y) => (y < 700 ? 128 + Math.floor((r() - 0.5) * 120) : 60));
  const {trong} = doKhung(g, 1080, 1920);
  assert.ok(trong > 0.45 && trong < 0.6, `tỉ lệ ${trong}`);
});

test('chi tiết nằm ngoài vùng nội dung (phần phụ đề, nền cuối) không được tính', () => {
  const r = rng(3);
  const g = khung(1080, 1920, (x, y) => (y > 1300 ? 128 + Math.floor((r() - 0.5) * 120) : 70));
  assert.equal(doKhung(g, 1080, 1920).trong, 1);
});

test('khung đen: độ sáng trung bình rất thấp', () => {
  const g = khung(1080, 1920, () => 2);
  const sum = tomTat([doKhung(g, 1080, 1920)]);
  assert.equal(sum.den, 1);
});

test('phân vị và tóm tắt: trung vị, p90, số khung vượt 40%', () => {
  assert.equal(phanVi([10, 20, 30, 40, 50], 0.5), 30);
  assert.equal(phanVi([10, 20, 30, 40, 50], 0.9), 46);
  const rows = [0.1, 0.2, 0.3, 0.5, 0.9].map((trong) => ({trong, sang: 100}));
  const sum = tomTat(rows);
  assert.equal(sum.vuot, 2);
  assert.equal(sum.den, 0);
  assert.equal(Math.round(sum.trungVi), 30);
});
