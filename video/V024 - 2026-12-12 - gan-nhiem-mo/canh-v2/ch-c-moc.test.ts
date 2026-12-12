/* Kiểm mốc, máy quay, nhãn và SFX của khe C V024 (Chương 3 và 7): mốc tăng dần, nhãn không quá 2 cùng lúc, máy quay Chương 3 đủ chuyển động và Chương 7 gần đứng,
   mọi số hiện trên màn hình có trong NGUON.md, SFX đúng vùng nghiêm, bốn mức của phố khớp bốn đoạn. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {doChuyenDong, nhanDongThoiToiDa} from '../../src/dai/the-gioi';
import {GIAY_DAU_CH3, GIAY_DAU_CH7, GIAY_HET_CH3, GIAY_HET_CH7, NHA_PHO, NHAN3, NHAN7, SOI_PHO, T3, T7, cam3, cam7, mucNha, sangThanh} from './ch-c-moc';
import {SFX_C} from './ch-c-sfx';
import {CHU_C} from './chu-c';
import {VUNG_IM_SFX, biLoaiSfx} from './nhac-bang-day-du';

const aqui = path.dirname(fileURLToPath(import.meta.url));

test('mốc Chương 3 và 7 là số hữu hạn, tăng dần theo lời, nằm trong chương', () => {
  for (const [ten, o] of [['T3', T3], ['T7', T7]] as const) for (const [k, v] of Object.entries(o)) assert.ok(Number.isFinite(v), `${ten}.${k}`);
  assert.ok(T3.c32 > T3.dau && T3.c38 < T3.het);
  assert.ok(T3.c32 < T3.c33 && T3.c33 < T3.c34 && T3.c34 < T3.c35 && T3.c35 < T3.c36 && T3.c36 < T3.c37 && T3.c37 < T3.c38);
  assert.ok(T3.muc1 < T3.muc2 && T3.muc2 < T3.muc3 && T3.muc3 < T3.muc4 && T3.muc4 < T3.giamCan);
  assert.ok(T3.duong < T3.huyetAp && T3.huyetAp < T3.moMau && T3.moMau < T3.tim && T3.tim < T3.cham);
  assert.ok(T7.c72 > T7.c71 && T7.c72 < T7.c73 && T7.c73 < T7.c74 && T7.c74 < T7.c75 && T7.c75 < T7.c76 && T7.c76 < T7.het);
  assert.ok(T7.vangDa < T7.bung && T7.bung < T7.lu && T7.lu < T7.non && T7.non < T7.dung);
  assert.ok(T7.goi < T7.so115);
  assert.ok(GIAY_DAU_CH3 < GIAY_HET_CH3 && GIAY_DAU_CH7 < GIAY_HET_CH7);
});

test('nhãn không quá 2 cùng lúc, mỗi nhãn có độ dài dương', () => {
  for (const [ten, ds] of [['NHAN3', NHAN3], ['NHAN7', NHAN7]] as const) {
    for (const n of ds) assert.ok(n.den > n.tu, `${ten}.${n.id}`);
    assert.ok(nhanDongThoiToiDa(ds) <= 2, `${ten}: quá 2 nhãn cùng lúc`);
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

test('bốn đoạn phố ứng bốn mức; hai nhà đoạn 2 trở về mức 1 sau "giảm cân"', () => {
  assert.deepEqual([...new Set(NHA_PHO.map((h) => h.sec))], [1, 2, 3, 4]);
  NHA_PHO.forEach((h, i) => assert.equal(mucNha(i, T3.dau), h.sec));
  const dau = NHA_PHO.filter((h) => h.sec === 1).length;
  for (const s of [2, 3, 4]) assert.ok(dau > NHA_PHO.filter((h) => h.sec === s).length, 'đoạn 1 phải nhiều nhà nhất (phần lớn dừng ở mức nhẹ)');
  NHA_PHO.forEach((h, i) => h.sec === 2 && assert.ok(Math.abs(mucNha(i, T3.c38) - 1) < 1e-6));
  assert.ok(SOI_PHO.every((s) => s.tu >= T3.c34 && s.tu < T3.c36), 'sợi chỉ chỉ chằng ở mức ba và bốn');
  assert.ok(Math.abs(sangThanh(T3.c35 + 4) - 4) < 1e-6, 'thanh sáng đủ bốn ô ở mức bốn');
  assert.ok(Math.abs(sangThanh(T3.c38 - 0.5) - 1) < 1e-6, 'thanh về ô 1 sau tin tốt');
});

test('chữ trên hình: khoá c_, số có trong NGUON.md, không chữ cấm ở Chương 7', () => {
  const nguon = fs.readFileSync(path.join(aqui, '..', 'NGUON.md'), 'utf8');
  for (const [k, v] of Object.entries(CHU_C)) {
    assert.ok(k.startsWith('c_'), k);
    for (const s of v.match(/\d+/g) ?? []) assert.ok(nguon.includes(s), `${k}: số ${s} thiếu trong NGUON.md`);
  }
  assert.equal(CHU_C.c_115, '115');
  assert.ok(!/FibroScan|kPa|tử vong/i.test(Object.values(CHU_C).join(' ')));
});

test('mã nguồn khe C không dùng virus, CoVang, ManhGhep, GiotTim, không màu đỏ báo động', () => {
  for (const f of ['ch-c-chuong3.tsx', 'ch-c-chuong7.tsx', 'ch-c-vat.tsx']) {
    const src = fs.readFileSync(path.join(aqui, f), 'utf8');
    assert.ok(!/\b(Virus|CoVang|ManhGhep|MaiChe|GiotTim)\b/.test(src.replace(/\/\*[\s\S]*?\*\//g, '')), `${f}: vật bỏ`);
    assert.ok(!/#(ff0000|f00|e53935|d32f2f|c62828|b71c1c)\b/i.test(src), `${f}: màu đỏ`);
  }
});

test('SFX khe C: chỉ id có nguồn rõ, v 0,5, không SFX trong vùng im, không SFX vui trước 164,53 s, Chương 7 không SFX', () => {
  assert.ok(SFX_C.length > 0);
  const CHO_PHEP = ['snap-fit-01', 'tick-core-01', 'tick-soft-01', 'swoosh-core-01', 'window-open-01', 'thump-soft-01', 'stamp-impact-01', 'chime-soft-01', 'levelup-01', 'riser-soft-01', 'heartbeat-soft-01'];
  for (const s of SFX_C) {
    assert.ok(CHO_PHEP.includes(s.src), `SFX ${s.src} không thuộc danh sách có nguồn rõ`);
    assert.equal(s.v, 0.5);
    assert.ok(Number.isFinite(s.t), s.src);
    assert.ok(!biLoaiSfx(s), `SFX ${s.src} @${s.t.toFixed(2)} rơi vào vùng im hoặc cảnh cấm: khung ghép sẽ loại`);
    assert.ok(!(s.t >= GIAY_DAU_CH7 - 2 && s.t < GIAY_HET_CH7 + 2), `SFX ${s.src} trong Chương 7`);
    if (['chime-soft-01', 'levelup-01'].includes(s.src)) assert.ok(s.t > T3.c37, `SFX vui ${s.src} @${s.t.toFixed(2)} trước c3-7`);
    assert.ok(!['riser-01', 'riser-soft-01', 'splash-01', 'heartbeat-soft-01'].includes(s.src), s.src);
  }
  const imC3 = VUNG_IM_SFX[0];
  assert.ok(SFX_C.every((s) => s.t < imC3[0] || s.t >= imC3[1] || s.t >= GIAY_DAU_CH7 - 2), 'lọt vùng im c3-5');
});
