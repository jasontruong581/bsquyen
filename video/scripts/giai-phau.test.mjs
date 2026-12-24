import assert from 'node:assert/strict';
import {test} from 'node:test';
import * as THREE from 'three';
import {taoNgauNhien, nhieu3} from '../src/common/giai-phau/ngau-nhien.ts';
import {loaiTrung, moDan, taoOng} from '../src/common/giai-phau/ong-quet.ts';
import {taoCayMach} from '../src/common/giai-phau/mach-nhanh.ts';
import {taoDongMau, taoHinhHongCau, tinhMaTran} from '../src/common/giai-phau/dong-mau.ts';

test('số ngẫu nhiên và nhiễu: cùng hạt giống thì cùng kết quả', () => {
  const a = taoNgauNhien('x');
  const b = taoNgauNhien('x');
  assert.deepEqual([a(), a(), a()], [b(), b(), b()]);
  assert.equal(nhieu3(1.3, 2.7, 0.4, 9), nhieu3(1.3, 2.7, 0.4, 9));
  const v = nhieu3(5.5, 1.2, 8.8, 3);
  assert.ok(v >= -1 && v <= 1);
});

test('khử điểm trùng: các điểm trùng và gần trùng liên tiếp chỉ còn một', () => {
  const pts = loaiTrung([[0, 0, 0], [0, 0, 0], [0, 0, 1e-6], [1, 0, 0], [1, 0, 0]]);
  assert.equal(pts.length, 2);
});

// Đường tâm có điểm điều khiển trùng và thưa, đi qua hướng +Z (hướng làm khung Frenet và khung cố định theo Z hỏng)
const KHO = [[0, 0, 0], [0, 0, 0], [0, 0, 5], [0, 0, 5], [0, 0, 30], [3, 2, 33], [3, 2, 33], [20, 10, 36]];
const ongKho = () => taoOng({duong: KHO, banKinh: (u) => [1 + 0.5 * u, 0.8], canh: 12, huongLen: [0, 0, 1]});

test('ống quét: khung truyền song song vuông góc và không lật giữa hai vòng liền nhau', () => {
  const o = ongKho();
  let prev = o.khung(0);
  let maxAngle = 0;
  for (let i = 1; i <= o.buoc; i++) {
    const f = o.khung(i / o.buoc);
    assert.ok(Math.abs(f.t.dot(f.n)) < 1e-6, 'pháp tuyến vuông góc tiếp tuyến');
    assert.ok(Math.abs(f.b.dot(f.n)) < 1e-6);
    maxAngle = Math.max(maxAngle, Math.acos(Math.min(1, f.n.dot(prev.n))));
    prev = f;
  }
  // mỗi bước xoay không quá vài độ: không có cú lật nửa vòng như khung Frenet ở đoạn thẳng rồi cong
  assert.ok(maxAngle < THREE.MathUtils.degToRad(12), `góc xoay lớn nhất ${THREE.MathUtils.radToDeg(maxAngle).toFixed(1)} độ`);
});

test('ống quét: vòng cắt cách đều theo độ dài cung dù điểm điều khiển thưa và trùng', () => {
  const o = ongKho();
  const gaps = o.diemTam.slice(1).map((p, i) => p.distanceTo(o.diemTam[i]));
  const mean = gaps.reduce((a, b) => a + b, 0) / gaps.length;
  for (const g of gaps) assert.ok(Math.abs(g - mean) / mean < 0.1, `khoảng ${g} lệch khỏi ${mean}`);
  for (const g of o.geometry.getAttribute('position').array) assert.ok(Number.isFinite(g));
});

test('ống quét: tất định (hai lần dựng cho cùng đỉnh) và mọc dần theo vòng', () => {
  const a = ongKho().geometry.getAttribute('position').array;
  const b = ongKho().geometry.getAttribute('position').array;
  assert.deepEqual(Array.from(a), Array.from(b));
  const o = ongKho();
  moDan(o.geometry, 0.5);
  const {draw} = {draw: o.geometry.drawRange.count};
  assert.equal(draw % (o.canh * 6), 0, 'cắt đúng ranh giới vòng, không cắt giữa vòng');
});

test('tiết diện elip: điểm trên mặt nằm đúng bán kính rx, ry', () => {
  const o = taoOng({duong: [[0, 0, 0], [0, 0, 10]], banKinh: () => [2, 1], canh: 16, huongLen: [1, 0, 0]});
  const f = o.khung(0.5);
  const c = o.tam(0.5);
  const p0 = o.viTri(0.5, 0);
  const p1 = o.viTri(0.5, Math.PI / 2);
  assert.ok(Math.abs(p0.clone().sub(c).dot(f.n) - 2) < 1e-3);
  assert.ok(Math.abs(p1.clone().sub(c).dot(f.b) - 1) < 1e-3);
});

