/* Test toán thuần của khe B: lò xo, góc cân, nhảy parabol, đếm nhãn cùng lúc, độ tối giấy sẫm lại. */
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {DAI_CAN, DAY_TREO, daRoi, doToi, gocCan, hinhCan, lechRoi, nay, nhanToiDa, nhay} from './ch-b-can';

test('nay: 0 tại dt <= 0, tiến về 1 và vọt nhẹ quá 1', () => {
  assert.equal(nay(0), 0);
  assert.equal(nay(-1), 0);
  assert.ok(Math.abs(nay(3) - 1) < 1e-3);
  const dinh = Math.max(...Array.from({length: 100}, (_, i) => nay(i / 100)));
  assert.ok(dinh > 1.02 && dinh < 1.5, `đỉnh ${dinh}`);
});

test('gocCan: cộng dồn góc từng quả cân, mỗi quả chỉ tính sau lúc chạm', () => {
  const qua = [
    {tRoi: 1, goc: 3},
    {tRoi: 2, goc: 2},
  ];
  assert.equal(gocCan(0.5, qua), 0);
  assert.ok(gocCan(1.8, qua) > 2.5 && gocCan(1.8, qua) < 3.4);
  assert.ok(Math.abs(gocCan(10, qua) - 5) < 0.01);
});

test('hinhCan: góc 0 thì hai đĩa ngang nhau; góc dương thì đĩa trái thấp hơn, đĩa luôn cách đầu đòn một dây treo', () => {
  const h0 = hinhCan(0);
  assert.equal(h0.diaTrai.y, h0.diaPhai.y);
  assert.equal(h0.diaTrai.x, -DAI_CAN);
  const h = hinhCan(10);
  assert.ok(h.diaTrai.y > h.diaPhai.y);
  assert.ok(Math.abs(h.diaTrai.y - h.trai.y - DAY_TREO) < 1e-9);
  assert.ok(Math.abs(h.trai.x + h.phai.x) < 1e-9 && Math.abs(h.trai.y + h.phai.y) < 1e-9);
  assert.ok(Math.abs(Math.hypot(h.trai.x, h.trai.y) - DAI_CAN) < 1e-9);
});

test('lechRoi / daRoi: rơi nhanh dần, chạm đúng lúc tRoi, trước đó còn ở rất xa phía trên', () => {
  assert.ok(Math.abs(lechRoi(2, 2, 0.5, 900)) < 1e-9);
  assert.ok(Math.abs(lechRoi(5, 2, 0.5, 900)) < 1e-9);
  assert.equal(lechRoi(1.5, 2, 0.5, 900), -900);
  assert.ok(lechRoi(1.75, 2, 0.5, 900) > lechRoi(1.6, 2, 0.5, 900));
  assert.equal(daRoi(1.4, 2, 0.5), false);
  assert.equal(daRoi(1.5, 2, 0.5), true);
});

test('nhay: đứng ở đầu và cuối, nhảy cao đúng đỉnh ở giữa', () => {
  const a = {x: 0, y: 100};
  const b = {x: 600, y: 80};
  assert.deepEqual(nhay(0, 1, 2, a, b, 200), a);
  assert.deepEqual(nhay(3, 1, 2, a, b, 200), b);
  const g = nhay(1.5, 1, 2, a, b, 200);
  assert.ok(Math.abs(g.x - 300) < 1e-9 && Math.abs(g.y - (90 - 200)) < 1e-9);
});

test('nhanToiDa: đóng trước mở khi trùng giờ, đếm đúng số nhãn chồng nhau', () => {
  assert.equal(nhanToiDa([{tu: 0, den: 2}, {tu: 2, den: 4}]), 1);
  assert.equal(nhanToiDa([{tu: 0, den: 3}, {tu: 1, den: 4}, {tu: 2, den: 5}]), 3);
  assert.equal(nhanToiDa([]), 0);
});

test('doToi: 0 ở hai đầu, tối đa 1 ở giữa', () => {
  assert.equal(doToi(0, 1, 2, 5, 6), 0);
  assert.equal(doToi(7, 1, 2, 5, 6), 0);
  assert.equal(doToi(3, 1, 2, 5, 6), 1);
});
