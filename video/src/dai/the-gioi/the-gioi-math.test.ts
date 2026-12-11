import test from 'node:test';
import assert from 'node:assert/strict';
import {bezierAngle, bezierAt, doChuyenDong, inView, layerCam, layerTransform, makeCamera, nhanDongThoiToiDa, smooth, thuatNguLanDau, toScreen, viewRect, type CamKey} from './the-gioi-math';

const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);
const KEYS: CamKey[] = [
  [0, 1000, 500, 1],
  [2, 1400, 600, 1.5],
  [5, 1800, 700, 1.2],
  [8, 2000, 700, 2],
];
const HOME = {x: 1000, y: 500};

test('makeCamera: đi đúng qua các mốc (khi tắt trôi nhẹ), giữ nguyên ngoài đoạn mốc', () => {
  const cam = makeCamera(KEYS, {troi: false});
  for (const [t, x, y, z] of KEYS) {
    const c = cam(t);
    near(c.x, x);
    near(c.y, y);
    near(c.z, z);
  }
  assert.deepEqual(cam(-3), {x: 1000, y: 500, z: 1});
  near(cam(99).z, 2);
});

test('makeCamera: vận tốc liên tục qua mốc (không khựng)', () => {
  const cam = makeCamera(KEYS, {troi: false});
  const d = 1e-4;
  for (const t of [2, 5]) {
    const before = (cam(t).x - cam(t - d).x) / d;
    const after = (cam(t + d).x - cam(t).x) / d;
    near(before, after, 0.05);
    assert.ok(Math.abs(before) > 10, 'qua mốc giữa vẫn đang chạy');
  }
});

test('makeCamera: mốc có hệ số vận tốc 0 thì dừng hẳn tại mốc (cú lia nhanh ease vào/ra), không vọt quá mốc', () => {
  const cam = makeCamera([[0, 0, 0, 1], [2, 100, 0, 1, 0], [2.5, 1100, 0, 1, 0], [5, 1200, 0, 1]], {troi: false});
  const d = 1e-6;
  near((cam(2 + d).x - cam(2).x) / d, 0, 0.5);
  near((cam(2.5).x - cam(2.5 - d).x) / d, 0, 0.5);
  for (let t = 2; t <= 2.5; t += 0.01) {
    const x = cam(t).x;
    assert.ok(x >= 100 - 1e-6 && x <= 1100 + 1e-6, `vọt quá mốc ở ${t}: ${x}`);
  }
});

test('makeCamera: độ phóng nội suy theo log nên luôn dương, trôi nhẹ không vượt biên độ', () => {
  const cam = makeCamera(KEYS);
  for (let t = 0; t <= 8; t += 0.05) {
    const c = cam(t);
    assert.ok(c.z > 0);
  }
  const still = makeCamera([[0, 100, 100, 1], [10, 100, 100, 1]]);
  for (let t = 0; t <= 10; t += 0.1) {
    const c = still(t);
    assert.ok(Math.abs(c.x - 100) <= 6 + 1e-9 && Math.abs(c.z - 1) <= 0.005 + 1e-9);
  }
});

test('makeCamera: từ chối mốc không tăng dần', () => {
  assert.throws(() => makeCamera([[0, 0, 0, 1], [0, 1, 1, 1]]));
  assert.throws(() => makeCamera([[0, 0, 0, 1]]));
});

test('layerCam: f=1 là máy quay chính, f=0 đứng yên ở điểm nhà, độ phóng đổi f lần', () => {
  const cam = {x: 1400, y: 600, z: 1.5};
  assert.deepEqual(layerCam(cam, 1, HOME), cam);
  assert.deepEqual(layerCam(cam, 0, HOME), {x: 1000, y: 500, z: 1});
  const c = layerCam(cam, 0.4, HOME);
  near(c.x, 1160);
  near(c.y, 540);
  near(c.z, 1.2);
  near(layerCam(cam, 1.3, HOME).z, 1.65);
});

