/* Test toán thuần của khe B (ch-b-toan.ts): không cần timeline giọng. */
import test from 'node:test';
import assert from 'node:assert/strict';
import {dung, hienAn, lechRoi, muot, nay, nhanToiDa, tien} from './ch-b-toan';

test('nay: 0 trước mốc, vọt nhẹ quá 1 rồi về 1', () => {
  assert.equal(nay(-0.1), 0);
  assert.equal(nay(0), 0);
  const mau = Array.from({length: 60}, (_, i) => nay(i / 30));
  assert.ok(Math.max(...mau) > 1 && Math.max(...mau) < 1.3);
  assert.ok(Math.abs(mau[59] - 1) < 0.02);
});

test('tien, muot, dung nằm trong 0..1 và đơn điệu', () => {
  assert.equal(tien(0, 1, 2), 0);
  assert.equal(tien(5, 1, 2), 1);
  assert.equal(muot(2, 1, 2), 0.5);
  assert.ok(dung(0.5) > 0.5 && dung(1) === 1);
});

test('hienAn: 1 ở giữa khoảng, 0 ngoài khoảng', () => {
  assert.equal(hienAn(0, 1, 5), 0);
  assert.equal(hienAn(3, 1, 5), 1);
  assert.equal(hienAn(6, 1, 5), 0);
});

test('nhanToiDa: đóng trước mở khi trùng giờ, đếm đúng số nhãn cùng lúc', () => {
  assert.equal(nhanToiDa([{tu: 0, den: 2}, {tu: 2, den: 4}]), 1);
  assert.equal(nhanToiDa([{tu: 0, den: 3}, {tu: 1, den: 4}, {tu: 2, den: 5}]), 3);
});

test('lechRoi: ở trên trước khi rơi, về 0 đúng lúc chạm', () => {
  assert.ok(lechRoi(0, 2, 0.5, 600) < -500);
  assert.equal(Math.abs(lechRoi(2, 2, 0.5, 600)), 0);
  assert.equal(Math.abs(lechRoi(3, 2, 0.5, 600)), 0);
});
