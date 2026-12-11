import test from 'node:test';
import assert from 'node:assert/strict';
import {makeTrucGay, namTaiThoiDiem, nhanNam} from './truc-gay';
import {chiaCumPhuDe} from './phu-de-chia';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);

test('trục gãy: đoạn cổ đại nén, tăng đơn điệu, khớp đầu cuối', () => {
  const tr = makeTrucGay(
    [
      {tu: -1550, den: 200, rong: 1},
      {tu: 1600, den: 2026, rong: 6},
    ],
    100,
    1700,
    60,
  );
  near(tr.xOf(-1550), 100);
  near(tr.xOf(2026), 1800);
  assert.equal(tr.gay.length, 1);
  assert.ok(tr.xOf(200) < tr.gay[0] && tr.gay[0] < tr.xOf(1600));
  near(tr.xOf(1600) - tr.xOf(200), 60);
  // đoạn hiện đại dài hơn hẳn: 426 năm chiếm nhiều chỗ hơn 1750 năm cổ đại
  assert.ok(tr.xOf(2026) - tr.xOf(1600) > 3 * (tr.xOf(200) - tr.xOf(-1550)));
  let prev = -Infinity;
  for (const n of [-1550, -500, 0, 200, 900, 1600, 1674, 1869, 1921, 2026, 2100]) {
    const x = tr.xOf(n);
    assert.ok(x >= prev - 1e-9, `nam ${n} lùi`);
    prev = x;
  }
  assert.ok(tr.xOf(900) > tr.xOf(200) && tr.xOf(900) < tr.xOf(1600), 'năm trong khoảng hở nằm trong khe');
});

test('trục gãy: báo lỗi đoạn sai', () => {
  assert.throws(() => makeTrucGay([], 0, 100), /ít nhất/);
  assert.throws(() => makeTrucGay([{tu: 5, den: 5, rong: 1}], 0, 100), /lớn hơn/);
  assert.throws(() => makeTrucGay([{tu: 0, den: 10, rong: 1}, {tu: 5, den: 20, rong: 1}], 0, 100), /chồng/);
});

test('namTaiThoiDiem: nội suy giữa các mốc, giữ hai đầu', () => {
  const keys = [{t: 2, nam: 1900}, {t: 6, nam: 1920}, {t: 8, nam: 1922}];
  assert.equal(namTaiThoiDiem(0, keys), 1900);
  assert.equal(namTaiThoiDiem(4, keys), 1910);
  assert.equal(namTaiThoiDiem(7, keys), 1921);
  assert.equal(namTaiThoiDiem(99, keys), 1922);
});

test('nhanNam: TCN cho số âm', () => {
  assert.equal(nhanNam(-1550), '1550 TCN');
  assert.equal(nhanNam(1922), '1922');
});

const w = (text: string, t0: number, t1: number) => ({text, t0, t1});
const chuoi = (txt: string, bat = 0, buoc = 0.4) => txt.split(' ').map((s, i) => w(s, bat + i * buoc, bat + i * buoc + buoc * 0.9));

test('chiaCumPhuDe: mọi cụm ≤ maxChars, giữ đủ chữ theo thứ tự, không chồng giờ', () => {
  const words = chuoi(
    'Nghiệm pháp dung nạp glucose đo đường huyết lúc đói rồi đo lại hai giờ sau khi uống nước đường, để biết cơ thể xử lý đường tốt đến đâu. Hiểu Đúng Y Khoa.',
  );
  const cum = chiaCumPhuDe(words);
  assert.deepEqual(cum.flatMap((c) => c.words.map((x) => x.text)), words.map((x) => x.text));
  for (const c of cum) {
    assert.ok(c.words.map((x) => x.text).join(' ').length <= 84, c.words.map((x) => x.text).join(' '));
    assert.ok(c.to > c.from);
  }
  cum.forEach((c, i) => i && assert.ok(c.from >= cum[i - 1].to - 1e-9));
  assert.ok(cum.length >= 3);
});

test('chiaCumPhuDe: câu dài tách ở dấu phẩy, câu ngắn tách ở dấu chấm, chỗ nghỉ dài tách cụm', () => {
  const dai = chiaCumPhuDe(chuoi('Insulin là chiếc chìa khóa mở cửa cho đường vào tế bào, vì vậy khi thiếu chìa thì đường ở lại trong máu và dần dần gây hại cho mạch nhỏ'));
  assert.ok(dai[0].words[dai[0].words.length - 1].text.endsWith(','));
  const ngan = chiaCumPhuDe([...chuoi('Một câu. Hai câu.', 0)]);
  assert.equal(ngan.length, 2);
  const nghi = chiaCumPhuDe([w('a', 0, 0.2), w('b', 2, 2.2)]);
  assert.equal(nghi.length, 2);
});
