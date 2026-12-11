/* Kiểm mốc, máy quay và nhãn của khe C (Chương 3 và 7 của V023): mốc tăng dần, nhãn không quá 2 cùng lúc, máy quay chương 3 đủ chuyển động,
   số đếm hạt đậu đúng (5 trên 100, 4 trên 10, 9 trên 10), mọi số hiện trên màn hình đều có trong NGUON.md. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {doChuyenDong, nhanDongThoiToiDa} from '../../src/dai/the-gioi';
import {GIAI, GIAY_DAU_CH3, GIAY_DAU_CH7, GIAY_HET_CH3, GIAY_HET_CH7, NHAN3, NHAN7, SO_HAT, T3, T7, cam3, cam7, demHat} from './ch-c-moc';
import {CHU_C} from './chu-c';
import {SFX_C} from './ch-c-sfx';

const aqui = path.dirname(fileURLToPath(import.meta.url));

const tangDan = (o: Record<string, number>, ten: string, bo: string[] = []) => {
  const ks = Object.entries(o).filter(([k]) => !bo.includes(k));
  assert.ok(ks.length > 5, ten);
  for (const [k, v] of ks) assert.ok(Number.isFinite(v), `${ten}.${k}`);
};

test('mốc Chương 3 và 7 là số hữu hạn, nằm trong chương', () => {
  tangDan(T3, 'T3');
  tangDan(T7, 'T7');
  assert.ok(T3.c32 > T3.dau && T3.c38 < T3.het);
  assert.ok(T7.c72 > T7.c71 && T7.c76 < T7.het);
  assert.ok(T3.c32 < T3.c33 && T3.c33 < T3.c34 && T3.c34 < T3.c35 && T3.c35 < T3.c36 && T3.c36 < T3.c37 && T3.c37 < T3.c38);
  assert.ok(T7.c72 < T7.c73 && T7.c73 < T7.c74 && T7.c74 < T7.c75 && T7.c75 < T7.c76);
  assert.ok(GIAY_DAU_CH3 < GIAY_HET_CH3 && GIAY_DAU_CH7 < GIAY_HET_CH7);
});

test('nhãn không quá 2 cùng lúc (thẻ "Hình minh họa" cố định không tính), mỗi nhãn có độ dài dương', () => {
  for (const [ten, ds] of [['NHAN3', NHAN3.filter((n) => n.id !== 'hinhMinhHoa')], ['NHAN7', NHAN7]] as const) {
    for (const n of ds) assert.ok(n.den > n.tu, ten + "." + n.id);
    assert.ok(nhanDongThoiToiDa(ds) <= 2, ten + ": quá 2 nhãn cùng lúc");
  }
});

test('máy quay Chương 3 chuyển động đủ, Chương 7 gần đứng', () => {
  const ct = doChuyenDong(cam3, T3.dau, T3.het, {cuaSo: 2});
  assert.ok(ct.daiNhatDungYen < 6, `đứng yên tới ${ct.daiNhatDungYen.toFixed(1)} s`);
  assert.ok(ct.phanTram >= 0.85, `Chương 3 chỉ chuyển động ${(ct.phanTram * 100).toFixed(0)}%`);
  for (let t = T7.c71; t < T7.het; t += 0.5) {
    const c = cam7(t);
    assert.ok(Math.abs(c.z - 1) <= 0.03 + 1e-6, `zoom Chương 7 tại ${t}`);
  }
});

test('số hạt đậu khớp số liệu', () => {
  assert.equal(SO_HAT.lon, 100);
  assert.equal(demHat(GIAI.lon).dai, 5);
  assert.equal(SO_HAT.tre, 10);
  assert.equal(demHat(GIAI.tre).dai, 4);
  assert.equal(SO_HAT.be, 10);
  assert.equal(demHat(GIAI.be).dai, 9);
});

test('mọi số trên màn hình có trong NGUON.md', () => {
  const nguon = fs.readFileSync(path.join(aqui, '..', 'NGUON.md'), 'utf8');
  const hien = ['c_95', 'c_5', 'c_tre1den5', 'c_soSinh', 'c_tiLeXoGan', 'c_gio24', 'c_115'] as const;
  for (const k of hien) {
    const so = CHU_C[k].match(/\d+/g) ?? [];
    for (const s of so) assert.ok(nguon.includes(s), `${k}: số ${s} thiếu trong NGUON.md`);
  }
});

test('SFX khe C chỉ nằm ngoài vùng nghiêm', () => {
  for (const s of SFX_C) {
    assert.ok(!(s.t > T3.c36 - 2 && s.t < T3.c38 - 0 + 0 && s.t < T3.c38), `SFX ${s.src} ở c3-6/c3-7`);
    assert.ok(s.t < T7.c71 - 2 || s.t > T7.het + 2, `SFX ${s.src} trong Chương 7`);
  }
});
