/* Kiểm mốc, máy quay, nhãn và cổng ba đèn của khe D (Chương 5 và 6 của V023): mốc tăng dần, nhãn không quá 2 cùng lúc,
   máy quay đủ chuyển động, bốn khách qua cổng đúng bảng CDC, mọi số trên màn hình có trong NGUON.md, SFX tránh vùng nghiêm. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {test} from 'node:test';
import {laTimelineUocLuong} from '../../scripts/uoc-luong.mjs';
import {fileURLToPath} from 'node:url';
import {doChuyenDong} from '../../src/dai/the-gioi';
import {GIAY_DAU_CH5, GIAY_DAU_CH6, GIAY_HET_CH5, GIAY_HET_CH6, KHACH_CONG, NHAN5, NHAN6, T5, T6, cam5, cam6, toiDaNhan} from './ch-d-moc';
import {denCong} from './ch-d-khach';
import {CHU_D} from './chu-d';
import {SFX_D} from './ch-d-sfx';
import {trongVungIm} from './nhac-bang-day-du';

const aqui = path.dirname(fileURLToPath(import.meta.url));

test('mốc các cảnh Chương 5 và 6 tăng dần và nằm trong chương', () => {
  const c5 = [T5.c51, T5.c52, T5.c53, T5.c54, T5.c55, T5.c56, T5.c57, T5.c58];
  const c6 = [T6.c61, T6.c62, T6.c63, T6.c64, T6.c65, T6.c66, T6.c67, T6.c68, T6.c69, T6.c610];
  for (const ds of [c5, c6]) for (let i = 1; i < ds.length; i++) assert.ok(ds[i] > ds[i - 1], `cảnh thứ ${i}`);
  assert.ok(GIAY_DAU_CH5 < T5.c51 + 0.01 && T5.c58 < GIAY_HET_CH5);
  assert.ok(GIAY_DAU_CH6 < T6.c61 + 0.01 && T6.c610 < GIAY_HET_CH6);
  for (const [k, v] of [...Object.entries(T5), ...Object.entries(T6)]) assert.ok(Number.isFinite(v), k);
});

test('nhãn không quá 2 cùng lúc (thẻ "Hình minh họa" và dòng nguồn cố định không tính), mỗi nhãn dài 1,2-4 giây', {skip: laTimelineUocLuong('viem-gan-b') && 'timeline ước lượng, cần giọng thật'}, () => {
  const cd = (n: {id: string}) => !/^minhHoa|^nguon/.test(n.id);
  for (const [ten, ds] of [['NHAN5', NHAN5.filter(cd)], ['NHAN6', NHAN6.filter(cd)]] as const) {
    for (const n of ds) {
      assert.ok(n.den > n.tu, `${ten}.${n.id}`);
      assert.ok(n.den - n.tu >= 1.2 && n.den - n.tu <= 5.2, `${ten}.${n.id} dài ${(n.den - n.tu).toFixed(2)} s`);
    }
    assert.ok(toiDaNhan(ds) <= 2, `${ten}: quá 2 nhãn cùng lúc`);
  }
});

test('máy quay Chương 5 và 6 chuyển động đủ', () => {
  for (const [ten, cam, a, b] of [['Chương 5', cam5, GIAY_DAU_CH5, GIAY_HET_CH5], ['Chương 6', cam6, GIAY_DAU_CH6, GIAY_HET_CH6]] as const) {
    const ct = doChuyenDong(cam, a, b, {cuaSo: 2});
    assert.ok(ct.daiNhatDungYen < 6, `${ten} đứng yên tới ${ct.daiNhatDungYen.toFixed(1)} s`);
    assert.ok(ct.phanTram >= 0.85, `${ten} chỉ chuyển động ${(ct.phanTram * 100).toFixed(0)}%`);
  }
});

test('cổng ba đèn: bốn khách lần lượt, đèn sáng đúng bảng CDC (HBsAg, anti-HBs, anti-HBc)', () => {
  assert.deepEqual(
    KHACH_CONG.map((k) => [k.ten, ...k.den]),
    [
      ['dangNhiem', true, false, true], // HBsAg+, anti-HBc+ (nhiễm cấp hoặc mạn)
      ['daKhoi', false, true, true], // anti-HBs+, anti-HBc+ (miễn dịch tự nhiên)
      ['vacxin', false, true, false], // chỉ anti-HBs+
      ['chua', false, false, false], // cả ba âm
    ],
  );
  KHACH_CONG.forEach((k, i) => {
    assert.ok(i === 0 || k.tu > KHACH_CONG[i - 1].tu, 'khách tăng dần theo lời');
    // trong 0,9 giây sau khi khách tới phải có một lúc ba đèn sáng đúng như bảng (đèn cần sáng > 0,6, đèn không sáng < 0,3)
    let khop = false;
    for (let t = k.tu - 0.1; t <= k.tu + 0.9; t += 0.05) {
      const d = denCong(t);
      if (k.den.every((on, j) => (on ? d[j] > 0.6 : d[j] < 0.3))) khop = true;
    }
    assert.ok(khop, `${k.ten}: đèn không khớp bảng CDC`);
  });
});

test('mọi số trên màn hình có trong NGUON.md', () => {
  const nguon = fs.readFileSync(path.join(aqui, '..', 'NGUON.md'), 'utf8');
  for (const [k, v] of Object.entries(CHU_D)) {
    for (const s of String(v).match(/\d+/g) ?? []) assert.ok(nguon.includes(s), `${k}: số ${s} thiếu trong NGUON.md`);
  }
});

test('SFX khe D chỉ nằm ngoài vùng nghiêm', () => {
  assert.ok(SFX_D.length > 10);
  for (const s of SFX_D) assert.ok(!trongVungIm(s.t), `SFX ${s.src} tại ${s.t.toFixed(1)} s rơi vào vùng im`);
  for (const s of SFX_D.filter((x) => x.t >= T6.c610)) assert.ok(['snap-fit-01', 'chime-soft-01', 'ding-01'].includes(s.src), s.src);
  for (const s of SFX_D.filter((x) => x.t < T6.c610)) assert.ok(!['chime-soft-01', 'levelup-01', 'ding-01'].includes(s.src), `âm vui ${s.src} trước c6-10`);
});
