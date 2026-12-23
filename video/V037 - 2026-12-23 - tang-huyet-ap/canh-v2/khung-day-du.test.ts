/* Test khung ghép V037: mốc từ timeline, bảng khe, hợp đồng bốn khe, chuyển chương, nhạc và vùng NGHIÊM.
   Cần public/tang-huyet-ap/timeline.json (không đưa vào git; trên cloud: npm run voice:uoc -- V037): thiếu thì bỏ qua phần cần mốc. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const day = path.dirname(fileURLToPath(import.meta.url));
const goc = path.join(day, '..', '..', 'public');
const skip = !fs.existsSync(path.join(goc, 'tang-huyet-ap', 'timeline.json')) && 'thiếu timeline giọng V037';
const CHUONG = ['Mở đầu', 'Hai con số', 'Máy bơm và đường ống', 'Cơ thể phải trả giá', 'Vì sao huyết áp tăng', 'Đo huyết áp tại nhà', 'Sống cùng huyết áp', 'Khi nào gặp bác sĩ'];

test('timeline V037 khớp script.json: 48 cảnh, 8 chương đúng tên và thứ tự, tổng khung = ceil(tổng giây x 30)', {skip}, async () => {
  const {canh, chuongs, tong, TONG_KHUNG} = await import('./moc-day-du');
  const script = JSON.parse(fs.readFileSync(path.join(day, '..', 'script.json'), 'utf8'));
  assert.equal(canh.length, 48);
  assert.deepEqual(canh.map((c) => c.id), script.scenes.map((s: {id: string}) => s.id));
  assert.deepEqual(chuongs.map((c) => c.ten), CHUONG);
  assert.equal(TONG_KHUNG, Math.ceil(tong * 30));
});

test('bảng khe: A 0,1,7 · B 2,4 · C 3,6 · D 5', () => {
  const src = fs.readFileSync(path.join(day, 'day-du-tong.tsx'), 'utf8');
  const m = /KHE_CUA_CHUONG[^=]*=\s*\[([^\]]*)\]/.exec(src);
  assert.ok(m);
  assert.deepEqual([...m[1].matchAll(/'([ABCD])'/g)].map((x) => x[1]), ['A', 'A', 'B', 'C', 'B', 'D', 'C', 'A']);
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

test('nhạc: CC BY có file đăng lại được, Mixkit chỉ cục bộ; bài mở đầu khác V036/V038; caption ghi công đủ các bài CC BY', {skip}, async () => {
  const {NHAC_THEO_CHUONG, doanNhac} = await import('./nhac-bang-day-du');
  const dm = JSON.parse(fs.readFileSync(path.join(goc, 'music', 'danh-muc-nhac.json'), 'utf8')) as {tracks: {id: string; title: string; license: string; redistributable: boolean | null; file: string}[]};
  const post = JSON.parse(fs.readFileSync(path.join(day, '..', 'post.json'), 'utf8'));
  assert.deepEqual(NHAC_THEO_CHUONG.map((n) => n.chuong), [0, 1, 2, 3, 4, 5, 6, 7]);
  for (const lang of ['late-night-radio', 'vastness']) assert.notEqual(NHAC_THEO_CHUONG[0].bai, lang, `bài chính không được trùng video hàng xóm (${lang})`);
  for (const n of NHAC_THEO_CHUONG) {
    const t = dm.tracks.find((x) => x.id === n.bai);
    assert.ok(t, `bài "${n.bai}" không có trong danh mục`);
    if (t.license === 'mixkit-music-free') {
      // Mixkit: chỉ dùng cục bộ (audio-local, git-ignore); máy dựng phải có bản sao. Không cần ghi công.
      assert.equal(t.redistributable, false);
      if (fs.existsSync(path.join(goc, 'audio-local'))) assert.ok(fs.existsSync(path.join(goc, t.file)), `thiếu file cục bộ ${t.file}`);
    } else {
      assert.ok(['CC0-1.0', 'CC-BY-4.0'].includes(t.license) && t.redistributable === true, `bài "${n.bai}" không đăng lại được`);
      assert.ok(fs.existsSync(path.join(goc, t.file)), `thiếu file ${t.file}`);
    }
    if (t.license === 'CC-BY-4.0') assert.ok(post.caption.includes(`"${t.title}"`), `caption thiếu ghi công "${t.title}"`);
  }
  assert.ok(doanNhac().length >= 5);
});

test('vùng NGHIÊM: im SFX quanh cả chuyến qua các cơ quan (c3-1…c3-5) và tình huống cấp cứu (c7-3, c7-4); SFX_DAY_DU không rơi vào đó', {skip}, async () => {
  const {trongVungIm, SFX_DAY_DU, NHOM_CANH_NGHIEM} = await import('./nhac-bang-day-du');
  const {canh, tong} = await import('./moc-day-du');
  assert.deepEqual(NHOM_CANH_NGHIEM, [['c3-1', 'c3-2', 'c3-3', 'c3-4', 'c3-5'], ['c7-3', 'c7-4']]);
  for (const nhom of NHOM_CANH_NGHIEM)
    for (const id of nhom) {
      const c = canh.find((x) => x.id === id)!;
      assert.ok(trongVungIm(c.batDau) && trongVungIm(c.batDau - 1.9) && trongVungIm(c.hetCanh + 1.9 - 0.01), `${id} chưa nằm trong vùng im`);
    }
  for (const x of SFX_DAY_DU) assert.ok(!trongVungIm(x.t) && x.t >= 0 && x.t < tong, `SFX ${x.src} ở ${x.t}`);
});

test('SFX: có SFX ở mọi chương thuộc vùng nhẹ (Chương 0, 1, 2, 4, 5, 6) và không dùng một tệp quá ba lần liền nhau', {skip}, async () => {
  const {SFX_DAY_DU} = await import('./nhac-bang-day-du');
  const {chuongs} = await import('./moc-day-du');
  const bd = chuongs.map((c) => c.start);
  for (const ch of [0, 1, 2, 4, 5, 6]) {
    const n = SFX_DAY_DU.filter((x) => x.t >= bd[ch] && x.t < (bd[ch + 1] ?? 1e9)).length;
    assert.ok(n >= 3, `Chương ${ch} chỉ có ${n} SFX`);
  }
  const ds = [...SFX_DAY_DU].sort((a, b) => a.t - b.t);
  for (let i = 3; i < ds.length; i++) assert.ok(!(ds[i].src === ds[i - 1].src && ds[i].src === ds[i - 2].src && ds[i].src === ds[i - 3].src), `SFX ${ds[i].src} lặp bốn lần liền ở ${ds[i].t}`);
});
