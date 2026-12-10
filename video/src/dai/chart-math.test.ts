import test from 'node:test';
import assert from 'node:assert/strict';
import {countUp, formatVi, sampleSeries, seriesPoints, tickYears, yearX} from './chart-math';
import {popScale} from './flat-math';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);

test('formatVi: dấu chấm ngăn nghìn, dấu phẩy thập phân, số âm', () => {
  assert.equal(formatVi(7000), '7.000');
  assert.equal(formatVi(1234567), '1.234.567');
  assert.equal(formatVi(126), '126');
  assert.equal(formatVi(6.5, 1), '6,5');
  assert.equal(formatVi(5.7, 1), '5,7');
  assert.equal(formatVi(-1500.25, 2), '-1.500,25');
  assert.equal(formatVi(0), '0');
});

test('countUp: 0 trước at, đúng value sau at + dur, tăng đơn điệu', () => {
  assert.equal(countUp(0.5, 1, 2, 126), 0);
  assert.equal(countUp(3, 1, 2, 126), 126);
  assert.equal(countUp(9, 1, 2, 126), 126);
  let prev = -1;
  for (let t = 1; t <= 3; t += 0.1) {
    const v = countUp(t, 1, 2, 126);
    assert.ok(v >= prev);
    prev = v;
  }
  assert.ok(countUp(2, 1, 2, 126) > 126 / 2, 'giảm tốc cuối nên đi nửa thời gian đã quá nửa giá trị');
});

test('yearX: tuyến tính, kẹp ngoài khoảng', () => {
  assert.equal(yearX(1900, 1800, 2000, 100, 1000), 600);
  assert.equal(yearX(1700, 1800, 2000, 100, 1000), 100);
  assert.equal(yearX(2100, 1800, 2000, 100, 1000), 1100);
  assert.equal(yearX(5, 5, 5, 0, 100), 0); // đoạn suy biến không chia cho 0
});

test('tickYears: bội của step trong [from, to], gồm cả hai đầu', () => {
  assert.deepEqual(tickYears(1915, 1935, 5), [1915, 1920, 1925, 1930, 1935]);
  assert.deepEqual(tickYears(1916, 1934, 10), [1920, 1930]);
  assert.deepEqual(tickYears(11, 14, 5), []);
});

test('sampleSeries và seriesPoints: nội suy, y = 1 ở đỉnh khung', () => {
  near(sampleSeries([0, 1], 0.25), 0.25);
  near(sampleSeries([0, 1, 0], 0.5), 1);
  assert.equal(sampleSeries([0.7], 0.3), 0.7);
  const pts = seriesPoints([1, 0], 200, 100, 1, 4);
  assert.deepEqual(pts[0], [0, 0]);
  assert.deepEqual(pts[pts.length - 1], [200, 100]);
  const nua = seriesPoints([1, 0], 200, 100, 0.5, 4);
  near(nua[nua.length - 1][0], 100);
});

test('popScale: 0 trước lúc hiện, vọt quá 1 rồi ổn định về 1', () => {
  assert.equal(popScale(0), 0);
  assert.equal(popScale(-1), 0);
  assert.ok(popScale(0.29) > 1.04 && popScale(0.29) < 1.12);
  near(popScale(2), 1, 1e-3);
});
