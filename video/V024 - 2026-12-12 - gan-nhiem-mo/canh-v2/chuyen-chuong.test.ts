/* Test bảng ranh và lớp chuyển chương của V024 (chuyen-chuong.ts). Cần timeline giọng (public/gan-nhiem-mo, không đưa vào git): thiếu thì bỏ qua. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const goc = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'public');
const skip = !fs.existsSync(path.join(goc, 'gan-nhiem-mo', 'timeline.json')) && 'thiếu timeline giọng V024';

const batDau = async () => {
  const {chuongs} = await import('./moc-day-du');
  return (i: number) => Math.round(chuongs[i].start * 30);
};

test('bảng ranh V024: 3 vật (0→1, 1→2, 7→8), 1 cửa sổ (4→5), 4 dip (2→3, 3→4, 5→6, 6→7); ranh vật không bị chạm', {skip}, async () => {
  const {RANH_CHUYEN, KIEU_RANH, CAU_NOI_4_5_DA_CO_VAT, heSoChuyenChuong, ranhTaiKhung} = await import('./chuyen-chuong');
  const b = await batDau();
  assert.deepEqual(KIEU_RANH.map((r) => [r.chuong, r.kieu]), [[1, 'vat'], [2, 'vat'], [3, 'dip'], [4, 'dip'], [5, 'cua-so'], [6, 'dip'], [7, 'dip'], [8, 'vat']]);
  // ranh 4→5 chỉ nằm trong bảng dip khi cầu nối thật chưa có (lớp kem ấm sáng tạm)
  assert.deepEqual(RANH_CHUYEN.map((r) => r.chuong), CAU_NOI_4_5_DA_CO_VAT ? [3, 4, 6, 7] : [3, 4, 5, 6, 7]);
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

test('bảng ranh V024: 0 ngoài cửa sổ, 1 đúng ở ranh, mờ vào nằm gọn trong khoảng nghỉ không lời, phụ đề đầu chương không bị che kín', {skip}, async () => {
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

test('kieuLopChuyen: null ngoài cửa sổ; màu kem ở ranh dip thường, kem trầm ở 6→7; ranh 4→5 theo cờ cầu nối thật (chưa có: kem ấm sáng từ giữa khung, có rồi: không lớp phủ)', {skip}, async () => {
  const {kieuLopChuyen, CAU_NOI_4_5_DA_CO_VAT} = await import('./chuyen-chuong');
  const b = await batDau();
  assert.equal(kieuLopChuyen(b(3) - 5)!.background, '#fbf1e1');
  assert.equal(kieuLopChuyen(b(4) - 5)!.background, '#fbf1e1');
  assert.equal(kieuLopChuyen(b(6) - 5)!.background, '#fbf1e1');
  assert.equal(kieuLopChuyen(b(7) - 4)!.background, '#f1e2c8');
  if (CAU_NOI_4_5_DA_CO_VAT) {
    for (let f = b(5) - 30; f <= b(5) + 30; f++) assert.equal(kieuLopChuyen(f), null, `khung ${f} không được có lớp kem`);
  } else {
    assert.ok(kieuLopChuyen(b(5) - 1), 'ranh 4→5 tạm phải có lớp kem ấm sáng');
    assert.equal(kieuLopChuyen(b(5) - 1)!.opacity, 1);
    assert.equal(kieuLopChuyen(b(5) - 40), null);
  }
});