test('toScreen: tâm máy quay của lớp luôn rơi vào giữa khung; lớp xa trượt ít hơn lớp chính', () => {
  const cam = {x: 1400, y: 600, z: 1.5};
  const s = toScreen({x: 1400, y: 600}, cam, 1, HOME);
  near(s.x, 960);
  near(s.y, 540);
  // điểm cách tâm 100 px thế giới nằm cách 150 px trên màn hình ở lớp chính
  near(toScreen({x: 1500, y: 600}, cam, 1, HOME).x, 960 + 150);
  // máy quay dời sang phải 400: điểm ở lớp chính trượt 400*z, lớp 0,4 trượt ít hơn
  const p = {x: 1200, y: 500};
  const cam0 = {x: 1000, y: 500, z: 1};
  const cam1 = {x: 1400, y: 500, z: 1};
  const dMain = toScreen(p, cam0, 1, HOME).x - toScreen(p, cam1, 1, HOME).x;
  const dFar = toScreen(p, cam0, 0.4, HOME).x - toScreen(p, cam1, 0.4, HOME).x;
  near(dMain, 400);
  near(dFar, 160);
});

test('layerTransform khớp toScreen', () => {
  const cam = {x: 1400, y: 600, z: 1.5};
  const m = /translate\(([-\d.]+) ([-\d.]+)\) scale\(([\d.]+)\)/.exec(layerTransform(cam, 1, HOME))!;
  const [tx, ty, sc] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const p = {x: 1234, y: 567};
  const s = toScreen(p, cam, 1, HOME);
  near(tx + p.x * sc, s.x, 0.05);
  near(ty + p.y * sc, s.y, 0.05);
});

test('viewRect và inView: chỉ vẽ cái nằm trong khung', () => {
  const cam = {x: 1000, y: 500, z: 2};
  const v = viewRect(cam, 1, HOME);
  near(v.x1 - v.x0, 960);
  near(v.y1 - v.y0, 540);
  assert.ok(inView({x0: 900, y0: 400, x1: 1100, y1: 600}, cam, 1, HOME));
  assert.ok(!inView({x0: 3000, y0: 400, x1: 3200, y1: 600}, cam, 1, HOME));
  assert.ok(inView({x0: 1500, y0: 400, x1: 1600, y1: 600}, cam, 1, HOME, 100));
});

test('doChuyenDong: máy đứng yên đo 0%, máy chạy đều đo 100%', () => {
  const still = (): {x: number; y: number; z: number} => ({x: 500, y: 500, z: 1});
  const r0 = doChuyenDong(still, 0, 10);
  assert.equal(r0.phanTram, 0);
  near(r0.daiNhatDungYen, 10 + 0, 0.2);
  const slide = (t: number) => ({x: 500 + 40 * t, y: 500, z: 1}); // 40 px/s -> 80 px trong 2 s = 4,2% bề ngang
  const r1 = doChuyenDong(slide, 0, 10);
  assert.equal(r1.phanTram, 1);
  assert.equal(r1.daiNhatDungYen, 0);
  const zoom = (t: number) => ({x: 500, y: 500, z: Math.exp(0.03 * t)}); // +6,2% mỗi 2 s
  assert.equal(doChuyenDong(zoom, 0, 10).phanTram, 1);
  const tooSlow = (t: number) => ({x: 500 + 10 * t, y: 500, z: 1}); // 1% bề ngang mỗi 2 s
  assert.equal(doChuyenDong(tooSlow, 0, 10).phanTram, 0);
});

test('doChuyenDong: đoạn đứng yên giữa hai cú chạy được tìm ra', () => {
  const cam = (t: number) => ({x: 500 + (t < 4 ? 60 * t : t > 8 ? 240 + 60 * (t - 8) : 240), y: 500, z: 1});
  const r = doChuyenDong(cam, 0, 12);
  assert.ok(r.phanTram > 0.5 && r.phanTram < 1);
  assert.ok(r.daiNhatDungYen >= 3.5 && r.daiNhatDungYen <= 6.5, String(r.daiNhatDungYen));
});

test('nhanDongThoiToiDa: số nhãn nhiều nhất cùng lúc, nhãn nối đuôi không tính chồng', () => {
  assert.equal(nhanDongThoiToiDa([]), 0);
  assert.equal(
    nhanDongThoiToiDa([
      {tu: 0, den: 2},
      {tu: 2, den: 4},
    ]),
    1,
  );
  assert.equal(
    nhanDongThoiToiDa([
      {tu: 0, den: 3},
      {tu: 1, den: 4},
      {tu: 3.5, den: 5},
    ]),
    2,
  );
  assert.equal(
    nhanDongThoiToiDa([
      {tu: 0, den: 5},
      {tu: 1, den: 4},
      {tu: 2, den: 3},
    ]),
    3,
  );
});

