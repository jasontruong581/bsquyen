/* Test khung ghép V023: mốc/độ dài từ timeline, bảng khe, hợp đồng bốn khe (tên export, chữ ký) và khớp script.json. Cần public/viem-gan-b/timeline.json (không đưa vào git): thiếu thì bỏ qua. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {laTimelineUocLuong} from '../../scripts/uoc-luong.mjs';

const day = path.dirname(fileURLToPath(import.meta.url));
const goc = path.join(day, '..', '..', 'public');
const skip = (!fs.existsSync(path.join(goc, 'viem-gan-b', 'timeline.json')) && 'thiếu timeline giọng V023') || (laTimelineUocLuong('viem-gan-b') && 'timeline ước lượng, cần giọng thật');

test('timeline V023: 60 cảnh, 9 chương, tổng khung = ceil(tổng giây x 30)', {skip}, async () => {
  const {canh, chuongs, tong, TONG_KHUNG} = await import('./moc-day-du');
  assert.equal(canh.length, 60);
  assert.equal(chuongs.length, 9);
  assert.equal(TONG_KHUNG, Math.ceil(tong * 30));
  assert.ok(Math.abs(tong - 481) < 1, `tổng ${tong}`);
  assert.deepEqual(chuongs.map((c) => c.ten), ['Mở đầu', 'Viêm gan B là gì', 'Lịch sử', 'Cơ chế', 'Nguyên nhân và lây truyền', 'Chẩn đoán', 'Xử lý và phòng ngừa', 'Khi nào cần đi khám hoặc cấp cứu', 'Kết']);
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

test('hợp đồng bốn khe: export PhanA..PhanD nhận KheProps; khe giữ chỗ cho đúng các chương của mình', () => {
  const chuong: Record<string, string> = {a: '[0, 1, 8]', b: '[2, 4]', c: '[3, 7]', d: '[5, 6]'};
  for (const k of ['a', 'b', 'c', 'd']) {
    const src = fs.readFileSync(path.join(day, `ch-${k}.tsx`), 'utf8');
    const K = k.toUpperCase();
    assert.match(src, new RegExp(`export const Phan${K} = \\(\\{frame\\}: KheProps\\)`), `ch-${k}.tsx thiếu export Phan${K}(KheProps)`);
    assert.ok(src.includes(`chuong={${chuong[k]}}`), `ch-${k}.tsx giữ sai chương, cần ${chuong[k]}`);
    for (const tep of [`chu-${k}.ts`, `ch-${k}-sfx.ts`]) assert.ok(fs.existsSync(path.join(day, tep)), `thiếu ${tep}`);
    const chu = fs.readFileSync(path.join(day, `chu-${k}.ts`), 'utf8');
    assert.ok(chu.includes(`// ----- khe ${K} (${k}_) -----`) && chu.includes(`// ----- hết khe ${K} -----`), `chu-${k}.ts thiếu dòng chú thích khối khoá`);
  }
});
