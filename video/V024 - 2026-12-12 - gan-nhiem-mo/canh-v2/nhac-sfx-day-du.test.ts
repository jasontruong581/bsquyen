/* Test bảng nhạc theo chương, vùng NGHIÊM và SFX của V024 (nhac-bang-day-du.ts). Cần public/gan-nhiem-mo/timeline.json (không đưa vào git): thiếu thì bỏ qua.
   Bảng nhạc đang TẠM (chờ chọn lại để khác V023): test không ghim tên bài, chỉ kiểm cấu trúc, id có trong danh mục và giấy phép. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const day = path.dirname(fileURLToPath(import.meta.url));
const goc = path.join(day, '..', '..', 'public');
const skip = !fs.existsSync(path.join(goc, 'gan-nhiem-mo', 'timeline.json')) && 'thiếu timeline giọng V024';

test('bảng nhạc: mỗi chương 0..8 đúng một dòng, id có trong danh-muc-nhac.json, giấy phép CC0 hoặc CC BY (không Mixkit, không rõ), Chương 7 là handel-la-paix hạ 2,5 dB', {skip}, async () => {
  const {NHAC_THEO_CHUONG} = await import('./nhac-bang-day-du');
  const dm = JSON.parse(fs.readFileSync(path.join(goc, 'music', 'danh-muc-nhac.json'), 'utf8')) as {tracks: {id: string; license: string}[]};
  const theoId = new Map(dm.tracks.map((t) => [t.id, t]));
  assert.deepEqual(NHAC_THEO_CHUONG.map((n) => n.chuong), [0, 1, 2, 3, 4, 5, 6, 7, 8]);
  for (const n of NHAC_THEO_CHUONG) {
    const t = theoId.get(n.bai);
    assert.ok(t, `bài "${n.bai}" không có trong danh-muc-nhac.json`);
    assert.ok(['CC0-1.0', 'CC-BY-4.0'].includes(t.license), `bài "${n.bai}" giấy phép ${t.license}: V024 chỉ dùng CC0 hoặc CC BY`);
  }
  assert.deepEqual(NHAC_THEO_CHUONG.filter((n) => n.chuong === 7).map((n) => [n.bai, n.dB]), [['handel-la-paix', -2.5]]);
});

test('đoạn nhạc: chương liền nhau cùng bài và cùng dB gộp một; đoạn đầu từ Chương 0; không hai đoạn liền kề trùng bài', {skip}, async () => {
  const {doanNhac, NHAC_THEO_CHUONG} = await import('./nhac-bang-day-du');
  const ds = doanNhac();
  assert.equal(ds[0].tuChuong, 0);
  for (let i = 1; i < ds.length; i++) assert.ok(!(ds[i].bai === ds[i - 1].bai && ds[i].dB === ds[i - 1].dB), `đoạn ${i} trùng đoạn trước`);
  // mỗi chương rơi đúng vào một đoạn có bài của nó
  for (const n of NHAC_THEO_CHUONG) {
    const d = [...ds].reverse().find((x) => x.tuChuong <= n.chuong)!;
    assert.equal(d.bai, n.bai, `Chương ${n.chuong}`);
  }
});

test('vùng im SFX: phủ c3-5 và Chương 7 (gồm c7-2, c7-3) cộng 2 giây hai bên; c3-7 và c6-10 trở đi không bị im', {skip}, async () => {
  const {VUNG_IM_SFX, trongVungIm, DEM_NGHIEM, CANH_NGHIEM_CHUONG_7} = await import('./nhac-bang-day-du');
  const {canh, chuongs} = await import('./moc-day-du');
  const c = (id: string) => canh.find((x) => x.id === id)!;
  for (const t of [c('c3-5').batDau - DEM_NGHIEM + 0.01, (c('c3-5').batDau + c('c3-5').hetCanh) / 2, c('c3-5').hetCanh + DEM_NGHIEM - 0.01]) assert.ok(trongVungIm(t), `c3-5 giây ${t} chưa im`);
  assert.ok(!trongVungIm(c('c3-5').batDau - DEM_NGHIEM - 0.05));
  assert.ok(!trongVungIm(c('c3-6').batDau + DEM_NGHIEM + 0.05), 'c3-6 phải hết im sau đệm');
  for (const id of ['c7-1', 'c7-3', 'c7-4', 'c7-6', ...CANH_NGHIEM_CHUONG_7]) assert.ok(trongVungIm((c(id).batDau + c(id).hetCanh) / 2), `${id} chưa im`);
  assert.ok(trongVungIm(chuongs[7].start - DEM_NGHIEM + 0.01) && !trongVungIm(chuongs[7].start - DEM_NGHIEM - 0.05));
  assert.ok(trongVungIm(chuongs[8].start + DEM_NGHIEM - 0.01) && !trongVungIm(chuongs[8].start + DEM_NGHIEM + 0.05));
  assert.equal(VUNG_IM_SFX.length, 2); // c3-5, Chương 7
  for (const id of ['c3-7', 'c6-10']) assert.ok(!trongVungIm(c(id).batDau + 0.5), `${id} bị im`);
  for (const id of ['c3-4', 'c5-3', 'c6-6']) assert.ok(!trongVungIm((c(id).batDau + c(id).hetCanh) / 2), `${id} không phải cảnh im SFX`);
});

test('vùng mềm: SFX vui (chime, ding, levelup) bị loại trong c2-4, c5-7, c6-6; pop và tick nhẹ vẫn được; ngoài các cảnh đó SFX vui vẫn được', {skip}, async () => {
  const {biLoaiSfx, SFX_VUI} = await import('./nhac-bang-day-du');
  const {canh} = await import('./moc-day-du');
  const c = (id: string) => canh.find((x) => x.id === id)!;
  assert.deepEqual(SFX_VUI, ['chime-soft-01', 'ding-01', 'levelup-01']);
  for (const id of ['c2-4', 'c5-7', 'c6-6']) {
    const t = (c(id).batDau + c(id).hetCanh) / 2;
    for (const src of SFX_VUI) assert.ok(biLoaiSfx({t, src}), `${src} trong ${id} phải bị loại`);
    assert.ok(!biLoaiSfx({t, src: 'pop-01'}) && !biLoaiSfx({t, src: 'tick-soft-01'}), `pop/tick trong ${id} vẫn được`);
  }
  for (const id of ['c6-10', 'c3-7', 'c8-2']) assert.ok(!biLoaiSfx({t: (c(id).batDau + c(id).hetCanh) / 2, src: 'ding-01'}), `ding trong ${id} được phép`);
});

test('SFX_DAY_DU: không SFX nào bị loại còn sót, mọi mốc nằm trong video, có chuông kết, swoosh hai ranh vật và window-open ở ranh 4→5', {skip}, async () => {
  const {SFX_DAY_DU, biLoaiSfx} = await import('./nhac-bang-day-du');
  const {tong, chuongs} = await import('./moc-day-du');
  assert.ok(SFX_DAY_DU.length >= 4);
  for (const x of SFX_DAY_DU) {
    assert.ok(!biLoaiSfx(x), `SFX ${x.src} ở ${x.t} s đáng lẽ bị loại`);
    assert.ok(x.t >= 0 && x.t < tong, `SFX ${x.src} ngoài video`);
  }
  assert.ok(SFX_DAY_DU.some((x) => x.src === 'chime-soft-01'));
  assert.equal(SFX_DAY_DU.filter((x) => x.src === 'swoosh-core-01').length, 2);
  const cua = SFX_DAY_DU.find((x) => x.src === 'window-open-01');
  assert.ok(cua && cua.t < chuongs[5].start && cua.t > chuongs[5].start - 4, 'window-open phải nằm ngay trước đầu Chương 5');
});

test('heSoNhacNghiem: 1 ở cảnh thường, hạ -2,5 dB trong c3-5, mờ dần ở hai mép; c6-6 và Chương 7 không hạ chồng', {skip}, async () => {
  const {heSoNhacNghiem, DB_NHAC_NGHIEM, DEM_NGHIEM} = await import('./nhac-bang-day-du');
  const {canh} = await import('./moc-day-du');
  const c = (id: string) => canh.find((x) => x.id === id)!;
  const dB = (t: number) => 20 * Math.log10(heSoNhacNghiem(t));
  assert.equal(heSoNhacNghiem(1), 1);
  assert.equal(heSoNhacNghiem(c('c5-3').batDau), 1);
  assert.equal(heSoNhacNghiem(c('c6-6').batDau + 1), 1);
  assert.equal(heSoNhacNghiem(c('c7-3').batDau + 1), 1);
  assert.ok(Math.abs(dB(c('c3-5').batDau + 1) - DB_NHAC_NGHIEM) < 1e-9);
  const a = c('c3-5').batDau - DEM_NGHIEM;
  assert.equal(heSoNhacNghiem(a), 1);
  const giua = dB(a + 0.25);
  assert.ok(giua < 0 && giua > DB_NHAC_NGHIEM, `mép phải mờ dần, được ${giua}`);
  assert.ok(DB_NHAC_NGHIEM <= -2 && DB_NHAC_NGHIEM >= -3);
});