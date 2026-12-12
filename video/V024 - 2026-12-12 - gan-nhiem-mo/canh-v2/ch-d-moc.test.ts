/* Kiểm mốc, máy quay, nhãn và SFX của khe D V024 (Chương 5 và 6): mốc tăng dần, nhãn không quá 2 cùng lúc, máy quay đủ chuyển động,
   mọi số trên màn hình có trong NGUON.md, SFX chỉ dùng id có nguồn rõ, tránh vùng im, SFX vui chỉ từ c6-10 và không rơi vào cảnh mềm. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {doChuyenDong} from '../../src/dai/the-gioi';
import {GIAY_DAU_CH5, GIAY_DAU_CH6, GIAY_HET_CH5, GIAY_HET_CH6, NHAN5, NHAN6, T5, T6, cam5, cam6, toiDaNhan} from './ch-d-moc';
import {CHU_D} from './chu-d';
import {SFX_D} from './ch-d-sfx';
import {SFX_VUI, trongCanhKhongSfxVui, trongVungIm} from './nhac-bang-day-du';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const SFX_CHO_PHEP = ['snap-fit-01', 'tick-core-01', 'tick-soft-01', 'swoosh-core-01', 'thump-soft-01', 'stamp-impact-01', 'chime-soft-01', 'levelup-01', 'riser-soft-01', 'heartbeat-soft-01', 'window-open-01'];

test('mốc các cảnh Chương 5 và 6 tăng dần và nằm trong chương', () => {
  const c5 = [T5.c51, T5.c52, T5.c53, T5.c54, T5.c55, T5.c56, T5.c57, T5.c58];
  const c6 = [T6.c61, T6.c62, T6.c63, T6.c64, T6.c65, T6.c66, T6.c67, T6.c68, T6.c69, T6.c610];
  for (const ds of [c5, c6]) for (let i = 1; i < ds.length; i++) assert.ok(ds[i] > ds[i - 1], `cảnh thứ ${i}`);
  assert.ok(GIAY_DAU_CH5 < T5.c51 + 0.01 && T5.c58 < GIAY_HET_CH5);
  assert.ok(GIAY_DAU_CH6 < T6.c61 + 0.01 && T6.c610 < GIAY_HET_CH6);
  for (const [k, v] of [...Object.entries(T5), ...Object.entries(T6)]) assert.ok(Number.isFinite(v), k);
});

test('nhãn không quá 2 cùng lúc (dòng nguồn cố định không tính), mỗi nhãn nổi dài 1,2-5,2 giây, biển 1,2-8 giây', () => {
  for (const [ten, ds] of [['NHAN5', NHAN5], ['NHAN6', NHAN6]] as const) {
    const dem = ds.filter((n) => n.kieu !== 'cd');
    for (const n of ds) {
      assert.ok(n.den > n.tu, `${ten}.${n.id}`);
      const dai = n.den - n.tu;
      const toiDa = n.kieu === 'noi' ? 5.2 : 8;
      assert.ok(dai >= 1.2 && dai <= toiDa, `${ten}.${n.id} dài ${dai.toFixed(2)} s`);
    }
    assert.ok(toiDaNhan(dem) <= 2, `${ten}: quá 2 nhãn cùng lúc`);
  }
});

test('máy quay Chương 5 và 6 chuyển động đủ', () => {
  for (const [ten, cam, a, b] of [['Chương 5', cam5, GIAY_DAU_CH5, GIAY_HET_CH5], ['Chương 6', cam6, GIAY_DAU_CH6, GIAY_HET_CH6]] as const) {
    const ct = doChuyenDong(cam, a, b, {cuaSo: 2});
    assert.ok(ct.daiNhatDungYen < 6, `${ten} đứng yên tới ${ct.daiNhatDungYen.toFixed(1)} s`);
    assert.ok(ct.phanTram >= 0.85, `${ten} chỉ chuyển động ${(ct.phanTram * 100).toFixed(0)}%`);
  }
});

test('mọi số trên màn hình có trong NGUON.md', () => {
  const nguon = fs.readFileSync(path.join(aqui, '..', 'NGUON.md'), 'utf8');
  for (const [k, v] of Object.entries(CHU_D)) {
    for (const s of String(v).match(/\d+/g) ?? []) assert.ok(nguon.includes(s), `${k}: số ${s} thiếu trong NGUON.md`);
  }
});

test('SFX khe D: chỉ id có nguồn rõ, âm lượng 0,5-0,55, ngoài vùng im, SFX vui chỉ từ c6-10 và không trong cảnh mềm', () => {
  assert.ok(SFX_D.length > 30);
  for (const s of SFX_D) {
    assert.ok(SFX_CHO_PHEP.includes(s.src), `id ${s.src} không được phép`);
    assert.ok((s.v ?? 1) >= 0.5 && (s.v ?? 1) <= 0.55, `${s.src} tại ${s.t.toFixed(1)} s có v=${s.v}`);
    assert.ok(!trongVungIm(s.t), `SFX ${s.src} tại ${s.t.toFixed(1)} s rơi vào vùng im`);
    assert.ok(s.t >= GIAY_DAU_CH5 && s.t <= GIAY_HET_CH6, `SFX ${s.src} tại ${s.t.toFixed(1)} s ngoài khe D`);
    if (SFX_VUI.includes(s.src)) {
      assert.ok(s.t >= T6.c610, `âm vui ${s.src} tại ${s.t.toFixed(1)} s trước c6-10`);
      assert.ok(!trongCanhKhongSfxVui(s.t), `âm vui ${s.src} trong cảnh mềm`);
    }
  }
});
