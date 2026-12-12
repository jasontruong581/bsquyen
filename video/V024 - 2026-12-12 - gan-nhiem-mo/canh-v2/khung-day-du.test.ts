/* Test khung ghép V024: mốc/độ dài từ timeline, bảng khe, hợp đồng bốn khe (tên export, chữ ký), khớp script.json và đăng ký composition. Cần public/gan-nhiem-mo/timeline.json (không đưa vào git): thiếu thì bỏ qua. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const day = path.dirname(fileURLToPath(import.meta.url));
const goc = path.join(day, '..', '..', 'public');
const skip = !fs.existsSync(path.join(goc, 'gan-nhiem-mo', 'timeline.json')) && 'thiếu timeline giọng V024';

test('timeline V024: 61 cảnh, 9 chương, tổng khung = ceil(tổng giây x 30) = 14.154', {skip}, async () => {
  const {canh, chuongs, tong, TONG_KHUNG} = await import('./moc-day-du');
  assert.equal(canh.length, 61);
  assert.equal(chuongs.length, 9);
  assert.equal(TONG_KHUNG, Math.ceil(tong * 30));
  assert.equal(TONG_KHUNG, 14154);
  assert.ok(Math.abs(tong - 471.79) < 0.05, `tổng ${tong}`);
  assert.deepEqual(chuongs.map((c) => c.ten), ['Mở đầu', 'Gan nhiễm mỡ là gì', 'Lịch sử tên gọi', 'Cơ chế', 'Nguyên nhân và yếu tố nguy cơ', 'Chẩn đoán', 'Xử lý và phòng ngừa', 'Khi nào cần đi khám hoặc cấp cứu', 'Kết']);
  // đầu chương (giây) theo tài liệu hướng hình
  const dau = [0, 28.16, 65.31, 130.31, 187.94, 247.19, 305.27, 385.15, 431.64];
  chuongs.forEach((c, i) => assert.ok(Math.abs(c.start - dau[i]) < 0.02, `chương ${i} bắt đầu ${c.start}, cần ${dau[i]}`));
});

test('cảnh trong timeline khớp script.json (mã, thứ tự, đầu chương)', {skip}, async () => {
  const {canh, chuongs} = await import('./moc-day-du');
  const script = JSON.parse(fs.readFileSync(path.join(day, '..', 'script.json'), 'utf8'));
  assert.deepEqual(canh.map((c) => c.id), script.scenes.map((s: {id: string}) => s.id));
  assert.deepEqual(canh.filter((c) => c.chuong !== undefined).map((c) => c.chuong), chuongs.map((c) => c.ten));
  // mã cảnh cX-Y: X là số chương, các chương liên tục từ 0 đến 8
  const soChuong = new Set(canh.map((c) => Number(c.id.slice(1, c.id.indexOf('-')))));
  assert.deepEqual([...soChuong], [0, 1, 2, 3, 4, 5, 6, 7, 8]);
});

test('bảng khe: A 0,1,8 · B 2,4 · C 3,7 · D 5,6 (mỗi chương đúng một khe)', {skip}, () => {
  const src = fs.readFileSync(path.join(day, 'day-du-tong.tsx'), 'utf8');
  const m = /KHE_CUA_CHUONG[^=]*=\s*\[([^\]]*)\]/.exec(src);
  assert.ok(m, 'không đọc được KHE_CUA_CHUONG');
  const khe = [...m[1].matchAll(/'([ABCD])'/g)].map((x) => x[1]);
  assert.deepEqual(khe, ['A', 'A', 'B', 'C', 'B', 'D', 'D', 'C', 'A']);
  const theoKhe = (k: string) => khe.flatMap((v, i) => (v === k ? [i] : []));
  assert.deepEqual([theoKhe('A'), theoKhe('B'), theoKhe('C'), theoKhe('D')], [[0, 1, 8], [2, 4], [3, 7], [5, 6]]);
});

test('hợp đồng bốn khe: export PhanA..PhanD nhận KheProps; khe giữ chỗ (hoặc đã dựng) cho đúng các chương của mình', () => {
  const chuong: Record<string, string> = {a: '[0, 1, 8]', b: '[2, 4]', c: '[3, 7]', d: '[5, 6]'};
  for (const k of ['a', 'b', 'c', 'd']) {
    const src = fs.readFileSync(path.join(day, `ch-${k}.tsx`), 'utf8');
    const K = k.toUpperCase();
    assert.match(src, new RegExp(`export const Phan${K} = \\(\\{frame(, hienPhuDe)?\\}: KheProps\\)`), `ch-${k}.tsx thiếu export Phan${K}(KheProps)`);
    assert.ok(src.includes(`chuong={${chuong[k]}}`), `ch-${k}.tsx giữ sai chương, cần ${chuong[k]}`);
    for (const tep of [`chu-${k}.ts`, `ch-${k}-sfx.ts`]) assert.ok(fs.existsSync(path.join(day, tep)), `thiếu ${tep}`);
    const chu = fs.readFileSync(path.join(day, `chu-${k}.ts`), 'utf8');
    assert.ok(chu.includes(`// ----- khe ${K} (${k}_) -----`) && chu.includes(`// ----- hết khe ${K} -----`), `chu-${k}.ts thiếu dòng chú thích khối khoá`);
    const sfx = fs.readFileSync(path.join(day, `ch-${k}-sfx.ts`), 'utf8');
    assert.match(sfx, new RegExp(`export const SFX_${K}: Sfx\\[\\]`), `ch-${k}-sfx.ts thiếu SFX_${K}`);
  }
});

test('đăng ký: V024-full-fb và V024-full-yt ở entry-full.tsx và src/Root.tsx (ngoài mảng videos), tờ mẫu V024-mau-vat ở entry-full.tsx', () => {
  const tong = fs.readFileSync(path.join(day, 'day-du-tong.tsx'), 'utf8');
  assert.ok(tong.includes("idFullFb = 'V024-full-fb'") && tong.includes("idFullYt = 'V024-full-yt'"));
  const entry = fs.readFileSync(path.join(day, 'entry-full.tsx'), 'utf8');
  assert.ok(entry.includes('idFullFb') && entry.includes('idFullYt') && entry.includes('idMauVat'));
  assert.ok(fs.readFileSync(path.join(day, 'mau-vat-mo.tsx'), 'utf8').includes("idMauVat = 'V024-mau-vat'"));
  const root = fs.readFileSync(path.join(day, '..', '..', 'src', 'Root.tsx'), 'utf8');
  assert.ok(root.includes('V024 - 2026-12-12 - gan-nhiem-mo/canh-v2') && root.includes('<Composition id={idGanNhiemMoFb}') && root.includes('<Composition id={idGanNhiemMoYt}'));
});