test('mạch bám mặt: mọi điểm của nhánh nằm gần mặt cơ quan, tất định', () => {
  const be = taoOng({duong: [[0, 0, 0], [0, 0, 20], [10, 0, 40]], banKinh: () => [8, 6], canh: 48, huongLen: [0, 1, 0]});
  const tuyChon = {be, hatGiong: 3, doSau: 2, goc: [{u: 0.5, a: 0.4, huong: Math.PI, banKinh: 0.5, dai: 8, nang: 0.8}]};
  const c1 = taoCayMach(tuyChon);
  const c2 = taoCayMach(tuyChon);
  assert.equal(c1.nhanh.length, c2.nhanh.length);
  assert.ok(c1.nhanh.length >= 3, 'có rẽ nhánh');
  assert.deepEqual(Array.from(c1.geometry.getAttribute('position').array), Array.from(c2.geometry.getAttribute('position').array));
  for (const n of c1.nhanh) for (const p of n.duong) {
    // khoảng cách tới trục ống phải xấp xỉ bán kính 6..8 cộng phần nâng
    const gan = be.diemTam.reduce((best, q) => Math.min(best, q.distanceTo(p)), Infinity);
    assert.ok(gan > 4 && gan < 10.5, `điểm cách trục ${gan}`);
  }
});

test('mạch bám mặt: chỗ rẽ không có bậc bán kính (nhánh con bắt đầu đúng bằng đầu nhánh cha)', () => {
  const be = taoOng({duong: [[0, 0, 0], [0, 0, 20], [10, 0, 40]], banKinh: () => [8, 6], canh: 48, huongLen: [0, 1, 0]});
  const c = taoCayMach({be, hatGiong: 3, doSau: 2, goc: [{u: 0.5, a: 0.4, huong: Math.PI, banKinh: 0.5, dai: 8, nang: 0.8}]});
  const con = c.nhanh.filter((n) => n.cha >= 0);
  assert.ok(con.length >= 2);
  for (const n of con) {
    const cha = c.nhanh[n.cha];
    const rDauCon = n.ong.matCat(0).rx;
    const rCuoiCha = cha.ong.matCat(1).rx;
    assert.ok(Math.abs(rDauCon - rCuoiCha) < 1e-6, `bậc bán kính ${rDauCon} so với ${rCuoiCha}`);
  }
});

test('hồng cầu: hình lõm hai mặt, mặt hướng ra ngoài, và vị trí chỉ phụ thuộc t', () => {
  const g = taoHinhHongCau(1);
  g.computeBoundingBox();
  const box = g.boundingBox;
  assert.ok(Math.abs(box.max.x - 1) < 0.05, 'bán kính 1');
  assert.ok(box.max.y > 0.28 && box.max.y < 0.35, 'dày nhất khoảng 0.31 bán kính (mỗi mặt)');
  // đỉnh phía trên ở tâm lõm sâu hơn mép dày
  const pos = g.getAttribute('position');
  const nor = g.getAttribute('normal');
  let k = 0;
  for (let i = 0; i < pos.count; i++) if (pos.getY(i) > pos.getY(k)) k = i;
  assert.ok(nor.getY(k) > 0, 'pháp tuyến ở mặt trên hướng lên');

  const ong = taoOng({duong: [[0, 0, 0], [0, 0, 20]], banKinh: () => 2, canh: 16});
  const d = taoDongMau({ong, banKinhTe: 0.3, tocDo: 4, hatGiong: 'k'});
  assert.ok(d.te.length > 50);
  const m1 = new THREE.Matrix4();
  const m2 = new THREE.Matrix4();
  tinhMaTran(d, 7, 3.25, m1);
  tinhMaTran(d, 3, 9.1, new THREE.Matrix4());
  tinhMaTran(d, 7, 3.25, m2);
  assert.deepEqual(m1.elements, m2.elements);
  // tế bào luôn nằm trong lòng ống
  for (let i = 0; i < d.te.length; i += 5) {
    const p = new THREE.Vector3().setFromMatrixPosition(tinhMaTran(d, i, 2.2, new THREE.Matrix4()));
    assert.ok(Math.hypot(p.x, p.y) < 2.0, `tế bào ${i} ngoài lòng ống`);
  }
});