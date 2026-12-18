/* Test khung ghép V026: mốc từ timeline, bảng khe, hợp đồng bốn khe, chuyển chương, nhạc và vùng NGHIÊM.
   Cần public/cham-soc-giam-nhe-va-kiem-soat-dau/timeline.json (không đưa vào git; trên cloud: npm run voice:uoc -- V026): thiếu thì bỏ qua phần cần mốc. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const day = path.dirname(fileURLToPath(import.meta.url));
const goc = path.join(day, '..', '..', 'public');
const skip = !fs.existsSync(path.join(goc, 'cham-soc-giam-nhe-va-kiem-soat-dau', 'timeline.json')) && 'thiếu timeline giọng V026';
const CHUONG = ['Mở đầu', 'Chăm sóc giảm nhẹ là gì', 'Lịch sử', 'Bắt đầu khi nào', 'Kiểm soát đau', 'Morphin và những nỗi lo', 'Chăm sóc tại nhà', 'Khi nào cần gọi bác sĩ ngay', 'Kết'];

test('timeline V026 khớp script.json: 50 cảnh, 9 chương đúng tên và thứ tự, tổng khung = ceil(tổng giây x 30)', {skip}, async () => {
  const {canh, chuongs, tong, TONG_KHUNG} = await import('./moc-day-du');
  const script = JSON.parse(fs.readFileSync(path.join(day, '..', 'script.json'), 'utf8'));
  assert.equal(canh.length, 50);
  assert.deepEqual(canh.map((c) => c.id), script.scenes.map((s: {id: string}) => s.id));
  assert.deepEqual(chuongs.map((c) => c.ten), CHUONG);
  assert.equal(TONG_KHUNG, Math.ceil(tong * 30));
});

test('bảng khe: A 0,1,8 · B 2,4 · C 3,7 · D 5,6', () => {
  const src = fs.readFileSync(path.join(day, 'day-du-tong.tsx'), 'utf8');
  const m = /KHE_CUA_CHUONG[^=]*=\s*\[([^\]]*)\]/.exec(src);
  assert.ok(m);
  assert.deepEqual([...m[1].matchAll(/'([ABCD])'/g)].map((x) => x[1]), ['A', 'A', 'B', 'C', 'B', 'D', 'D', 'C', 'A']);
});

test('hợp đồng bốn khe: export PhanA..PhanD nhận KheProps, có chu-*.ts và ch-*-sfx.ts', () => {
  for (const k of ['a', 'b', 'c', 'd']) {
    const K = k.toUpperCase();
    const src = fs.readFileSync(path.join(day, `ch-${k}.tsx`), 'utf8');
    assert.match(src, new RegExp(`export const Phan${K} = \\(\\{frame\\}: KheProps\\)`));
    for (const tep of [`chu-${k}.ts`, `ch-${k}-sfx.ts`]) assert.ok(fs.existsSync(path.join(day, tep)), `thiếu ${tep}`);
  }
});

test('chuyển chương: mọi ranh 0→1 … 7→8 có lớp kem, kín ở ranh, cửa sổ mờ vào nằm trong khoảng nghỉ cuối chương', {skip}, async () => {
  const {RANH_CHUYEN, heSoChuyenChuong} = await import('./chuyen-chuong');
  const {canh, chuongs} = await import('./moc-day-du');
  assert.deepEqual(RANH_CHUYEN.map((r) => r.chuong), [1, 2, 3, 4, 5, 6, 7, 8]);
  for (const r of RANH_CHUYEN) {
    const b = Math.round(chuongs[r.chuong].start * 30);
    assert.equal(heSoChuyenChuong(b), 1);
    assert.equal(heSoChuyenChuong(b - r.vao - 1), 0);
    // cảnh cuối chương trước: lời đã hết trước khi lớp kem bắt đầu mờ vào
    const truoc = canh.filter((c) => Number(c.id.slice(1, c.id.indexOf('-'))) === r.chuong - 1).at(-1)!;
    assert.ok(truoc.ketThuc * 30 <= b - r.vao, `ranh ${r.chuong - 1}→${r.chuong}: lời cuối chương còn đang đọc khi lớp kem mờ vào`);
  }
});

test('nhạc: chỉ CC0/CC BY có file; bài mở đầu khác V025; caption ghi công đủ các bài CC BY', {skip}, async () => {
  const {NHAC_THEO_CHUONG, doanNhac} = await import('./nhac-bang-day-du');
  const dm = JSON.parse(fs.readFileSync(path.join(goc, 'music', 'danh-muc-nhac.json'), 'utf8')) as {tracks: {id: string; title: string; license: string; redistributable: boolean | null; file: string}[]};
  const post = JSON.parse(fs.readFileSync(path.join(day, '..', 'post.json'), 'utf8'));
  assert.deepEqual(NHAC_THEO_CHUONG.map((n) => n.chuong), [0, 1, 2, 3, 4, 5, 6, 7, 8]);
  assert.notEqual(NHAC_THEO_CHUONG[0].bai, 'clear-air', 'V025 (đăng liền trước) mở bằng Clear Air');
  for (const n of NHAC_THEO_CHUONG) {
    const t = dm.tracks.find((x) => x.id === n.bai);
    assert.ok(t, `bài "${n.bai}" không có trong danh mục`);
    assert.ok(['CC0-1.0', 'CC-BY-4.0'].includes(t.license) && t.redistributable === true, `bài "${n.bai}" không đăng lại được`);
    assert.ok(fs.existsSync(path.join(goc, t.file)), `thiếu file ${t.file}`);
    if (t.license === 'CC-BY-4.0') assert.ok(post.caption.includes(`"${t.title}"`), `caption thiếu ghi công "${t.title}"`);
  }
  assert.ok(doanNhac().length >= 5);
});

test('vùng NGHIÊM: im SFX quanh mọi cảnh có chữ "ung thư" và cả Chương 7; SFX_DAY_DU không rơi vào đó', {skip}, async () => {
  const {trongVungIm, SFX_DAY_DU} = await import('./nhac-bang-day-du');
  const {canh, tu, tong} = await import('./moc-day-du');
  for (const c of canh) {
    const chu = tu(c.id);
    chu.forEach((w, i) => {
      if (/^ung$/i.test(w.chu) && /^thư/i.test(chu[i + 1]?.chu ?? '')) assert.ok(trongVungIm(w.t0) && trongVungIm(w.t0 - 1.9) && trongVungIm(w.t0 + 1.9), `${c.id}: "ung thư" ở ${w.t0.toFixed(1)} s chưa nằm trong vùng im`);
    });
  }
  for (const x of SFX_DAY_DU) assert.ok(!trongVungIm(x.t) && x.t >= 0 && x.t < tong, `SFX ${x.src} ở ${x.t}`);
});
