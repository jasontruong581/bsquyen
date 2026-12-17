/* Test lớp chuyển chương mượt của V022 (chuyen-chuong.ts). Cần timeline giọng bản đầy đủ (public/benh-tieu-duong-day-du, không đưa vào git): thiếu thì bỏ qua phần dùng mốc thật. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {laTimelineUocLuong} from '../../scripts/uoc-luong.mjs';

const goc = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'public');
const co = fs.existsSync(path.join(goc, 'benh-tieu-duong-day-du', 'timeline.json'));
const skip = (!co && 'thiếu timeline giọng') || (laTimelineUocLuong('benh-tieu-duong-day-du') && 'timeline ước lượng, cần giọng thật');

test('heSoRanh: 0 ngoài cửa sổ, 1 ở hai khung quanh ranh, vào tăng đều, ra giảm đều', {skip}, async () => {
  const {heSoRanh} = await import('./chuyen-chuong');
  for (const [vao, ra] of [[14, 12], [20, 16], [12, 10]]) {
    const b = 1000;
    assert.equal(heSoRanh(b - vao - 1, b, vao, ra), 0);
    assert.equal(heSoRanh(b - vao, b, vao, ra), 0);
    assert.equal(heSoRanh(b + ra, b, vao, ra), 0);
    assert.equal(heSoRanh(b + ra + 1, b, vao, ra), 0);
    assert.equal(heSoRanh(b - 1, b, vao, ra), 1);
    assert.equal(heSoRanh(b, b, vao, ra), 1);
    for (let f = b - vao; f < b - 1; f++) assert.ok(heSoRanh(f + 1, b, vao, ra) > heSoRanh(f, b, vao, ra), `vào tăng ngặt ở ${f - b}`);
    for (let f = b; f < b + ra; f++) assert.ok(heSoRanh(f + 1, b, vao, ra) < heSoRanh(f, b, vao, ra), `ra giảm ngặt ở ${f - b}`);
    for (let f = b - vao - 3; f <= b + ra + 3; f++) {
      const a = heSoRanh(f, b, vao, ra);
      assert.ok(a >= 0 && a <= 1);
    }
  }
});

test('heSoRanh: vào và ra đối xứng theo cấu hình (cùng đường cong smoothstep, ra phản chiếu vào khi vao-1 = ra)', {skip}, async () => {
  const {heSoRanh} = await import('./chuyen-chuong');
  const b = 500;
  const n = 13; // vao = 14 → vao-1 = 13 = ra
  for (let k = 0; k <= n; k++) {
    const vaoK = heSoRanh(b - 1 - k, b, n + 1, n); // k khung trước khung kín
    const raK = heSoRanh(b + k, b, n + 1, n); // k khung sau khung ranh
    assert.ok(Math.abs(vaoK - raK) < 1e-12, `k=${k}: vào ${vaoK} ra ${raK}`);
  }
});

test('bảng ranh: chỉ các ranh 2→3, 3→4, 4→5, 5→6, 6→7; không chạm 0→1, 1→2, 7→8', {skip}, async () => {
  const {RANH_CHUYEN, heSoChuyenChuong, ranhTaiKhung} = await import('./chuyen-chuong');
  const {chuongs} = await import('./moc-day-du');
  const khungBatDauChuong = (i: number) => Math.round(chuongs[i].start * 30);
  assert.deepEqual(RANH_CHUYEN.map((r) => r.chuong), [3, 4, 5, 6, 7]);
  for (const ch of [1, 2, 8]) {
    const b = khungBatDauChuong(ch);
    for (let f = b - 60; f <= b + 60; f++) {
      assert.equal(heSoChuyenChuong(f), 0, `ranh vào Chương ${ch}, khung ${f}`);
      assert.equal(ranhTaiKhung(f), undefined);
    }
  }
  // cửa sổ các ranh không chồng nhau và không lẫn vào ranh khác
  const cuaSo = RANH_CHUYEN.map((r) => [khungBatDauChuong(r.chuong) - r.vao, khungBatDauChuong(r.chuong) + r.ra]);
  cuaSo.forEach(([a, z], i) => {
    if (i > 0) assert.ok(a > cuaSo[i - 1][1], `cửa sổ ${i} chồng cửa sổ trước`);
    assert.ok(z > a);
  });
});

test('bảng ranh: 0 ngoài cửa sổ, 1 đúng ở ranh, ranh 4→5 dài nhất, cửa sổ vào nằm gọn trong khoảng nghỉ không lời', {skip}, async () => {
  const {RANH_CHUYEN, heSoChuyenChuong} = await import('./chuyen-chuong');
  const {chuongs} = await import('./moc-day-du');
  const khungBatDauChuong = (i: number) => Math.round(chuongs[i].start * 30);
  const {canh, tu} = await import('./moc-day-du');
  for (const r of RANH_CHUYEN) {
    const b = khungBatDauChuong(r.chuong);
    assert.equal(heSoChuyenChuong(b - 1), 1, `Chương ${r.chuong} khung ranh-1`);
    assert.equal(heSoChuyenChuong(b), 1, `Chương ${r.chuong} khung ranh`);
    assert.equal(heSoChuyenChuong(b - r.vao - 1), 0);
    assert.equal(heSoChuyenChuong(b + r.ra + 1), 0);
    // lời cuối chương trước đã đọc xong trước khi lớp phủ bắt đầu mờ vào (khoảng nghỉ không lời)
    const i = canh.findIndex((c) => c.chuong !== undefined && khungBatDauChuong(r.chuong) === Math.round(c.batDau * 30));
    assert.ok(i > 0, `không tìm thấy cảnh đầu Chương ${r.chuong}`);
    const truoc = tu(canh[i - 1].id);
    const hetLoi = truoc[truoc.length - 1].t1 * 30;
    assert.ok(b - r.vao >= hetLoi, `Chương ${r.chuong}: lớp phủ bắt đầu ${b - r.vao} trước khi lời cuối hết (${hetLoi.toFixed(1)})`);
    // lời đầu chương: phụ đề vẽ trên lớp phủ nên không bị che; cảnh còn hiện qua lớp phủ (độ che < 1) và lớp phủ hết trong ≤ 0,55 s
    const dauLoi = Math.round(tu(canh[i].id)[0].t0 * 30);
    assert.ok(heSoChuyenChuong(dauLoi) < 1, `Chương ${r.chuong}: khung có chữ phụ đề đầu bị che kín`);
    assert.ok(r.ra <= 16 && r.vao <= 20);
  }
  const dai = (r: (typeof RANH_CHUYEN)[number]) => r.vao + r.ra;
  const r45 = RANH_CHUYEN.find((r) => r.chuong === 5)!;
  assert.ok(RANH_CHUYEN.every((r) => r === r45 || dai(r) < dai(r45)));
});

test('kieuLopChuyen: null ngoài cửa sổ; ranh có tâm là gradient lúc vào, màu đặc lúc ra', {skip}, async () => {
  const {kieuLopChuyen, RANH_CHUYEN} = await import('./chuyen-chuong');
  const {chuongs} = await import('./moc-day-du');
  const khungBatDauChuong = (i: number) => Math.round(chuongs[i].start * 30);
  const b5 = khungBatDauChuong(5);
  const r5 = RANH_CHUYEN.find((r) => r.chuong === 5)!;
  assert.equal(kieuLopChuyen(b5 - r5.vao - 1), null);
  assert.equal(kieuLopChuyen(b5 - r5.vao), null); // độ che 0
  const vao = kieuLopChuyen(b5 - 10)!;
  assert.match(vao.background, /^radial-gradient/);
  assert.ok(vao.opacity > 0 && vao.opacity < 1);
  const kin = kieuLopChuyen(b5)!;
  assert.equal(kin.opacity, 1);
  assert.equal(kin.background, r5.mau);
  const kinVao = kieuLopChuyen(b5 - 1)!; // gradient đã lan hết khung (phần đặc tới 100%)
  assert.match(kinVao.background, /100%/);
  const ra = kieuLopChuyen(b5 + 4)!;
  assert.equal(ra.background, r5.mau);
  const b3 = khungBatDauChuong(3);
  assert.equal(kieuLopChuyen(b3 - 5)!.background, '#fbf1e1');
});
