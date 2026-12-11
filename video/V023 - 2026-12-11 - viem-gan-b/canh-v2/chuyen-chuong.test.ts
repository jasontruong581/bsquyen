/* Test bảng ranh và lớp chuyển chương của V023 (chuyen-chuong.ts). Cần timeline giọng (public/viem-gan-b, không đưa vào git): thiếu thì bỏ qua. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const goc = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'public');
const skip = !fs.existsSync(path.join(goc, 'viem-gan-b', 'timeline.json')) && 'thiếu timeline giọng V023';

const batDau = async () => {
  const {chuongs} = await import('./moc-day-du');
  return (i: number) => Math.round(chuongs[i].start * 30);
};

test('bảng ranh V023: dip ở 2→3, 3→4, 5→6, 6→7 và 4→5 tạm; không chạm các ranh nối bằng vật 0→1, 1→2, 7→8', {skip}, async () => {
  const {RANH_CHUYEN, KIEU_RANH, CAU_NOI_4_5_DA_CO_VAT, heSoChuyenChuong, ranhTaiKhung} = await import('./chuyen-chuong');
  const b = await batDau();
  assert.equal(CAU_NOI_4_5_DA_CO_VAT, false);
  assert.deepEqual(RANH_CHUYEN.map((r) => r.chuong), [3, 4, 5, 6, 7]);
  assert.deepEqual(KIEU_RANH.filter((r) => r.kieu === 'vat').map((r) => r.chuong), [1, 2, 8]);
  assert.equal(KIEU_RANH.find((r) => r.chuong === 5)!.kieu, 'cua-so');
  assert.deepEqual(KIEU_RANH.map((r) => r.chuong), [1, 2, 3, 4, 5, 6, 7, 8]);
  for (const ch of [1, 2, 8]) {
    for (let f = b(ch) - 60; f <= b(ch) + 60; f++) {
      assert.equal(heSoChuyenChuong(f), 0, `ranh vào Chương ${ch}, khung ${f}`);
      assert.equal(ranhTaiKhung(f), undefined);
    }
  }
  // cửa sổ các ranh không chồng nhau
  const cuaSo = RANH_CHUYEN.map((r) => [b(r.chuong) - r.vao, b(r.chuong) + r.ra]);
  cuaSo.forEach(([a, z], i) => {
    if (i > 0) assert.ok(a > cuaSo[i - 1][1], `cửa sổ ${i} chồng cửa sổ trước`);
    assert.ok(z > a);
  });
});

test('bảng ranh V023: 0 ngoài cửa sổ, 1 đúng ở ranh, mờ vào nằm gọn trong khoảng nghỉ không lời, phụ đề đầu chương không bị che kín', {skip}, async () => {
  const {RANH_CHUYEN, heSoChuyenChuong} = await import('./chuyen-chuong');
  const {canh, tu} = await import('./moc-day-du');
  const b = await batDau();
  for (const r of RANH_CHUYEN) {
    assert.equal(heSoChuyenChuong(b(r.chuong) - 1), 1, `Chương ${r.chuong} khung ranh-1`);
    assert.equal(heSoChuyenChuong(b(r.chuong)), 1, `Chương ${r.chuong} khung ranh`);
    assert.equal(heSoChuyenChuong(b(r.chuong) - r.vao - 1), 0);
    assert.equal(heSoChuyenChuong(b(r.chuong) + r.ra + 1), 0);
    const i = canh.findIndex((c) => c.chuong !== undefined && b(r.chuong) === Math.round(c.batDau * 30));
    assert.ok(i > 0, `không tìm thấy cảnh đầu Chương ${r.chuong}`);
    const truoc = tu(canh[i - 1].id);
    const hetLoi = truoc[truoc.length - 1].t1 * 30;
    assert.ok(b(r.chuong) - r.vao >= hetLoi, `Chương ${r.chuong}: lớp phủ bắt đầu ${b(r.chuong) - r.vao} trước khi lời cuối hết (${hetLoi.toFixed(1)})`);
    const dauLoi = Math.round(tu(canh[i].id)[0].t0 * 30);
    assert.ok(heSoChuyenChuong(dauLoi) < 1, `Chương ${r.chuong}: khung có chữ phụ đề đầu bị che kín`);
  }
});

test('heSoRanh: vào tăng ngặt, ra giảm ngặt, ngoài cửa sổ bằng 0', {skip}, async () => {
  const {heSoRanh} = await import('./chuyen-chuong');
  for (const [vao, ra] of [[14, 12], [20, 16], [12, 10]]) {
    const b = 1000;
    assert.equal(heSoRanh(b - vao - 1, b, vao, ra), 0);
    assert.equal(heSoRanh(b + ra + 1, b, vao, ra), 0);
    assert.equal(heSoRanh(b - 1, b, vao, ra), 1);
    assert.equal(heSoRanh(b, b, vao, ra), 1);
    for (let f = b - vao; f < b - 1; f++) assert.ok(heSoRanh(f + 1, b, vao, ra) > heSoRanh(f, b, vao, ra));
    for (let f = b; f < b + ra; f++) assert.ok(heSoRanh(f + 1, b, vao, ra) < heSoRanh(f, b, vao, ra));
  }
});

test('kieuLopChuyen: null ngoài cửa sổ; ranh 4→5 (tạm) là gradient sáng lên từ giữa lúc vào, màu đặc lúc ra; ranh khác màu kem', {skip}, async () => {
  const {kieuLopChuyen, RANH_CHUYEN} = await import('./chuyen-chuong');
  const b = await batDau();
  const r5 = RANH_CHUYEN.find((r) => r.chuong === 5)!;
  assert.equal(kieuLopChuyen(b(5) - r5.vao - 1), null);
  assert.equal(kieuLopChuyen(b(5) - r5.vao), null);
  const vao = kieuLopChuyen(b(5) - 10)!;
  assert.match(vao.background, /^radial-gradient/);
  assert.ok(vao.opacity > 0 && vao.opacity < 1);
  assert.equal(kieuLopChuyen(b(5))!.background, r5.mau);
  assert.equal(kieuLopChuyen(b(5) + 4)!.background, r5.mau);
  assert.equal(kieuLopChuyen(b(3) - 5)!.background, '#fbf1e1');
});