test('smooth: kẹp 0..1, đối xứng quanh 0,5', () => {
  assert.equal(smooth(-5), 0);
  assert.equal(smooth(7), 1);
  near(smooth(0.5), 0.5);
  near(smooth(0.25) + smooth(0.75), 1);
});

test('bezier: điểm đầu/cuối và góc tiếp tuyến', () => {
  const b: [{x: number; y: number}, {x: number; y: number}, {x: number; y: number}, {x: number; y: number}] = [
    {x: 0, y: 0},
    {x: 100, y: 0},
    {x: 200, y: 100},
    {x: 200, y: 300},
  ];
  assert.deepEqual(bezierAt(b, 0), {x: 0, y: 0});
  assert.deepEqual(bezierAt(b, 1), {x: 200, y: 300});
  near(bezierAngle(b, 0), 0);
  near(bezierAngle(b, 1), 90);
});

test('thuatNguLanDau: chỉ chữ xuất hiện đầu tiên của thuật ngữ', () => {
  const words = [
    {text: 'Glucose', t0: 1},
    {text: 'và', t0: 2},
    {text: 'insulin,', t0: 3},
    {text: 'glucose', t0: 4},
    {text: 'Insulin.', t0: 5},
  ];
  const s = thuatNguLanDau(words, ['glucose', 'insulin', 'tuỵ']);
  assert.deepEqual([...s].sort(), [1, 3]);
});

import {GIAY, hinhThang, tiLeCo} from './the-gioi-math';
import {chiaCumTheoCum} from './phu-de-cum';

test('hinhThang: đi từ 0 tới 1, đơn điệu, vận tốc đầu và cuối hợp lý', () => {
  near(hinhThang(0), 0);
  near(hinhThang(1), 1);
  let prev = 0;
  for (let i = 1; i <= 100; i++) {
    const v = hinhThang(i / 100, 0.1, 0.3);
    assert.ok(v >= prev - 1e-12);
    prev = v;
  }
  near(hinhThang(0.5, 0.1, 0.3), (1 / 0.8) * (0.05 + 0.4), 1e-9); // đi đều sau pha tăng tốc
  near(hinhThang(1 - 1e-4, 0.1, 0.3), 1, 1e-3);
});

test('tiLeCo: từ 1 về đúng 1500/1920 để khớp tờ giấy 1500x844', () => {
  near(tiLeCo(0, 1, 3), 1);
  near(tiLeCo(3, 1, 3), 1500 / 1920);
  near(GIAY.x * 2 + GIAY.w, 1920);
  near(GIAY.w * (1080 / 1920), 843.75);
});

const w = (text: string, t0: number, t1: number) => ({text, t0, t1});
const lienTuc = (s: string) => s.split(' ').map((x, i) => w(x, i * 0.2, i * 0.2 + 0.2));

test('chiaCumTheoCum: câu đủ ngắn giữ nguyên một cụm', () => {
  const c = chiaCumTheoCum(lienTuc('Glucose là nguồn năng lượng chính của cơ thể.'));
  assert.equal(c.length, 1);
});

test('chiaCumTheoCum: không để cụm kết thúc bằng "một" hay "chiếc", cụm đều không quá 48 ký tự', () => {
  const c = chiaCumTheoCum(lienTuc('Có thể hình dung insulin như một chiếc chìa khoá mở cửa tế bào cho đường đi vào.'));
  assert.ok(c.length >= 2);
  for (const x of c) {
    const ws = x.words.map((y) => y.text);
    assert.ok(ws.join(' ').length <= 48, ws.join(' '));
    assert.ok(!['một', 'chiếc', 'như'].includes(ws[ws.length - 1]), ws.join(' '));
  }
});

test('chiaCumTheoCum: tách ở dấu phẩy khi câu dài', () => {
  const c = chiaCumTheoCum(lienTuc('Khi cơ thể thiếu insulin, hoặc tế bào không còn đáp ứng tốt với insulin, đường ứ lại trong máu.'));
  assert.equal(c[0].words.map((y) => y.text).join(' '), 'Khi cơ thể thiếu insulin,');
  assert.equal(c[c.length - 1].words.map((y) => y.text).join(' '), 'đường ứ lại trong máu.');
});
