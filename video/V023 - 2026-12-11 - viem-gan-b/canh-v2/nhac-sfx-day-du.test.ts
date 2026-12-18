/* Test bảng nhạc theo chương, vùng NGHIÊM và SFX của V023 (nhac-bang-day-du.ts). Cần public/viem-gan-b/timeline.json (không đưa vào git): thiếu thì bỏ qua. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const day = path.dirname(fileURLToPath(import.meta.url));
const goc = path.join(day, '..', '..', 'public');
const skip = !fs.existsSync(path.join(goc, 'viem-gan-b', 'timeline.json')) && 'thiếu timeline giọng V023';

test('bảng nhạc: đúng bài theo chương và mọi id có trong danh-muc-nhac.json', {skip}, async () => {
  const {NHAC_THEO_CHUONG} = await import('./nhac-bang-day-du');
  const dm = JSON.parse(fs.readFileSync(path.join(goc, 'music', 'danh-muc-nhac.json'), 'utf8')) as {tracks: {id: string}[]};
  const ids = new Set(dm.tracks.map((t) => t.id));
  assert.deepEqual(
    NHAC_THEO_CHUONG.map((n) => [n.chuong, n.bai, n.dB ?? 0]),
    [[0, 'soaring', 2], [1, 'mystery-bazaar', 3.5], [2, 'mystery-bazaar', 3.5], [3, 'sincerely', 0], [4, 'clear-air', 0], [5, 'scp-x6x-hopes', 1.5], [6, 'sincerely', 0], [7, 'handel-la-paix', -2.5], [8, 'reawakening', 0]],
  );
  for (const n of NHAC_THEO_CHUONG) assert.ok(ids.has(n.bai), `bài "${n.bai}" không có trong danh-muc-nhac.json`);
});

test('bảng nhạc: chỉ dùng bài CC0 hoặc CC BY có file trong repo (không Mixkit, không giấy phép chưa rõ)', {skip}, async () => {
  const {NHAC_THEO_CHUONG} = await import('./nhac-bang-day-du');
  const dm = JSON.parse(fs.readFileSync(path.join(goc, 'music', 'danh-muc-nhac.json'), 'utf8')) as {tracks: {id: string; license: string; redistributable: boolean | null; file: string}[]};
  for (const n of NHAC_THEO_CHUONG) {
    const t = dm.tracks.find((x) => x.id === n.bai)!;
    assert.ok(['CC0-1.0', 'CC-BY-4.0'].includes(t.license), `bài "${n.bai}" giấy phép ${t.license}`);
    assert.equal(t.redistributable, true, `bài "${n.bai}" không được đăng lại`);
    assert.ok(t.file.startsWith('music/') && fs.existsSync(path.join(goc, t.file)), `thiếu file ${t.file}`);
  }
});

test('đoạn nhạc: Chương 1-2 gộp một bài mystery-bazaar, mỗi ranh còn lại đổi bài', {skip}, async () => {
  const {doanNhac} = await import('./nhac-bang-day-du');
  assert.deepEqual(doanNhac().map((d) => [d.tuChuong, d.bai]), [[0, 'soaring'], [1, 'mystery-bazaar'], [3, 'sincerely'], [4, 'clear-air'], [5, 'scp-x6x-hopes'], [6, 'sincerely'], [7, 'handel-la-paix'], [8, 'reawakening']]);
});

test('vùng im SFX: phủ c3-6..c3-7, c6-6, c6-8..c6-9 và Chương 7 cộng 2 giây hai bên; c3-8 và c6-10 trở đi không bị im ngay đầu cảnh sau đệm', {skip}, async () => {
  const {VUNG_IM_SFX, trongVungIm, DEM_NGHIEM} = await import('./nhac-bang-day-du');  const {canh, chuongs} = await import('./moc-day-du');
  const c = (id: string) => canh.find((x) => x.id === id)!;
  const phu = (id: string) => {
    for (const t of [c(id).batDau - DEM_NGHIEM + 0.01, (c(id).batDau + c(id).hetCanh) / 2, c(id).hetCanh + DEM_NGHIEM - 0.01]) assert.ok(trongVungIm(t), `${id} giây ${t} chưa im`);
  };
  for (const id of ['c3-6', 'c3-7', 'c6-6', 'c6-8', 'c6-9']) phu(id);
  for (const id of ['c7-1', 'c7-3', 'c7-6']) assert.ok(trongVungIm((c(id).batDau + c(id).hetCanh) / 2), `${id} chưa im`);
  assert.ok(trongVungIm(chuongs[7].start - DEM_NGHIEM + 0.01) && !trongVungIm(chuongs[7].start - DEM_NGHIEM - 0.05));
  assert.ok(trongVungIm(chuongs[8].start + DEM_NGHIEM - 0.01) && !trongVungIm(chuongs[8].start + DEM_NGHIEM + 0.05));
  // SFX vui: cảnh c3-8 từ sau đệm trở đi và c6-10 từ sau đệm trở đi được phép
  assert.ok(!trongVungIm(c('c3-8').batDau + DEM_NGHIEM + 0.05), 'c3-8 vẫn im sau đệm');
  assert.ok(!trongVungIm(c('c6-10').batDau + DEM_NGHIEM + 0.05), 'c6-10 vẫn im sau đệm');
  assert.equal(VUNG_IM_SFX.length, 4); // c3-6..c3-7, c6-6, c6-8..c6-9, Chương 7
  assert.ok(!trongVungIm(c('c3-4').batDau + 0.5), 'c3-4 không phải cảnh nghiêm');
  assert.ok(!trongVungIm(c('c5-3').batDau + 0.5), 'Chương 5 không phải cảnh nghiêm');
});

test('SFX_DAY_DU: không SFX nào rơi vào vùng im, mọi mốc nằm trong video, có chuông kết', {skip}, async () => {
  const {SFX_DAY_DU, trongVungIm} = await import('./nhac-bang-day-du');
  const {tong} = await import('./moc-day-du');
  assert.ok(SFX_DAY_DU.length >= 3);
  for (const x of SFX_DAY_DU) {
    assert.ok(!trongVungIm(x.t), `SFX ${x.src} ở ${x.t} s nằm trong vùng im`);
    assert.ok(x.t >= 0 && x.t < tong, `SFX ${x.src} ngoài video`);
  }
  assert.ok(SFX_DAY_DU.some((x) => x.src === 'chime-soft-01'));
});

test('heSoNhacNghiem: 1 ở cảnh thường, hạ -2,5 dB trong cảnh NGHIÊM, mờ dần ở hai mép', {skip}, async () => {
  const {heSoNhacNghiem, DB_NHAC_NGHIEM, DEM_NGHIEM} = await import('./nhac-bang-day-du');
  const {canh} = await import('./moc-day-du');
  const c = (id: string) => canh.find((x) => x.id === id)!;
  const dB = (t: number) => 20 * Math.log10(heSoNhacNghiem(t));
  assert.equal(heSoNhacNghiem(1), 1);
  assert.equal(heSoNhacNghiem(c('c5-3').batDau), 1);
  assert.ok(Math.abs(dB(c('c3-6').batDau + 1) - DB_NHAC_NGHIEM) < 1e-9);
  assert.ok(Math.abs(dB(c('c6-8').batDau + 1) - DB_NHAC_NGHIEM) < 1e-9);
  const a = c('c6-6').batDau - DEM_NGHIEM;
  assert.equal(heSoNhacNghiem(a), 1);
  const giua = dB(a + 0.25);
  assert.ok(giua < 0 && giua > DB_NHAC_NGHIEM, `mép phải mờ dần, được ${giua}`);
  assert.ok(DB_NHAC_NGHIEM <= -2 && DB_NHAC_NGHIEM >= -3);
});
