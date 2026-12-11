import test from 'node:test';
import assert from 'node:assert/strict';
import {cua, diemVong, docKyTu, duongHuyet, muot, nhanChongToiDa, rungKyTu, thoiGianViet, tiLeTrongKhung, toLichBay, vongMuc} from './giay-math';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);
const HOME = {x: 960, y: 540};

test('muot/cua: kẹp 0..1, cửa bật rồi tắt', () => {
  assert.equal(muot(0, 1, 2), 0);
  assert.equal(muot(9, 1, 2), 1);
  near(muot(2, 1, 2), 0.5);
  assert.equal(cua(0, 1, 5), 0);
  assert.equal(cua(3, 1, 5), 1);
  assert.equal(cua(6, 1, 5), 0);
});

test('vongMuc: lặp lại được theo hạt giống, khác nhau giữa hạt giống, đủ điểm, nét cuối vượt ra ngoài nét đầu', () => {
  const a = vongMuc(500, 400, 120, 90, 3);
  assert.equal(a, vongMuc(500, 400, 120, 90, 3));
  assert.notEqual(a, vongMuc(500, 400, 120, 90, 4));
  assert.ok(a.startsWith('M '));
  assert.equal(a.split(" L ").length, 85);
  const d0 = diemVong(500, 400, 120, 90, 3, 0);
  const d1 = diemVong(500, 400, 120, 90, 3, 1);
  const r = (p: {x: number; y: number}) => Math.hypot((p.x - 500) / 120, (p.y - 400) / 90);
  assert.ok(r(d1) > r(d0) - 0.2, 'vòng không co vào trong');
  // mọi điểm nằm quanh ô-van, không bay xa
  for (let i = 0; i <= 20; i++) assert.ok(r(diemVong(500, 400, 120, 90, 3, i / 20)) < 1.35 && r(diemVong(500, 400, 120, 90, 3, i / 20)) > 0.85);
});

test('docKyTu: ký tự đi lần lượt, đầu 0 cuối 1', () => {
  assert.equal(docKyTu(0, 10, 0), 0);
  assert.equal(docKyTu(1, 10, 9), 1);
  assert.ok(docKyTu(0.5, 10, 2) > docKyTu(0.5, 10, 6));
  assert.ok(docKyTu(0.5, 10, 2) >= 0 && docKyTu(0.5, 10, 2) <= 1);
});

test('rungKyTu: nhỏ và lặp lại được', () => {
  for (let i = 0; i < 40; i++) {
    const a = rungKyTu(i, 3);
    assert.deepEqual(a, rungKyTu(i, 3));
    assert.ok(Math.abs(a.dy) <= 1.7 && Math.abs(a.rot) <= 2.1);
  }
});

test('thoiGianViet: tỉ lệ số ký tự, có chặn trên và dưới', () => {
  assert.equal(thoiGianViet(2), 0.5);
  near(thoiGianViet(20), 1.1);
  assert.equal(thoiGianViet(500), 1.5);
});

test('tiLeTrongKhung: trong hẳn = 1, ngoài hẳn = 0, nửa khung = 0,5', () => {
  const cam = {x: 960, y: 540, z: 1};
  assert.equal(tiLeTrongKhung({x0: 800, y0: 400, x1: 1100, y1: 700}, cam, 1, HOME), 1);
  assert.equal(tiLeTrongKhung({x0: 3000, y0: 400, x1: 3300, y1: 700}, cam, 1, HOME), 0);
  near(tiLeTrongKhung({x0: 1820, y0: 400, x1: 2020, y1: 700}, cam, 1, HOME), 0.5);
  // máy quay dịch sang phải thì vật bên phải đi vào khung
  const sang = {x: 2400, y: 540, z: 1};
  assert.ok(tiLeTrongKhung({x0: 2800, y0: 400, x1: 3000, y1: 700}, sang, 1, HOME) > 0.99);
  assert.equal(tiLeTrongKhung({x0: 800, y0: 400, x1: 1000, y1: 700}, sang, 1, HOME), 0);
});

test('toLichBay: bay sang phải, to dần, mờ hẳn ở cuối, khác nhau giữa các tờ', () => {
  const n = 12;
  for (let k = 0; k < n; k++) {
    let x = -Infinity;
    for (let u = 0; u <= 1.0001; u += 0.05) {
      const s = toLichBay(k, n, u);
      assert.ok(s.x >= x - 1e-9, 'x không lùi');
      x = s.x;
    }
    assert.equal(toLichBay(k, n, 0).mo, 1);
    near(toLichBay(k, n, 1).mo, 0);
    assert.ok(toLichBay(k, n, 1).co > toLichBay(k, n, 0).co);
  }
  assert.notDeepEqual(toLichBay(1, n, 0.5), toLichBay(2, n, 0.5));
});

test('duongHuyet: cao đều, hạ nhẹ rồi rơi vào vùng bình thường, không giảm ngược', () => {
  const y = (u: number) => duongHuyet(u);
  assert.ok(y(0) < 0.12 && y(0.3) < 0.12, 'ban đầu cao');
  const nhe = y(0.56) - y(0.3);
  assert.ok(nhe > 0.05 && nhe < 0.22, `hạ nhẹ ${nhe}`);
  assert.ok(y(0.95) > 0.8, 'cuối nằm trong vùng bình thường');
  let prev = -1;
  for (let u = 0; u <= 1; u += 0.01) {
    const v = y(u);
    assert.ok(v >= 0 && v <= 1);
    assert.ok(v >= prev - 0.03, 'chỉ gợn nhẹ, không đi lên đáng kể');
    prev = v;
  }
});

test('nhanChongToiDa: đóng trước mở khi trùng giờ', () => {
  assert.equal(
    nhanChongToiDa([
      {tu: 0, den: 2},
      {tu: 2, den: 4},
      {tu: 3, den: 5},
    ]),
    2,
  );
  assert.equal(nhanChongToiDa([]), 0);
});
