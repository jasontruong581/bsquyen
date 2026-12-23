/* Test khung ghép V038: mốc từ timeline, bảng khe, hợp đồng bốn khe, chuyển chương, nhạc và vùng NGHIÊM.
   Cần public/dot-quy/timeline.json (không đưa vào git; trên cloud: npm run voice:uoc -- V038): thiếu thì bỏ qua phần cần mốc. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const day = path.dirname(fileURLToPath(import.meta.url));
const goc = path.join(day, '..', '..', 'public');
const skip = !fs.existsSync(path.join(goc, 'dot-quy', 'timeline.json')) && 'thiếu timeline giọng V038';
const CHUONG = ['Mở đầu', 'Chuyện gì xảy ra trong não', 'BE-FAST: sáu dấu hiệu', 'Thời gian là não', 'Gọi 115 và chờ xe', 'Những điều đừng làm', 'Ai có nguy cơ, và phòng ngừa', 'Hồi phục và lời kết'];

test('timeline V038 khớp script.json: 52 cảnh, 8 chương đúng tên và thứ tự, tổng khung = ceil(tổng giây x 30)', {skip}, async () => {
  const {canh, chuongs, tong, TONG_KHUNG} = await import('./moc-day-du');
  const script = JSON.parse(fs.readFileSync(path.join(day, '..', 'script.json'), 'utf8'));
  assert.equal(canh.length, 52);
  assert.deepEqual(canh.map((c) => c.id), script.scenes.map((s: {id: string}) => s.id));
  assert.deepEqual(chuongs.map((c) => c.ten), CHUONG);
  assert.equal(TONG_KHUNG, Math.ceil(tong * 30));
});

test('bảng khe: A 0,1,7 · B 2 · C 3,4 · D 5,6', () => {
  const src = fs.readFileSync(path.join(day, 'day-du-tong.tsx'), 'utf8');
  const m = /KHE_CUA_CHUONG[^=]*=\s*\[([^\]]*)\]/.exec(src);
  assert.ok(m);
  assert.deepEqual([...m[1].matchAll(/'([ABCD])'/g)].map((x) => x[1]), ['A', 'A', 'B', 'C', 'C', 'D', 'D', 'A']);
});

test('hợp đồng bốn khe: export PhanA..PhanD nhận KheProps, có chu-*.ts và ch-*-sfx.ts', () => {
  for (const k of ['a', 'b', 'c', 'd']) {
    const K = k.toUpperCase();
    const src = fs.readFileSync(path.join(day, `ch-${k}.tsx`), 'utf8');
    assert.match(src, new RegExp(`export const Phan${K} = \\(\\{frame\\}: KheProps\\)`));
    for (const tep of [`chu-${k}.ts`, `ch-${k}-sfx.ts`]) assert.ok(fs.existsSync(path.join(day, tep)), `thiếu ${tep}`);
  }
});

test('chuyển chương: mọi ranh 0→1 … 6→7 có lớp kem, kín ở ranh, cửa sổ mờ vào nằm trong khoảng nghỉ cuối chương', {skip}, async () => {
  const {RANH_CHUYEN, heSoChuyenChuong} = await import('./chuyen-chuong');
  const {canh, chuongs} = await import('./moc-day-du');
  assert.deepEqual(RANH_CHUYEN.map((r) => r.chuong), [1, 2, 3, 4, 5, 6, 7]);
  for (const r of RANH_CHUYEN) {
    const b = Math.round(chuongs[r.chuong].start * 30);
    assert.equal(heSoChuyenChuong(b), 1);
    assert.equal(heSoChuyenChuong(b - r.vao - 1), 0);
    // cảnh cuối chương trước: lời đã hết trước khi lớp kem bắt đầu mờ vào
    const truoc = canh.filter((c) => Number(c.id.slice(1, c.id.indexOf('-'))) === r.chuong - 1).at(-1)!;
    assert.ok(truoc.ketThuc * 30 <= b - r.vao, `ranh ${r.chuong - 1}→${r.chuong}: lời cuối chương còn đang đọc khi lớp kem mờ vào`);
  }
});

test('nhạc: chỉ CC0/CC BY có file; bài chính khác các video kề bên; caption ghi công đủ các bài CC BY', {skip}, async () => {
  const {NHAC_THEO_CHUONG, doanNhac} = await import('./nhac-bang-day-du');
  const dm = JSON.parse(fs.readFileSync(path.join(goc, 'music', 'danh-muc-nhac.json'), 'utf8')) as {tracks: {id: string; title: string; license: string; redistributable: boolean | null; file: string}[]};
  const post = JSON.parse(fs.readFileSync(path.join(day, '..', 'post.json'), 'utf8'));
  assert.deepEqual(NHAC_THEO_CHUONG.map((n) => n.chuong), [0, 1, 2, 3, 4, 5, 6, 7]);
  for (const khac of ['late-night-radio', 'sci-fi-game', 'mystery-bazaar', 'handel-la-paix']) assert.ok(!NHAC_THEO_CHUONG.some((n) => n.bai === khac), 'V038 không dùng ' + khac + ' (bài chính của V036, V039, V040)');
  for (const n of NHAC_THEO_CHUONG) {
    const t = dm.tracks.find((x) => x.id === n.bai);
    assert.ok(t, `bài "${n.bai}" không có trong danh mục`);
    assert.ok(['CC0-1.0', 'CC-BY-4.0', 'mixkit-music-free'].includes(t.license), `bài "${n.bai}": giấy phép "${t.license}" không được dùng`);
    // Mixkit chỉ nằm cục bộ (audio-local, gitignore): máy dựng phải có file; bài CC0/CC BY phải có file trong repo
    if (t.license !== 'mixkit-music-free') assert.ok(t.redistributable === true && fs.existsSync(path.join(goc, t.file)), `bài "${n.bai}" thiếu file hoặc không đăng lại được`);
    if (t.license === 'CC-BY-4.0') assert.ok(post.caption.includes(`"${t.title}"`), `caption thiếu ghi công "${t.title}"`);
  }
  assert.ok(doanNhac().length >= 5);
});

test('vùng NGHIÊM: im SFX quanh tình huống mở đầu, số tế bào mất mỗi phút và khuyết tật lâu dài; SFX_DAY_DU không rơi vào đó', {skip}, async () => {
  const {trongVungIm, SFX_DAY_DU, NHOM_CANH_NGHIEM} = await import('./nhac-bang-day-du');
  const {canh, tong} = await import('./moc-day-du');
  for (const nhom of NHOM_CANH_NGHIEM) {
    for (const id of nhom) {
      const c = canh.find((x) => x.id === id)!;
      assert.ok(trongVungIm(c.batDau + 0.5) && trongVungIm(c.batDau - 1.9) && trongVungIm(c.hetCanh + 1.9), `${id}: chưa nằm trong vùng im`);
    }
  }
  for (const x of SFX_DAY_DU) assert.ok(!trongVungIm(x.t) && x.t >= 0 && x.t < tong, `SFX ${x.src} ở ${x.t}`);
});