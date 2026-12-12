/* Test bộ vật V024: phần thuần (vat-mo-chung.ts: nội suy mức 1..4, màu) và quy tắc của chủ kênh trên mã nguồn vật (vat-mo.tsx, bieu-tuong-gan-mo.tsx).
   Hình dựng được kiểm bằng tờ mẫu V024-mau-vat (mau-vat-mo.tsx); test này không dựng SVG vì vật kéo theo ảnh của V022, node không nạp được. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {MAU_MO, bam, clamp01, noiSuyMuc} from './vat-mo-chung';

const day = path.dirname(fileURLToPath(import.meta.url));

test('noiSuyMuc: đúng mốc ở mức 1, 2, 3, 4, tuyến tính ở giữa và kẹp ngoài 1..4', () => {
  const ys: [number, number, number, number] = [0, 10, 20, 40];
  assert.deepEqual([1, 2, 3, 4].map((m) => noiSuyMuc(m, ys)), [0, 10, 20, 40]);
  assert.equal(noiSuyMuc(1.5, ys), 5);
  assert.equal(noiSuyMuc(3.5, ys), 30);
  assert.equal(noiSuyMuc(0, ys), 0);
  assert.equal(noiSuyMuc(9, ys), 40);
});

test('bam ổn định trong 0..1; clamp01 kẹp', () => {
  assert.equal(bam(3, 7), bam(3, 7));
  for (let i = 0; i < 50; i++) assert.ok(bam(i, i * 3) >= 0 && bam(i, i * 3) < 1);
  assert.deepEqual([clamp01(-1), clamp01(0.4), clamp01(7)], [0, 0.4, 1]);
});

test('màu mỡ vàng bơ nhạt khác cam đất của "viêm" và vàng da', () => {
  assert.equal(MAU_MO.mo, '#F3DC97');
  assert.equal(MAU_MO.moVien, '#B98F3A');
  assert.equal(MAU_MO.quang, '#D9753A');
  assert.notEqual(MAU_MO.mo, MAU_MO.quang);
});

for (const tep of ['vat-mo.tsx', 'bieu-tuong-gan-mo.tsx']) {
  test(`${tep}: không dùng vật virus của V023 (Virus, CoVang, ManhGhep, MaiChe, GiotTim), không mắt hay nét mặt, không đỏ báo động`, () => {
    const src = fs.readFileSync(path.join(day, tep), 'utf8');
    const code = src.replace(/\/\*[\s\S]*?\*\//g, '');
    for (const ten of ['Virus', 'CoVang', 'ManhGhep', 'MaiChe', 'GiotTim']) assert.ok(!new RegExp(`\\b${ten}\\b`).test(code), `${tep} dùng ${ten}`);
    assert.ok(!/<Mat\b|\bMat\b.*from/.test(code), `${tep} dùng Mat (mắt)`);
    assert.ok(!/#ff0000|#f00\b|#e53935|#d32f2f|#ff3b30|red/i.test(code), `${tep} có màu đỏ báo động`);
  });
}