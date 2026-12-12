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

/** Bảng nhạc V023 theo chương (để V024 không dùng cùng bài ở cùng chương) */
const NHAC_V023 = ['soaring', 'mystery-bazaar', 'mystery-bazaar', 'sincerely', 'clear-air', 'scp-x6x-hopes', 'sincerely', 'handel-la-paix', 'reawakening'];

test('bảng nhạc: mỗi chương 0..8 đúng một dòng, id có trong danh-muc-nhac.json, giấy phép CC0 hoặc CC BY có tệp trong repo (không Mixkit, không rõ), Chương 7 hạ 2,5 dB', {skip}, async () => {
  const {NHAC_THEO_CHUONG} = await import('./nhac-bang-day-du');
  const dm = JSON.parse(fs.readFileSync(path.join(goc, 'music', 'danh-muc-nhac.json'), 'utf8')) as {tracks: {id: string; license: string; file: string; local: boolean}[]};
  const theoId = new Map(dm.tracks.map((t) => [t.id, t]));
  assert.deepEqual(NHAC_THEO_CHUONG.map((n) => n.chuong), [0, 1, 2, 3, 4, 5, 6, 7, 8]);
  for (const n of NHAC_THEO_CHUONG) {
    const t = theoId.get(n.bai);
    assert.ok(t, `bài "${n.bai}" không có trong danh-muc-nhac.json`);
    assert.ok(['CC0-1.0', 'CC-BY-4.0'].includes(t.license), `bài "${n.bai}" giấy phép ${t.license}: V024 chỉ dùng CC0 hoặc CC BY`);
    assert.equal(t.local, false, `bài "${n.bai}" chỉ có cục bộ`);
    assert.ok(fs.existsSync(path.join(goc, t.file)), `thiếu tệp ${t.file}`);
  }
  assert.equal(NHAC_THEO_CHUONG.find((n) => n.chuong === 7)!.dB, -2.5);
});

test('bảng nhạc: không chương nào dùng cùng bài với chương đó ở V023; không hai chương liền kề cùng bài khác dB', {skip}, async () => {
  const {NHAC_THEO_CHUONG} = await import('./nhac-bang-day-du');
  NHAC_THEO_CHUONG.forEach((n, i) => {
    assert.notEqual(n.bai, NHAC_V023[i], `Chương ${i} trùng bài V023 (${n.bai})`);
    if (i > 0 && n.bai === NHAC_THEO_CHUONG[i - 1].bai) assert.equal(n.dB ?? 0, NHAC_THEO_CHUONG[i - 1].dB ?? 0, `Chương ${i} cùng bài nhưng khác dB so với chương trước`);
  });
});

test('ghi công: post.json ghi mọi bài CC BY đã dùng theo mẫu "Nhạc: ... – tác giả (website) – CC BY 4.0", bài CC0 không bắt buộc', {skip}, async () => {
  const {NHAC_THEO_CHUONG} = await import('./nhac-bang-day-du');
  const dm = JSON.parse(fs.readFileSync(path.join(goc, 'music', 'danh-muc-nhac.json'), 'utf8')) as {tracks: {id: string; title: string; license: string; artist: string}[]};
  const post = JSON.parse(fs.readFileSync(path.join(day, '..', 'post.json'), 'utf8')) as {caption: string};
  const dong = post.caption.split('\n').find((l) => l.startsWith('Nhạc: '));
  assert.ok(dong, 'caption thiếu dòng "Nhạc: ..."');
  for (const id of new Set(NHAC_THEO_CHUONG.map((n) => n.bai))) {
    const t = dm.tracks.find((x) => x.id === id)!;
    if (t.license === 'CC-BY-4.0') assert.ok(dong.includes(`"${t.title}"`), `caption thiếu ghi công "${t.title}"`);
  }
  assert.ok(dong.includes('Kevin MacLeod (incompetech.com)') && dong.includes('CC BY 4.0 (creativecommons.org/licenses/by/4.0/)'));
});

/** SFX V024 chỉ dùng id có nguồn rõ (chủ kênh quyết 12/12/2026): cấm các tệp có từ V001 chưa rõ nguồn và mọi SFX Mixkit/audio-local */
const SFX_CAM = ['pop-01', 'pop-03', 'click-01', 'ping-01', 'ding-01', 'splash-01', 'whoosh-02', 'riser-01'];
const SFX_CHO_PHEP = ['snap-fit-01', 'tick-core-01', 'tick-soft-01', 'swoosh-core-01', 'window-open-01', 'thump-soft-01', 'stamp-impact-01', 'chime-soft-01', 'levelup-01', 'riser-soft-01', 'heartbeat-soft-01'];

test('SFX V024: mọi id (cả bảng đã lọc lẫn bảng từng khe) nằm trong danh sách nguồn rõ, không id cấm, không Mixkit/audio-local', {skip}, async () => {
  const {SFX_DAY_DU} = await import('./nhac-bang-day-du');
  const {SFX_A} = await import('./ch-a-sfx');
  const {SFX_B} = await import('./ch-b-sfx');
  const {SFX_C} = await import('./ch-c-sfx');
  const {SFX_D} = await import('./ch-d-sfx');
  const sfxCat = JSON.parse(fs.readFileSync(path.join(goc, 'sfx', 'danh-muc-sfx.json'), 'utf8')) as {sfx: {id: string; file: string; local?: boolean; license: string}[]};
  const theoId = new Map(sfxCat.sfx.map((s) => [s.id, s]));
  for (const x of [...SFX_DAY_DU, ...SFX_A, ...SFX_B, ...SFX_C, ...SFX_D]) {
    assert.ok(!SFX_CAM.includes(x.src), `SFX cấm: ${x.src} ở ${x.t.toFixed(2)} s`);
    assert.ok(SFX_CHO_PHEP.includes(x.src), `SFX ngoài danh sách cho phép: ${x.src} ở ${x.t.toFixed(2)} s`);
    const e = theoId.get(x.src);
    assert.ok(e && !e.local && !e.file.startsWith('audio-local/') && e.license !== 'mixkit-sfx-free', `SFX ${x.src} không phải nguồn rõ`);
  }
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