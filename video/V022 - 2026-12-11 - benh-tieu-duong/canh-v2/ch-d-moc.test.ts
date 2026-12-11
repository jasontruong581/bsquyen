/* Test máy quay, mốc và nhãn của khe D (Chương 6 và 7). Mốc lấy từ lời đọc nên cần timeline.json (không nằm trong git): thiếu thì bỏ qua. */
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {doChuyenDong} from '../../src/dai/the-gioi';

const moc = () => import('./ch-d-moc');

test('Chương 6: máy quay chuyển động ≥ 85% thời lượng, không đứng yên quá 2 s', async (t) => {
  let m;
  try {
    m = await moc();
  } catch {
    t.skip('thiếu timeline.json');
    return;
  }
  const r = doChuyenDong(m.may6, m.GIAY_DAU_CH6, m.GIAY_HET_CH6, {cuaSo: 2});
  assert.ok(r.phanTram >= 0.85, `tỉ lệ chuyển động ${(r.phanTram * 100).toFixed(1)}%`);
  assert.ok(r.daiNhatDungYen <= 2.2, `đứng yên dài nhất ${r.daiNhatDungYen.toFixed(2)} s`);
});

test('Chương 7: máy quay gần như đứng (ngoại lệ có chủ ý), trôi trong 2% khung', async (t) => {
  let m;
  try {
    m = await moc();
  } catch {
    t.skip('thiếu timeline.json');
    return;
  }
  let lo = 1e9;
  let hi = -1e9;
  let zlo = 1e9;
  let zhi = -1e9;
  for (let s = m.GIAY_DAU_CH7; s <= m.GIAY_HET_CH7; s += 1 / 30) {
    const c = m.may7(s);
    lo = Math.min(lo, c.x);
    hi = Math.max(hi, c.x);
    zlo = Math.min(zlo, c.z);
    zhi = Math.max(zhi, c.z);
  }
  assert.ok((hi - lo) / 1920 <= 0.02, `trôi ngang ${(((hi - lo) / 1920) * 100).toFixed(2)}%`);
  assert.ok((zhi - zlo) / zlo <= 0.02, `trôi độ phóng ${(((zhi - zlo) / zlo) * 100).toFixed(2)}%`);
});

test('nhãn: cùng lúc không quá 2, thời lượng hợp lý, nằm trong chương', async (t) => {
  let m;
  try {
    m = await moc();
  } catch {
    t.skip('thiếu timeline.json');
    return;
  }
  assert.ok(m.toiDaNhan([...m.NHAN6, ...m.BIEN6]) <= 2, `Chương 6: ${m.toiDaNhan([...m.NHAN6, ...m.BIEN6])} nhãn cùng lúc`);
  assert.ok(m.toiDaNhan(m.NHAN7) <= 2, 'Chương 7: tối đa 2 nhãn cùng lúc');
  for (const n of m.NHAN6) assert.ok(n.den - n.tu >= 1.0 && n.den - n.tu <= 6.5, `${n.id}: ${(n.den - n.tu).toFixed(2)} s`);
  // Chương 7: các mục đọc liền nhau (run, vã mồ hôi, đói...) chỉ giữ tên tới khi mục sau bắt đầu, nên ngắn nhất 0,3 s
  for (const n of m.NHAN7) assert.ok(n.den - n.tu >= 0.3 && n.den - n.tu <= 6.5 && n.text.length > 0, `${n.id}: ${(n.den - n.tu).toFixed(2)} s`);
  for (const n of m.NHAN6) assert.ok(n.tu >= m.GIAY_DAU_CH6 - 0.01 && n.tu < m.GIAY_HET_CH6, `${n.id} ngoài Chương 6`);
  for (const n of m.NHAN7) assert.ok(n.tu >= m.GIAY_DAU_CH7 - 0.5 && n.tu < m.GIAY_HET_CH7, `${n.id} ngoài Chương 7`);
});

test('lời nhãn khớp lời đọc: chữ số hiển thị đều có trong bảng tra NGUON', async () => {
  const {CHU_D} = await import('./chu-d');
  const so = JSON.stringify(CHU_D).match(/\d+/g) ?? [];
  const cho = new Set(['150', '7', '70', '15', '115', '300', '1', '2']);
  for (const x of so) assert.ok(cho.has(x), `số lạ trên màn hình: ${x}`);
});
